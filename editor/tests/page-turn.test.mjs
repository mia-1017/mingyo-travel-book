import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
const code=await fs.readFile('src/page-turn.js','utf8');
function runtime({reduced=false,animationSupported=true}={}){
 const timers=new Map(),animations=[];
 class Node{
  constructor(className='',text=''){this.className=className;this.textContent=text;this.children=[];this.style={};this.attrs={};this.classList={add:v=>{this.className+=' '+v},remove:v=>{this.className=this.className.split(' ').filter(c=>c!==v).join(' ')}}}
  append(...nodes){nodes.forEach(n=>{n.parent=this;this.children.push(n)})}
  setAttribute(k,v){this.attrs[k]=v}
  removeAttribute(k){delete this.attrs[k]}
  remove(){if(this.parent)this.parent.children=this.parent.children.filter(n=>n!==this);this.parent=null}
  cloneNode(){const n=new Node(this.className,this.textContent);n.style={...this.style};n.attrs={...this.attrs};n.append(...this.children.map(c=>c.cloneNode(true)));return n}
  querySelectorAll(selector){const out=[];const matches=n=>selector.split(',').some(s=>s[0]==='.'?n.className.split(' ').includes(s.slice(1)):s[0]==='['&&s.slice(1,-1) in n.attrs);const walk=n=>{for(const c of n.children){if(matches(c))out.push(c);walk(c)}};walk(this);return out}
  animate(keyframes,options){const a={keyframes,options,playState:'running',cancel(){this.playState='idle';this.oncancel?.()},finish(){this.playState='finished';this.onfinish?.()}};animations.push(a);return a}
 }
 if(!animationSupported)delete Node.prototype.animate;
 const window={matchMedia:()=>({matches:reduced})};
 vm.runInNewContext(code,{window,Element:Node,document:{createElement:()=>new Node()},setTimeout:fn=>{const id=timers.size+1;timers.set(id,fn);return id},clearTimeout:id=>timers.delete(id)});
 const frame=new Node(),source=new Node('book','ORIGINAL PHOTO AND TEXT'),target=new Node('book','NEXT PHOTO AND TEXT');
 source.setAttribute('id','book');const selected=new Node('element selected','User text');selected.setAttribute('contenteditable','true');selected.setAttribute('id','text-item');selected.append(new Node('resize-handle'));source.append(selected);
 return {start:(forward=true)=>window.startPageTurn(frame,source,target,forward,.7),frame,source,target,animations,timers};
}
test('forward leaf preserves source and target content on the correct faces',()=>{
 const r=runtime();r.start();const [layer]=r.frame.children;assert.equal(layer.style.transform,'scale(0.7)');assert.equal(layer.attrs['aria-hidden'],'true');
 const [fixed,leaf]=layer.children;assert.equal(fixed.className,'page-turn-fixed left');assert.equal(leaf.className,'page-turn-leaf right');
 assert.equal(leaf.children[0].children[0].textContent,r.source.textContent);assert.equal(leaf.children[0].children[0].style.transform,'translateX(-500px)');
 assert.equal(leaf.children[1].children[0].textContent,r.target.textContent);assert.equal(leaf.children[1].children[0].style.transform,'none');
 assert.equal(layer.querySelectorAll('[id]').length,0);assert.equal(layer.querySelectorAll('.selected,.resize-handle,[contenteditable]').length,0);
 assert.equal(r.source.querySelectorAll('.selected').length,1);assert.equal(r.animations[0].keyframes.at(-1).transform,'rotateY(-180deg)');
 r.animations[0].finish();assert.equal(r.frame.children.length,0);assert.equal(r.timers.size,0);
});
test('backward turn reverses the hinge, visible faces, and rotation',()=>{
 const r=runtime();r.start(false);const [fixed,leaf]=r.frame.children[0].children;
 assert.equal(fixed.className,'page-turn-fixed right');assert.equal(leaf.className,'page-turn-leaf left');
 assert.equal(leaf.children[0].children[0].style.transform,'none');assert.equal(leaf.children[1].children[0].style.transform,'translateX(-500px)');
 assert.equal(r.animations[0].keyframes.at(-1).transform,'rotateY(180deg)');
});
test('rapid navigation, cancellation, and timeout remove stale leaf overlays',()=>{
 const r=runtime();const cancel=r.start();cancel();cancel();assert.equal(r.animations[0].playState,'idle');assert.equal(r.timers.size,0);
 r.start(false);assert.equal(r.frame.children.length,1);r.animations[1].finish();assert.equal(r.frame.children.length,0);
 const again=r.start();[...r.timers.values()][0]();assert.equal(r.frame.children.length,0);again();assert.equal(r.timers.size,0);
});
test('reduced motion and missing animation support leave the target visible',()=>{
 for(const options of [{reduced:true},{animationSupported:false}]){const r=runtime(options);const cancel=r.start();cancel();assert.equal(r.frame.children.length,0);assert.equal(r.animations.length,0)}
});

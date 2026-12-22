/* A leaf turns at the center spine. The target spread stays underneath it. */
window.startPageTurn=function(frame,source,target,forward,scale){
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||!Element.prototype.animate)return ()=>{};
 const layer=document.createElement('div');
 layer.className='page-turn-layer';
 layer.style.transform=`scale(${scale})`;
 layer.setAttribute('aria-hidden','true');
 layer.inert=true;
 function half(paper,side,className){
  const clip=document.createElement('div');clip.className=className;
  const spread=paper.cloneNode(true);
  spread.removeAttribute('id');spread.removeAttribute('tabindex');
  spread.classList.add('page-turn-spread');
  spread.style.transform=side==='right'?'translateX(-500px)':'none';
  spread.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
  spread.querySelectorAll('.selected').forEach(n=>n.classList.remove('selected'));
  spread.querySelectorAll('.resize-handle,.element-label').forEach(n=>n.remove());
  spread.querySelectorAll('[contenteditable]').forEach(n=>n.removeAttribute('contenteditable'));
  clip.append(spread);return clip;
 }
 const movingSide=forward?'right':'left',stationarySide=forward?'left':'right';
 const fixed=half(source,stationarySide,'page-turn-fixed '+stationarySide);
 const leaf=document.createElement('div');leaf.className='page-turn-leaf '+movingSide;
 leaf.append(half(source,movingSide,'page-turn-face front'),half(target,stationarySide,'page-turn-face back'));
 layer.append(fixed,leaf);frame.append(layer);
 let done=false,timer,animation;
 const cleanup=()=>{if(done)return;done=true;clearTimeout(timer);layer.remove();if(animation?.playState!=='finished')animation?.cancel()};
 animation=leaf.animate([
  {transform:'rotateY(0deg)',boxShadow:'0 0 0 #0000'},
  {transform:`rotateY(${forward?-90:90}deg)`,boxShadow:'0 12px 35px #29241340',offset:.5},
  {transform:`rotateY(${forward?-180:180}deg)`,boxShadow:'0 0 0 #0000'}
 ],{duration:900,easing:'cubic-bezier(.3,.05,.25,1)',fill:'both'});
 animation.onfinish=cleanup;animation.oncancel=cleanup;
 timer=setTimeout(cleanup,1300);
 return cleanup;
};

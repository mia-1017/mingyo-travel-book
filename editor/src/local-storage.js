(()=>{
 if(!window.TRIP_NOTE_LOCAL)return;
 const fileId=window.TRIP_NOTE_FILE_ID||'travel-note-original';
 const key='book-'+fileId;
 let memory=null;
 const dbPromise=new Promise((resolve,reject)=>{try{const request=indexedDB.open('trip-note-local-v1',1);request.onupgradeneeded=()=>request.result.createObjectStore('records');request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error)}catch(error){reject(error)}});
 dbPromise.catch(()=>{});
 async function read(){const db=await dbPromise;return await new Promise((resolve,reject)=>{const tx=db.transaction('records');const req=tx.objectStore('records').get(key);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
 async function write(value){const db=await dbPromise;await new Promise((resolve,reject)=>{const tx=db.transaction('records','readwrite');tx.objectStore('records').put(value,key);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error)})}
 const response=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json'}});
 const blobUrl=blob=>new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob)});
 window.tripStorageFetch=async(input,options={})=>{
  if(input==='/api/book'&&(!options.method||options.method==='GET')){
   if(window.TRIP_NOTE_VIEW_ONLY)return response({book:window.TRIP_NOTE_EMBEDDED,revision:null});
   let stored=null;try{stored=await read()}catch{}
   if(stored&&stored.updatedAt>=(window.TRIP_NOTE_BUNDLED_AT||0)){memory=stored;return response(stored)}
   memory={book:window.TRIP_NOTE_EMBEDDED||null,revision:null,updatedAt:0};return response(memory);
  }
  if(input==='/api/book'&&options.method==='PUT'){
   const value={book:JSON.parse(options.body),revision:crypto.randomUUID(),updatedAt:Date.now()};let persistent=true;try{await write(value)}catch{persistent=false}memory=value;return response({revision:value.revision,localOnly:true,persistent});
  }
  if(input==='/api/media'&&options.method==='POST')return response({url:await blobUrl(options.body)},201);
  return fetch(input,options);
 };
})();

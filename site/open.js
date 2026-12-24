/* Unlocks the private preview in the visitor's browser. The access code is never sent to a server. */
(async()=>{const b=document.body,s=document.getElementById("s"),f=document.getElementById("f"),K="nj-dental-key",u=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0));
const read=async(k,t)=>{const d=u(t),p=await crypto.subtle.decrypt({name:"AES-GCM",iv:d.slice(0,12)},k,d.slice(12));return new Response(new Blob([p]).stream().pipeThrough(new DecompressionStream("gzip"))).text()};
const get=async(q,n=3)=>{try{const x=await fetch(q);if(!x.ok)throw 0;return await x.text()}catch(e){if(n<1)throw new Error("network");await new Promise(z=>setTimeout(z,700));return get(q,n-1)}};
const load=r=>crypto.subtle.importKey("raw",r,"AES-GCM",false,["decrypt"]);
const derive=async c=>new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:u("mbb+EEE1Zm7uIuie9qcZ3g=="),iterations:600000},await crypto.subtle.importKey("raw",new TextEncoder().encode(c),"PBKDF2",false,["deriveBits"]),256));
const store={get:()=>{try{return localStorage.getItem(K)}catch{return null}},set:v=>{try{localStorage.setItem(K,v)}catch{}},del:()=>{try{localStorage.removeItem(K)}catch{}}};
const open=async raw=>{const k=await load(raw),h=await read(k,b.dataset.p),r=b.dataset.r,a=JSON.parse(await read(k,await get(r+"a.txt")));
const all=h+a.css,I={};await Promise.all([...new Set([...all.matchAll(/__I__([\w-]+)__/g)].map(m=>m[1]))].map(async n=>{try{const j=JSON.parse(await read(k,await get(r+"i/"+a.map[n]+".txt"))),x=u(j.d);I[n]=URL.createObjectURL(new Blob([x],{type:j.t}))}catch{I[n]="data:,"}}));const im=t=>t.replace(/__I__([\w-]+)__/g,(m,n)=>I[n]);
store.set(btoa(String.fromCharCode(...raw)));const out=im(h).replace("<!--CSS-->",()=>"<style>"+im(a.css).replaceAll("__R__",r)+"</style>").replace("<!--JS-->",()=>a.js.map(j=>"<script>"+j+"\n<\/script>").join(""));document.open();document.write(out);document.close()};
const code=async c=>{s.textContent="Opening the preview…";try{await open(await derive(c.trim().toUpperCase()))}catch(e){s.textContent=e.message=="network"?"The connection was interrupted. Please try again.":"That code did not work. Please check it and try again.";f.hidden=false}};
f.addEventListener("submit",e=>{e.preventDefault();code(document.getElementById("c").value)});
const h=decodeURIComponent(location.hash.slice(1));if(/^[A-Z0-9]{4}(-[A-Z0-9]{4}){3}$/i.test(h)){history.replaceState(null,"",location.pathname);f.hidden=true;return code(h)}
const v=store.get();if(v){f.hidden=true;try{await open(u(v))}catch(e){if(e.message=="network")s.textContent="The connection was interrupted. Please reload the page.";else store.del();f.hidden=false}}})();

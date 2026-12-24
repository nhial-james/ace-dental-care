/* (c) 2026 Nhial James. Shows the preview to visitors. Copying this design, or using it with AI tools, is not permitted without written permission. */
(async()=>{const b=document.body,s=document.getElementById("s"),u=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0));
const read=async(k,t)=>{const d=u(t),p=await crypto.subtle.decrypt({name:"AES-GCM",iv:d.slice(0,12)},k,d.slice(12));return new Response(new Blob([p]).stream().pipeThrough(new DecompressionStream("gzip"))).text()};
const get=async(q,n=3)=>{try{const x=await fetch(q);if(!x.ok)throw 0;return await x.text()}catch(e){if(n<1)throw new Error("network");await new Promise(z=>setTimeout(z,700));return get(q,n-1)}};
const load=r=>crypto.subtle.importKey("raw",r,"AES-GCM",false,["decrypt"]);
const open=async raw=>{const k=await load(raw),h=await read(k,b.dataset.p),r=b.dataset.r,a=JSON.parse(await read(k,await get(r+"a.txt")));
const all=h+a.css,I={};await Promise.all([...new Set([...all.matchAll(/__I__([\w-]+)__/g)].map(m=>m[1]))].map(async n=>{try{const j=JSON.parse(await read(k,await get(r+"i/"+a.map[n]+".txt"))),x=u(j.d);I[n]=URL.createObjectURL(new Blob([x],{type:j.t}))}catch{I[n]="data:,"}}));const im=t=>t.replace(/__I__([\w-]+)__/g,(m,n)=>I[n]);
const out=im(h).replace("<!--CSS-->",()=>"<style>"+im(a.css).replaceAll("__R__",r)+"</style>").replace("<!--JS-->",()=>a.js.map(j=>"<script>"+j+"\n<\/script>").join(""));document.open();document.write(out);document.close()};
const bot=navigator.webdriver||/bot|crawl|spider|scrap|headless|GPT|Claude|anthropic|Perplexity|python|curl|wget/i.test(navigator.userAgent.replace(/cubot/gi,""));
if(bot){s.textContent="Automated tools are not allowed to open or copy this preview.";return}
if(!("DecompressionStream" in window)){s.textContent="Please update your browser, or open this link in Chrome.";return}
if(location.hash.length>18)history.replaceState(null,"",location.pathname);
const m=u("u8D1wMSSJiLqXFJ9osrTvywB70d8J0O1vuUV2vXXzbM="),x=u("8I0gVQCmnHYiafgb0i7vvWD370ZnQTG1xIIv0EJy0jc=");try{await open(x.map((v,i)=>v^m[i]))}catch{s.textContent="The connection was interrupted. Please reload the page."}})();

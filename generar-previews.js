// Correr una vez en tu compu: node generar-previews.mjs  (Node 18+)
import {readFileSync,writeFileSync} from "node:fs";
const window={};eval(readFileSync("index.html","utf8").match(/<script id="songs">([\s\S]*?)<\/script>/)[1]);
const norm=s=>s.normalize("NFD").replace(/[^a-z0-9]/gi,"").toLowerCase();
const out={};
for(const [t,a] of window.SONGS){
  const q=encodeURIComponent(`${t} ${a}`);
  try{
    const r=await (await fetch(`https://itunes.apple.com/search?term=${q}&country=AR&entity=song&limit=10`)).json();
    const hit=r.results.find(x=>x.previewUrl&&norm(x.artistName).includes(norm(a.replace(/^Los /,""))));
    if(hit){out[`${t}|${a}`]={url:hit.previewUrl,link:hit.trackViewUrl};console.log("OK",t,"->",hit.trackName)}
    else console.log("SIN MATCH",t,a);
  }catch(e){console.log("ERROR",t,e.message)}
  await new Promise(r=>setTimeout(r,3500)); // límite de la API
}
writeFileSync("previews.js","window.PREVIEWS="+JSON.stringify(out,null,1)+";");

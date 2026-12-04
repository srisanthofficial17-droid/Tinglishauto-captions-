import { pipeline, env } from "https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2";
env.allowLocalModels = false;
env.useBrowserCache = true;
const $ = id => document.getElementById(id);

const templates = [
 {name:"Bold Viral",desc:"Big white + black outline",color:"#ffffff",stroke:"#111111",weight:950,shadow:"0 3px 0 #000,0 5px 12px #000",bg:"transparent",font:"Arial Black",transform:"uppercase"},
 {name:"Yellow Pop",desc:"Bright yellow highlight",color:"#ffe34d",stroke:"#171717",weight:950,shadow:"0 3px 8px #000",bg:"transparent",font:"Arial Black",transform:"uppercase"},
 {name:"Clean Minimal",desc:"Simple white subtitles",color:"#ffffff",stroke:"transparent",weight:600,shadow:"0 2px 5px #000",bg:"transparent",font:"Arial",transform:"none"},
 {name:"Black Bar",desc:"White text on dark bar",color:"#ffffff",stroke:"transparent",weight:750,shadow:"none",bg:"#000b",font:"Arial",transform:"none"},
 {name:"Neon Green",desc:"Electric green creator style",color:"#8cff72",stroke:"#061b08",weight:950,shadow:"0 0 10px #3dff5c",bg:"transparent",font:"Arial Black",transform:"uppercase"},
 {name:"Pink Punch",desc:"Pink statement captions",color:"#ff8fc8",stroke:"#30051f",weight:950,shadow:"0 3px 9px #000",bg:"transparent",font:"Arial Black",transform:"uppercase"},
 {name:"Cyan Tech",desc:"Cool cyan captions",color:"#6cecff",stroke:"#061c2b",weight:900,shadow:"0 0 10px #00cfff",bg:"transparent",font:"Arial Black",transform:"uppercase"},
 {name:"Karaoke Gold",desc:"Gold emphasis look",color:"#ffd36a",stroke:"#30200a",weight:900,shadow:"0 2px 8px #000",bg:"transparent",font:"Arial Black",transform:"none"},
 {name:"Soft Rounded",desc:"Friendly rounded captions",color:"#ffffff",stroke:"transparent",weight:800,shadow:"0 2px 5px #000",bg:"#18243dcc",font:"Trebuchet MS",transform:"none"},
 {name:"Red Alert",desc:"Red punchline style",color:"#ff5555",stroke:"#260000",weight:950,shadow:"0 3px 10px #000",bg:"transparent",font:"Arial Black",transform:"uppercase"},
 {name:"Creator Box",desc:"Compact caption panel",color:"#ffffff",stroke:"transparent",weight:800,shadow:"none",bg:"#101010dd",font:"Arial",transform:"none"},
 {name:"White Marker",desc:"White with warm shadow",color:"#fffdf2",stroke:"#45321c",weight:850,shadow:"2px 3px 0 #8d5a2b",bg:"transparent",font:"Georgia",transform:"none"},
 {name:"Purple Glow",desc:"Purple neon glow",color:"#d8a2ff",stroke:"#210b38",weight:950,shadow:"0 0 12px #a33dff",bg:"transparent",font:"Arial Black",transform:"uppercase"},
 {name:"Blue Block",desc:"Blue highlight panel",color:"#ffffff",stroke:"transparent",weight:850,shadow:"none",bg:"#1557c0dd",font:"Arial",transform:"none"},
 {name:"News Flash",desc:"Breaking-news lower third",color:"#ffffff",stroke:"transparent",weight:900,shadow:"none",bg:"#bd1e27ee",font:"Arial",transform:"uppercase"},
 {name:"Meme Impact",desc:"Classic bold meme look",color:"#ffffff",stroke:"#000000",weight:1000,shadow:"0 3px 0 #000",bg:"transparent",font:"Impact",transform:"uppercase"},
 {name:"Pastel Peach",desc:"Soft warm captions",color:"#ffe0ca",stroke:"#452b22",weight:850,shadow:"0 2px 7px #000",bg:"transparent",font:"Trebuchet MS",transform:"none"},
 {name:"Documentary",desc:"Subtle cinematic text",color:"#f4f1e8",stroke:"transparent",weight:600,shadow:"0 2px 6px #000",bg:"#0007",font:"Georgia",transform:"none"},
 {name:"Green Screen",desc:"Green highlight strip",color:"#111111",stroke:"transparent",weight:900,shadow:"none",bg:"#aaff4d",font:"Arial Black",transform:"uppercase"},
 {name:"Elegant Serif",desc:"Editorial serif captions",color:"#fff7e9",stroke:"transparent",weight:700,shadow:"0 2px 7px #000",bg:"transparent",font:"Georgia",transform:"none"}
];
let activeTemplate=0, selectedFile=null, objectUrl=null;

function applyTemplate(index){
 activeTemplate=index;
 document.querySelectorAll(".template").forEach((el,i)=>el.classList.toggle("active",i===index));
 const t=templates[index], overlay=$("captionOverlay");
 overlay.style.color=t.color; overlay.style.webkitTextStroke=`1px ${t.stroke}`;
 overlay.style.fontWeight=t.weight; overlay.style.textShadow=t.shadow;
 overlay.style.background=t.bg; overlay.style.fontFamily=t.font;
 overlay.style.textTransform=t.transform; overlay.style.padding=t.bg==="transparent"?"0.12em":"0.35em 0.5em";
 overlay.style.borderRadius=t.bg==="transparent"?"0":"0.35em";
 overlay.style.fontSize=$("fontSize").value+"px";
 overlay.style.bottom=$("position").value+"%";
 overlay.textContent=$("captionText").value || "Your caption here";
}
function buildTemplates(){
 const grid=$("templateGrid");
 templates.forEach((t,i)=>{
  const b=document.createElement("button"); b.type="button"; b.className="template"+(i===0?" active":"");
  b.innerHTML=`<strong>${String(i+1).padStart(2,"0")} · ${t.name}</strong><span>${t.desc}</span>`;
  b.addEventListener("click",()=>applyTemplate(i)); grid.appendChild(b);
 });
}
buildTemplates();
$("captionText").addEventListener("input",()=>applyTemplate(activeTemplate));
$("fontSize").addEventListener("input",()=>applyTemplate(activeTemplate));
$("position").addEventListener("change",()=>applyTemplate(activeTemplate));
applyTemplate(0);

$("media").addEventListener("change",()=>{
 selectedFile=$("media").files?.[0]||null;
 $("generate").disabled=!selectedFile;
 $("fileInfo").textContent=selectedFile?`${selectedFile.name} · ${(selectedFile.size/1048576).toFixed(1)} MB`:"Choose a short video or audio clip.";
 const vid=$("videoPreview");
 if(objectUrl) URL.revokeObjectURL(objectUrl);
 objectUrl=null;
 if(selectedFile && selectedFile.type.startsWith("video/")){
  objectUrl=URL.createObjectURL(selectedFile); vid.src=objectUrl; vid.hidden=false;
  $("placeholder").hidden=true;
 }else{
  vid.pause();vid.removeAttribute("src");vid.load();vid.hidden=true;$("placeholder").hidden=false;
  $("placeholder").textContent=selectedFile?"Audio selected. Caption styling preview is shown without video.":"Upload a video to see your caption template";
 }
 $("status").textContent=selectedFile?"File ready. Choose a template, then generate captions.":"Choose a file to begin.";
 applyTemplate(activeTemplate);
});

function transliterateTelugu(text){
 const vowels={"అ":"a","ఆ":"aa","ఇ":"i","ఈ":"ii","ఉ":"u","ఊ":"uu","ఋ":"ru","ఎ":"e","ఏ":"e","ఐ":"ai","ఒ":"o","ఓ":"o","ఔ":"au"};
 const cons={"క":"k","ఖ":"kh","గ":"g","ఘ":"gh","ఙ":"ng","చ":"ch","ఛ":"chh","జ":"j","ఝ":"jh","ఞ":"ny","ట":"t","ఠ":"th","డ":"d","ఢ":"dh","ణ":"n","త":"t","థ":"th","ద":"d","ధ":"dh","న":"n","ప":"p","ఫ":"ph","బ":"b","భ":"bh","మ":"m","య":"y","ర":"r","ల":"l","వ":"v","శ":"sh","ష":"sh","స":"s","హ":"h","ళ":"l"};
 const signs={"ా":"aa","ి":"i","ీ":"ee","ు":"u","ూ":"oo","ృ":"ru","ె":"e","ే":"e","ై":"ai","ొ":"o","ో":"o","ౌ":"au","ం":"m","ః":"h"};
 const a=Array.from(text);let out="";
 for(let i=0;i<a.length;i++){let c=a[i],n=a[i+1];if(vowels[c]){out+=vowels[c];continue}
  if(cons[c]){if(n==="్"){out+=cons[c];i++}else if(signs[n]){out+=cons[c]+signs[n];i++}else out+=cons[c]+"a";continue}
  if(signs[c]){out+=signs[c];continue}if(c==="।"||c==="॥"){out+=".";continue}out+=c;
 }
 return out.replace(/\s+/g," ").trim();
}
function ts(s){let ms=Math.max(0,Math.round(s*1000)),h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),sec=Math.floor(ms%60000/1000),x=ms%1000;return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")},${String(x).padStart(3,"0")}`}
async function decodeAudio(file){
 const buf=await file.arrayBuffer(), C=window.AudioContext||window.webkitAudioContext,ctx=new C();
 try{const decoded=await ctx.decodeAudioData(buf),mono=new Float32Array(decoded.length);
 for(let c=0;c<decoded.numberOfChannels;c++){const d=decoded.getChannelData(c);for(let i=0;i<d.length;i++)mono[i]+=d[i]/decoded.numberOfChannels}
 const rate=16000,out=new Float32Array(Math.ceil(mono.length*rate/decoded.sampleRate)),ratio=decoded.sampleRate/rate;
 for(let i=0;i<out.length;i++){let p=i*ratio,l=Math.floor(p),f=p-l;out[i]=(mono[l]||0)+((mono[Math.min(l+1,mono.length-1)]||0)-(mono[l]||0))*f}
 return out}finally{await ctx.close()}
}
$("generate").addEventListener("click",async()=>{
 if(!selectedFile)return;const btn=$("generate");btn.disabled=true;$("progress").hidden=false;$("progress").value=2;$("resultPanel").hidden=true;
 try{
  $("status").textContent="Loading Whisper model. First use may download hundreds of MB…";
  const asr=await pipeline("automatic-speech-recognition","Xenova/whisper-small",{quantized:true,progress_callback:p=>{
   if(p.status==="progress"&&p.total){let n=Math.round(p.loaded/p.total*100);$("progress").value=Math.min(40,n);$("status").textContent=`Downloading AI model: ${n}%`}
  }});
  $("status").textContent="Reading audio…";const audio=await decodeAudio(selectedFile);$("progress").value=50;
  $("status").textContent="Recognizing Telugu speech…";
  const result=await asr(audio,{language:"telugu",task:"transcribe",chunk_length_s:30,stride_length_s:5,return_timestamps:true});
  let chunks=result.chunks||[],cues=[];
  for(const ch of chunks){if(!ch.text?.trim())continue;let time=ch.timestamp||[0,0],start=Number(time[0]??0),end=Number(time[1]??start+2);cues.push({start,end,text:transliterateTelugu(ch.text.trim())})}
  if(!cues.length&&result.text?.trim())cues=[{start:0,end:Math.max(2,audio.length/16000),text:transliterateTelugu(result.text.trim())}];
  if(!cues.length)throw Error("No speech detected. Try clearer audio.");
  $("srtPreview").value=cues.map((c,i)=>`${i+1}\n${ts(c.start)} --> ${ts(c.end)}\n${c.text}\n`).join("\n");
  $("resultPanel").hidden=false;refreshDownload();$("progress").value=100;
  $("status").textContent=`Done! ${cues.length} subtitle entries created. Proofread Tinglish spelling and timing.`;
 }catch(e){console.error(e);$("status").textContent=`Could not process this media.\n${e.message||e}\nTry a short MP4/M4A/WAV clip in a recent Chrome browser.`}
 finally{btn.disabled=false}
});
function refreshDownload(){let blob=new Blob(["\uFEFF",$("srtPreview").value],{type:"application/x-subrip;charset=utf-8"}),url=URL.createObjectURL(blob),a=$("download");if(a.dataset.url)URL.revokeObjectURL(a.dataset.url);a.href=url;a.dataset.url=url}
$("updateDownload").addEventListener("click",refreshDownload);
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});

"use client";

import {useState} from "react";

const extras=["comparison.png","desk.png","rescue.png","night-watch.webp"];
export default function Showcase({i,en,title,cover,stack,next}:{i:number;en:boolean;title:string;cover:string;stack:string;next:()=>void}){
  const [second,setSecond]=useState(false);
  const copy=en?[
    ["Website diagnostics","Where does a slow page lose time? I built WebScope to separate DNS, connection and server response times instead of relying on a single score.","Run Lighthouse locally, compare two reports and export the results as PDF or JSON.","Comparison"],
    ["IT service management","When several requests arrive at once, the most urgent one can get lost. DeskFlow brings tickets, incidents and equipment into one workspace.","The dashboard shows open requests and SLA deadlines so support teams can decide what to handle next.","Dashboard"],
    ["Roblox · Live (16+)","Dig robots out of the ground on Mars, haul them to your base and let them start earning. There are 21 robots, and you choose which one to go after.","I built and published the game in Roblox Studio with Luau. I’m still working on keeping it smooth on computers and phones.","Game artwork"],
    ["Cybersecurity · Training game","You are the security operator on the night shift: read the logs, then isolate, block or ignore before time runs out.","It covers phishing, a suspicious sign-in and signs of malware, and ends with a report explaining every decision. I built it with AI tools; all data is fictional.","Scenarios"]
  ]:[
    ["Web performansı","Bir site yavaşsa zaman nerede kayboluyor? WebScope’u DNS, bağlantı ve sunucu yanıt sürelerini ayrı ayrı görebilmek için geliştirdim.","Lighthouse testlerini bilgisayarında çalıştırabilir, iki raporu karşılaştırıp sonuçları PDF veya JSON olarak alabilirsin.","Karşılaştırma"],
    ["BT hizmet yönetimi","Aynı anda birden fazla talep geldiğinde hangisi önce ele alınmalı? DeskFlow’da destek taleplerini, olayları ve ekipmanları tek yerde topladım.","Açık talepleri ve hizmet süresi hedeflerini aynı ekranda göstererek ekibin öncelik belirlemesini kolaylaştırdım.","Kontrol paneli"],
    ["Roblox · Yayında (16+)","Mars’ta toprağın altından robot çıkar, üssüne taşı ve para kazandırmaya başlasın. 21 çeşit robot var; hangisinin peşine düşeceğine sen karar veriyorsun.","Oyunu Roblox Studio’da Luau ile geliştirip yayınladım. Bilgisayarda ve telefonda akıcı çalışması için üzerinde çalışmaya devam ediyorum.","Oyun görseli"],
    ["Siber güvenlik · Eğitim oyunu","Gece nöbetindeki güvenlik operatörü sensin: kayıtları oku, süre dolmadan izole et, engelle ya da yok say.","Kimlik avı, şüpheli giriş ve zararlı yazılım senaryoları var; sonda her kararın nedenini anlatan bir rapor çıkıyor. Yapay zekâ araçlarıyla birlikte geliştirdim; bütün veriler kurgu.","Senaryolar"]
  ];
  const [kind,summary,approach,caption]=copy[i];
  return <article className="showcase" onKeyDown={e=>{
    if(e.key==="ArrowLeft"||e.key==="ArrowRight")setSecond(e.key==="ArrowRight");
  }}>
    <div className="story">
      <p className="lf-eyebrow">0{i+1} / 04 · {kind}</p>
      <h2 id="detail-title">{title}</h2>
      <p>{summary}</p><p>{approach}</p>
      <small>{stack} · {["Lighthouse","Service Desk","Roblox Studio","Web"][i]}</small>
      {i===2 && <div className="lf-links"><a href="https://www.roblox.com/games/120331963177308">{en?"Play on Roblox":"Roblox’ta oyna"} ↗</a></div>}
      {i===3 && <div className="lf-links">
        <a href="https://yagozdemir.github.io/siber-olay-simulatoru/">{en?"Play":"Oyunu aç"} ↗</a>
        <a lang="en" href="https://github.com/Yagozdemir/siber-olay-simulatoru">GitHub ↗</a>
      </div>}
      {i<2 && <div className="lf-links">
        {i===1 && <a href="https://yagozdemir.github.io/DeskFlow/">{en?"Try demo":"Demoyu aç"} ↗</a>}
        <a lang="en" href={"https://github.com/Yagozdemir/"+title}>GitHub ↗</a>
      </div>}
    </div>
    <figure>
      <img key={String(second)} src={(process.env.NEXT_PUBLIC_BASE_PATH||"")+"/projects/"+(second?extras[i]:cover)} alt={title+" · "+(second?caption:kind)}/>
      <figcaption>{[en?"Overview":"Genel bakış",caption].map((item,j)=>
        <button key={item} aria-pressed={Number(second)===j} onClick={()=>setSecond(!!j)}>0{j+1} / {item}</button>)}</figcaption>
    </figure>
    <button className="next-work" onClick={next}>{en?"Next project":"Sonraki proje"} →</button>
  </article>;
}

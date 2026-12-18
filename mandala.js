/* Kanka VIP — "Kendime 10 dakika": kısa nefes çalışması, handpan sesleri, mandala boyama.
   - Her günün mandalası tarihten üretilir (dosya yok, her gün farklı, hep aynı gün aynı desen).
   - Handpan sesi telefonda Web Audio ile üretilir: kayıt yok, telif yok, internet gerekmez.
   - Boyalar D.mandala[tarih].r içinde { bölge no: "#renk" } olarak telefonda saklanır.
   - Sürüm 2 (v:2): haftalık temalı yeni mandala (mandala-yeni.js + haftalar.js) ve güç kartı.
     v işareti olmayan, önceden boyanmış mandalalar eski desenleriyle (mandalaSekil) görünmeye devam eder. */

// 6 sıra × 10 sütun: her sütun bir renk ailesi, yukarıdan aşağı açıktan koyuya (ilk sıranın sonu beyaz = silgi)
const M_RENKLER=[0,1,2,3,4,5].flatMap(t=>M2_AILE.map(a=>a[4][t]));
const M_MUZIK_ARA=[["YouTube'da handpan ara","https://www.youtube.com/results?search_query="+encodeURIComponent("handpan rahatlatıcı müzik")],
  ["Spotify'da handpan ara","https://open.spotify.com/search/"+encodeURIComponent("handpan")]];
const M_DUYGU=[{k:"sakin",e:"😌",a:"Sakinleştim"},{k:"hafif",e:"🌿",a:"Hafifledim"},{k:"keyif",e:"😊",a:"Keyiflendim"},
  {k:"yorgun",e:"😴",a:"Hâlâ yorgunum"},{k:"karisik",e:"🌀",a:"Karışık"}];
const M_REHBER=["Rahat bir yere otur. Omuzlarını kulaklarından uzaklaştır.","Çeneni gevşet, dilini damağından bırak.",
  "Alnındaki ve göz çevrendeki gerginliği fark et; bırak, yumuşasın.","Nefesin karnına kadar insin. Acele yok.",
  "Aklına gelen düşünceleri bulut gibi izle; gelsinler, geçsinler.","Ellerin ağırlaşıyor, sıcacık.",
  "Şu an yapman gereken başka hiçbir şey yok.","Kendine bu 10 dakikayı verdiğin için teşekkür et."];
const M_HEDEF_SN=600, M_DONGU=8;

/* ---- Tohumlu rastgele: aynı tarih, aynı mandala ---- */
function mTohum(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function mRng(t){let a=t>>>0;return()=>{a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}

/* ---- Mandala çizimi ---- */
const mOnbellek=new Map();
function mandalaSekil(tarih){
  if(mOnbellek.has(tarih))return mOnbellek.get(tarih);
  const R=mRng(mTohum("mandala-"+tarih)), sec=a=>a[Math.floor(R()*a.length)];
  const f=n=>(Math.round(n*10)/10).toString();
  const X=(r,a)=>r*Math.sin(a), Y=(r,a)=>-r*Math.cos(a), P=(r,a)=>f(X(r,a))+" "+f(Y(r,a));
  const S=[];
  const daire=(cx,cy,r)=>`M${f(cx-r)} ${f(cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2*r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2*r)} 0Z`;
  const halka=(r1,r2)=>daire(0,0,r2)+daire(0,0,r1);   // evenodd ile ortası boş halka
  const hucre=(r1,r2,a0,a1)=>`M${P(r1,a0)}L${P(r2,a0)}A${f(r2)} ${f(r2)} 0 0 1 ${P(r2,a1)}L${P(r1,a1)}A${f(r1)} ${f(r1)} 0 0 0 ${P(r1,a0)}Z`;
  const sivri=(r1,r2,a,w)=>{const m=r1+(r2-r1)*.55;return `M${P(r1,a-w)}Q${P(m,a-w*1.25)} ${P(r2,a)}Q${P(m,a+w*1.25)} ${P(r1,a+w)}A${f(r1)} ${f(r1)} 0 0 0 ${P(r1,a-w)}Z`};
  const yuvarlak=(r1,r2,a,w)=>{const m=r1+(r2-r1)*.75;return `M${P(r1,a-w)}C${P(m,a-w*1.3)} ${P(r2,a-w*.6)} ${P(r2,a)}C${P(r2,a+w*.6)} ${P(m,a+w*1.3)} ${P(r1,a+w)}A${f(r1)} ${f(r1)} 0 0 0 ${P(r1,a-w)}Z`};
  const elmas=(r1,r2,a,w)=>{const m=(r1+r2)/2;return `M${P(r1,a)}L${P(m,a-w)}L${P(r2,a)}L${P(m,a+w)}Z`};
  // Orta
  const r0=16+R()*10;
  S.push(daire(0,0,r0));
  if(R()<.6)S.push(daire(0,0,r0*.45));
  // Halkalar
  let r=r0, i=0;
  const sinirlar=[];
  while(r<188){let k=sec([20,24,28,32,36]);if(r+k>196||196-(r+k)<16)k=196-r;sinirlar.push([r,r+k]);r+=k}
  const turler=["hucre","yaprak","yuvarlak","kemer","nokta","elmas","cift"];
  let oncekiTur="";
  for(const [r1,r2] of sinirlar){
    const secenek=[6,8,12,16,24,32].filter(n=>2*Math.PI*r1/n>=15&&2*Math.PI*r1/n<=70);
    const n=secenek.length?sec(secenek.slice(-3)):8, adim=2*Math.PI/n, kay=R()<.5?adim/2:0;
    let tur=i===0?sec(["yaprak","yuvarlak","cift"]):sec(turler.filter(t=>t!==oncekiTur));
    oncekiTur=tur;i++;
    if(tur==="hucre"){for(let j=0;j<n;j++)S.push(hucre(r1,r2,j*adim+kay,(j+1)*adim+kay));continue}
    S.push(halka(r1,r2));
    for(let j=0;j<n;j++){const a=j*adim+kay;
      if(tur==="yaprak"){S.push(sivri(r1,r2,a,adim*.48));if((r2-r1)>24)S.push(sivri(r1,r1+(r2-r1)*.6,a,adim*.24))}
      else if(tur==="yuvarlak")S.push(yuvarlak(r1,r2,a,adim*.42));
      else if(tur==="kemer"){S.push(yuvarlak(r1,r2,a,adim*.5));if((r2-r1)>24)S.push(daire(X((r1+r2)/2-2,a),Y((r1+r2)/2-2,a),Math.min((r2-r1)*.18,9)))}
      else if(tur==="nokta"){const m=(r1+r2)/2,rad=Math.min((r2-r1)*.36,m*Math.sin(adim/2)*.75);S.push(daire(X(m,a),Y(m,a),rad))}
      else if(tur==="elmas")S.push(elmas(r1,r2,a,adim*.42));
      else if(tur==="cift"){S.push(sivri(r1,r2,a,adim*.42));S.push(sivri(r1,r1+(r2-r1)*.6,a+adim/2,adim*.26))}
    }
  }
  mOnbellek.set(tarih,S);
  return S;
}
function mandalaSVG(tarih,renkler,disari){
  const S=mandalaSekil(tarih), rk=renkler||{};
  return `<svg ${disari?'xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" ':""}viewBox="-200 -200 400 400" role="img" aria-label="Mandala">`+
    `<g stroke="#5B4F5E" stroke-width="1.15" stroke-linejoin="round" fill-rule="evenodd">`+
    S.map((d,i)=>`<path data-b="${i}" d="${d}" fill="${/^#[0-9a-f]{6}$/i.test(rk[i]||"")?rk[i]:"#FFFFFF"}"/>`).join("")+`</g></svg>`;
}

/* ---- Handpan sesi (Web Audio ile üretilir) ---- */
const M_DIZI=[ // [ad, frekanslar] — ilk nota "ding" (ortadaki kalın ses)
  ["D Kurd",[146.83,220,233.08,261.63,293.66,329.63,349.23,392,440]],
  ["Celtic",[146.83,220,261.63,293.66,329.63,349.23,392,440,523.25]],
  ["Hicaz",[146.83,220,233.08,277.18,293.66,329.63,349.23,392,440]]];
const Handpan={ctx:null,ana:null,giris:null,z:null,acik:false,
  baslat(tarih){
    try{
      const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
      if(!this.ctx)this.ctx=new AC();
      const c=this.ctx;if(c.state==="suspended")c.resume();
      if(this.acik)return true;
      this.ana=c.createGain();this.ana.gain.setValueAtTime(0.0001,c.currentTime);this.ana.gain.exponentialRampToValueAtTime(0.55,c.currentTime+3);
      const yanki=c.createConvolver();yanki.buffer=this.yankiTampon(c);
      const kuru=c.createGain();kuru.gain.value=.8;const islak=c.createGain();islak.gain.value=.5;
      this.giris=c.createGain();this.giris.connect(kuru);this.giris.connect(yanki);yanki.connect(islak);
      kuru.connect(this.ana);islak.connect(this.ana);this.ana.connect(c.destination);
      const R=mRng(mTohum("ses-"+tarih));
      this.dizi=M_DIZI[Math.floor(R()*M_DIZI.length)][1];
      this.tempo=.42+R()*.16;this.R=Math.random;this.yer=4;this.sonraki=c.currentTime+.4;
      this.acik=true;this.z=setInterval(()=>this.planla(),150);
      return true;
    }catch(_){return false}
  },
  yankiTampon(c){const uz=Math.floor(c.sampleRate*3.4),b=c.createBuffer(2,uz,c.sampleRate);
    for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<uz;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/uz,3.2)}return b},
  nota(fr,t,guc){
    const c=this.ctx;
    [[1,1,3.6],[2,.42,2.2],[3,.14,1.2],[5.04,.035,.5]].forEach(([k,a,sure])=>{
      const o=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.value=fr*k*(k>1?1.0015:1);
      g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(guc*a,t+.012);g.gain.exponentialRampToValueAtTime(0.0001,t+sure);
      o.connect(g);g.connect(this.giris);o.start(t);o.stop(t+sure+.05);
    });
  },
  planla(){
    const c=this.ctx;if(!this.acik||!c)return;
    while(this.sonraki<c.currentTime+.6){
      const R=this.R,t=this.sonraki;
      if(R()<.16){this.sonraki+=this.tempo*(R()<.5?2:3);continue}           // sessizlik
      if(R()<.12){this.nota(this.dizi[0],t,.32)}                              // ding
      else{this.yer=Math.min(8,Math.max(1,this.yer+[-2,-1,-1,1,1,2][Math.floor(R()*6)]));
        this.nota(this.dizi[this.yer],t,.16+R()*.12);
        if(R()<.1)this.nota(this.dizi[Math.max(1,this.yer-2)],t+.01,.1)}
      this.sonraki+=this.tempo*[1,1,1,2,2,3][Math.floor(R()*6)];
    }
  },
  durdur(){
    if(!this.acik)return;this.acik=false;clearInterval(this.z);
    const c=this.ctx,ana=this.ana;
    try{ana.gain.cancelScheduledValues(c.currentTime);ana.gain.setValueAtTime(Math.max(ana.gain.value,0.0001),c.currentTime);
      ana.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+1.2)}catch(_){}
    setTimeout(()=>{try{ana.disconnect()}catch(_){}},1500);
  },
  zil(){ // 10 dakika dolunca yumuşak bir çan
    if(!this.ctx||!this.acik)return;const t=this.ctx.currentTime+.05;
    this.nota(this.dizi[4],t,.3);this.nota(this.dizi[6],t+.35,.25);this.nota(this.dizi[8],t+.7,.22);
  }
};
document.addEventListener("visibilitychange",()=>{
  if(!Handpan.ctx)return;
  if(document.visibilityState==="hidden")Handpan.ctx.suspend().catch(()=>{});
  else if(Handpan.acik)Handpan.ctx.resume().catch(()=>{});
});

/* ---- Kayıt yardımcıları ---- */
function mKayit(tarih){let m=D.mandala[tarih];
  if(!m)m=D.mandala[tarih]={r:{},bitti:false,duygu:"",sure:0,v:2,guc:""};
  else if(m.v!==2&&!mDoluMu(m))m.v=2;   // hiç boyanmamış eski kayıt: yeni desene geçebilir
  return m}
function mDoluMu(m){return !!m&&(m.bitti||Object.keys(m.r||{}).length>0)}
function mSurum(m){return m&&m.v!==2&&mDoluMu(m)?1:2}
function mSVG(t,m,dis){return mSurum(m)===1?mandalaSVG(t,m.r,dis):mandala2SVG(t,m&&m.r,dis)}
function mVarsayilanRenk(t){return mSurum(D.mandala[t])===2?mandala2Bilgi(t).palet[0]:M_RENKLER[2]}
function mHex(h){h=h.replace("#","");return [0,2,4].map(i=>parseInt(h.substr(i,2),16))}
function mKaris(a,b,t){const x=mHex(a),y=mHex(b);return "#"+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,"0")).join("")}
function mKaranlik(acik){if(mEkran)mEkran.classList.toggle("mkaranlik",!!acik)}
function mDuyguBul(k){return M_DUYGU.find(d=>d.k===k)}

/* ---- Bugün kartı ---- */
function mandalaKarti(){
  const b=bugun(),m=D.mandala[b],dolu=m&&Object.keys(m.r).length>0,B=mandala2Bilgi(b);
  const sayi=Object.values(D.mandala).filter(mDoluMu).length;
  const gunler=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const k=bugun(d);
    const x=D.mandala[k];return `<span title="${k}" style="opacity:${x&&x.bitti?1:.35}">${x&&x.bitti?"🌸":"·"}</span>`}).join("");
  const baslik=m&&m.bitti?"Bugün kendine vakit ayırdın ✓":dolu?"Mandalan yarım kaldı":"Bugünün mandalası hazır";
  const alt=m&&m.bitti&&m.duygu?`${mDuyguBul(m.duygu)?.e||""} ${mDuyguBul(m.duygu)?.a||""}`:`<b>${kac(B.hafta.ad)}</b> haftası · ${kac(B.sembolAd)}. Nefes, handpan sesi ve boyama.`;
  return `<div class="kart mkart">
    <button class="mini" data-m-ac aria-label="Bugünün mandalasını aç">${mSVG(b,m)}</button>
    <div style="flex:1;min-width:0"><div class="etiket">🎨 Kendime 10 dakika</div>
      <h3 style="margin:4px 0 2px">${baslik}</h3><p class="kucuk soluk">${alt}</p>
      <div class="satir" style="margin-top:10px;gap:8px;flex-wrap:wrap"><button class="btn ince" data-m-ac>${m&&m.bitti?"Yeniden aç":dolu?"Devam et":"Başla"}</button>
      ${sayi?`<button class="btn ince ikincil" data-m-defter>Güç galerim · ${sayi}</button>`:""}</div>
      <div class="mhafta" aria-label="Son 7 gün">${gunler}</div></div></div>`;
}

/* ---- Tam ekran ---- */
let mEkran=null;
function mEkranAc(){
  if(mEkran)mEkran.remove();
  mEkran=document.createElement("div");mEkran.className="mekran";
  document.body.appendChild(mEkran);document.body.style.overflow="hidden";
  mEkran.addEventListener("click",mTik);
  mEkran.addEventListener("input",e=>{
    if(e.target.id==="mSerbest"&&mDurum)mRenkSec(e.target.value.toUpperCase());
    if(e.target.id==="mGucum"&&mDurum&&mDurum.tarih){mKayit(mDurum.tarih).guc=e.target.value.slice(0,40);kaydet()}
  });
  return mEkran;
}
let mDurum=null;   // {tarih, adim, renk, geri:[], basla, gecen, zz, nz, zilCaldi}
function mYeniDurum(t){return {tarih:t,renk:mVarsayilanRenk(t),geri:[],basla:Date.now(),zilCaldi:false,ses:true}}
function mandalaAc(tarih){
  tarih=tarih||bugun();
  const m=D.mandala[tarih];
  mEkranAc();
  mDurum=mYeniDurum(tarih);
  if(mDurum.ses)mDurum.ses=Handpan.baslat(tarih);
  if(tarih===bugun()&&!mDoluMu(m))mNefes();else mBoya();
}
function mBar(orta){
  return `<div class="mbar"><button data-m-kapat aria-label="Kapat">×</button><span class="mzaman">${orta||""}</span>
    <button data-m-ses aria-label="Ses">${mDurum.ses?"🔊":"🔇"}</button></div>`;
}
function mNefes(){
  clearInterval(mDurum.nz);mKaranlik(false);
  mDurum.adim="nefes";
  mEkran.innerHTML=`${mBar("Önce biraz nefes")}
   <div class="nefes"><div class="daire"></div><div class="komut" id="mKomut">Nefes al</div>
     <p class="rehber" id="mRehber">${M_REHBER[0]}</p><p class="kucuk soluk" id="mSay">1 / ${M_DONGU}</p></div>
   <div class="malt"><button class="btn ikincil" data-m-niyet>Devam et ›</button></div>`;
  const bas=Date.now();
  mDurum.nz=setInterval(()=>{
    if(!mEkran||mDurum.adim!=="nefes")return clearInterval(mDurum.nz);
    const g=Date.now()-bas,d=Math.floor(g/12000),e=g%12000;
    if(d>=M_DONGU){clearInterval(mDurum.nz);return mNiyet()}
    const k=document.getElementById("mKomut");if(k)k.textContent=e<4000?"Nefes al":e<6000?"Tut":"Yavaşça ver";
    const r=document.getElementById("mRehber");if(r&&r.dataset.d!==String(d)){r.dataset.d=d;r.textContent=M_REHBER[d%M_REHBER.length]}
    const s=document.getElementById("mSay");if(s)s.textContent=`${d+1} / ${M_DONGU}`;
  },250);
}
/* Haftanın teması (haftanın ilk açılışında) + günün sembolü ve sorusu */
function mNiyet(temaGoster){
  clearInterval(mDurum.nz);mKaranlik(false);
  if(mSurum(D.mandala[mDurum.tarih])===1)return mBoya();
  mDurum.adim="niyet";
  const t=mDurum.tarih,B=mandala2Bilgi(t),H=haftaBul(t),yeni=t===bugun()&&D.haftaGordu!==H.anahtar,goster=yeni||temaGoster;
  mEkran.innerHTML=`${mBar(kac(B.tema.ad))}
   <div class="mniyet">
     ${goster?`<div class="mhbilgi"><div class="etiket">${yeni?"✨ Yeni hafta başlıyor":"Bu haftanın teması"}</div>
       <h2>${kac(B.hafta.ad)} haftası</h2><p>${kac(B.hafta.bilgi)}</p></div>`
     :`<div class="etiket">${kac(B.hafta.ad)} haftası · ${B.gunAd}</div>`}
     <div class="msembol">${mandala2SVG(t,null)}</div>
     <div class="msembol-ad">${kac(B.sembolAd)}</div>
     <p class="manlam">${kac(B.anlam)}</p>
     <h2 class="msoru">${kac(B.niyet)}</h2>
     <p class="kucuk soluk">Cevabı yazmak zorunda değilsin; boyarken aklında tut.</p>
     ${goster?"":`<button class="btn ince ikincil" style="margin-top:12px" data-m-hbilgi>Bu haftanın temasını oku</button>`}
   </div>
   <div class="malt"><button class="btn ada" data-m-boya>Boyamaya başla ›</button></div>`;
  if(yeni){D.haftaGordu=H.anahtar;kaydet()}
}
function mBoya(){
  clearInterval(mDurum.nz);mKaranlik(false);
  mDurum.adim="boya";
  const t=mDurum.tarih,m=mKayit(t),v2=mSurum(m)===2,B=v2?mandala2Bilgi(t):null;
  const tarihYazi=t===bugun()?"Bugünün mandalası":trTarih(t,true);
  const dugme=r=>`<button data-m-renk="${r}" class="${r===mDurum.renk?"aktif":""}${r==="#FFFFFF"?" silgi":""}" style="background:${r}" aria-label="${r==="#FFFFFF"?"Beyaz / sil":"Renk "+r}"></button>`;
  mEkran.innerHTML=`${mBar(`<span id="mSure">${tarihYazi}</span>`)}
   ${v2?`<p class="msoru-k">💭 ${kac(B.niyet)}</p>`:""}
   <p class="kucuk soluk" style="text-align:center;margin:0 16px">Bir renk seç, bir bölmeye dokun. Doğru ya da yanlış renk yok.</p>
   <div class="mtuval" id="mTuval">${mSVG(t,m)}</div>
   ${v2?`<div class="mgunpalet"><span class="kucuk soluk">Günün paleti ✨</span>${B.palet.map(dugme).join("")}</div>`:""}
   <div class="mpalet">${M_RENKLER.map(dugme).join("")}</div>
   <div class="mpalet-alt">
     <label class="mserbest" title="İstediğin rengi seç">🎨 Başka renk<input type="color" id="mSerbest" value="${/^#[0-9a-f]{6}$/i.test(mDurum.renk)?mDurum.renk:"#E9806A"}"></label>
     <span class="kucuk soluk">Seçili:</span><span class="msecili" id="mSecili" style="background:${mDurum.renk}"></span>
   </div>
   <div class="malt">
     <button class="btn ikincil" data-m-geri>↶ Geri al</button>
     <button class="btn ikincil" data-m-muzik>🎵 Müziğim</button>
     <button class="btn ada" data-m-bitir>Bitirdim ✓</button></div>`;
  clearInterval(mDurum.zz);
  const sureYaz=()=>{const sn=Math.floor((Date.now()-mDurum.basla)/1000),el=document.getElementById("mSure");
    if(el&&sn>=60)el.textContent=`${Math.floor(sn/60)} dk · ${tarihYazi}`;
    if(sn>=M_HEDEF_SN&&!mDurum.zilCaldi){mDurum.zilCaldi=true;Handpan.zil();tost("10 dakikayı kendine ayırdın 💛 İstersen devam et")}};
  sureYaz();mDurum.zz=setInterval(sureYaz,5000);
}
function mBitir(){
  clearInterval(mDurum.zz);mKaranlik(false);
  mDurum.adim="bitir";
  const t=mDurum.tarih,m=mKayit(t);
  mEkran.innerHTML=`${mBar("")}
   <div style="padding:6px 20px 30px;text-align:center">
     <div class="mtuval" style="width:min(64vw,36vh,320px)">${mSVG(t,m)}</div>
     <h2 style="font-family:Fraunces,serif;margin:18px 0 6px">Nasıl hissediyorsun?</h2>
     <div class="cip-grup" style="justify-content:center">${M_DUYGU.map(d=>`<button class="cip-sec ${m.duygu===d.k?"aktif":""}" data-m-duygu="${d.k}">${d.e} ${d.a}</button>`).join("")}</div>
     <div id="mSon"></div>
   </div>`;
  if(m.duygu)mSonGoster();
}
function mSonGoster(){
  const s=document.getElementById("mSon");if(!s)return;
  const m=D.mandala[mDurum.tarih];
  if(mSurum(m)===2){
    s.innerHTML=`<label for="mGucum" style="display:block;margin:20px 0 6px;font-weight:700">Bugünkü gücüm ne? <span class="soluk" style="font-weight:400">(istersen, tek kelime)</span></label>
      <input id="mGucum" maxlength="40" autocomplete="off" placeholder="Örneğin: sabır, cesaret, gülmek" value="${kac(m.guc||"")}" style="max-width:320px;margin:0 auto;display:block;text-align:center">
      <div class="satir" style="justify-content:center;margin-top:16px"><button class="btn ada" data-m-kart>✨ Güç kartımı gör</button></div>`;
    return;
  }
  s.innerHTML=`<p style="margin:18px 0 12px">Kendine ayırdığın bu zaman için teşekkürler 💛</p>
    <div class="satir" style="justify-content:center;gap:8px;flex-wrap:wrap">
      <button class="btn" data-m-paylas>Kızlarla paylaş</button>
      <button class="btn ikincil" data-m-defter>Güç galerim</button>
      <button class="btn ikincil" data-m-kapat>Kapat</button></div>`;
}
/* ---- Güç kartı: koyu zeminde ışıyan mandala ---- */
function mKartBilgi(t){
  const m=D.mandala[t],B=mandala2Bilgi(t),oku=m2RenkOkuma(m.r),du=mDuyguBul(m.duygu);
  const ana=oku[0]?oku[0][4][3]:"#9B5DE5";
  return {m,B,oku,du,ana,ic:mKaris(ana,"#FFFFFF",.35),orta:mKaris(ana,"#1A1030",.45)};
}
function mGucKarti(){
  clearInterval(mDurum.zz);clearInterval(mDurum.nz);
  mDurum.adim="kart";mKaranlik(true);
  const t=mDurum.tarih,{m,B,oku,du,ic,orta}=mKartBilgi(t);
  mEkran.innerHTML=`<div class="mbar"><button data-m-kapat aria-label="Kapat">×</button><span class="mzaman">Güç kartın</span>
     <button data-m-ses aria-label="Ses">${mDurum.ses?"🔊":"🔇"}</button></div>
   <div class="gkart" style="background:radial-gradient(circle at 50% 30%,${ic} 0%,${orta} 30%,#140B26 70%)">
     <div class="gk-ust">${kac(B.tema.ad)} · ${kac(B.hafta.ad)} haftası</div>
     <div class="gk-mandala">${mSVG(t,m)}</div>
     <div class="gk-sembol">${kac(B.sembolAd)}</div>
     <div class="gk-guc">“${kac(B.guc)}”</div>
     <div class="gk-anlam">${kac(B.anlam)}</div>
     ${oku.length?`<div class="gk-renk"><div class="gk-noktalar">${oku.map(a=>`<span style="background:${a[4][2]}"></span>`).join("")}</div>
       <div>${oku.map(a=>`<b>${a[1]}</b> ${a[2]}`).join(" · ")}</div>
       <p>${oku.slice(0,2).map(a=>a[3]).join(" ")}</p></div>`:""}
     ${m.guc?`<div class="gk-gucum">Bugünkü gücüm: <b>${kac(m.guc)}</b></div>`:""}
     <div class="gk-alt">${kac(D.profil.ad)} · ${trTarih(t)}${du?" · "+du.e+" "+du.a:""} · Kanka VIP</div>
   </div>
   <p class="gk-not">Renkler tanı koymaz; sadece kendine sorman için bir kapı aralar: Bugün en çok neye ihtiyacım var?</p>
   <div class="malt">
     <button class="btn" data-m-paylas>Kızlarla paylaş</button>
     <button class="btn ikincil" data-m-defter>Güç galerim</button>
     <button class="btn ikincil" data-m-boya>🎨 Boyamaya dön</button></div>`;
}
function mSureEkle(){
  if(!mDurum||!mDurum.tarih)return;
  const m=D.mandala[mDurum.tarih];
  if(m){m.sure=(m.sure||0)+Math.round((Date.now()-mDurum.basla)/1000);mDurum.basla=Date.now()}
}
function mandalaKapat(){
  if(!mEkran)return;
  if(mDurum){mSureEkle();clearInterval(mDurum.zz);clearInterval(mDurum.nz)}
  Handpan.durdur();
  const m=mDurum&&D.mandala[mDurum.tarih];if(m&&!mDoluMu(m)&&!m.sure)delete D.mandala[mDurum.tarih];
  kaydet();mEkran.remove();mEkran=null;mDurum=null;document.body.style.overflow="";
  if(typeof sekme!=="undefined"&&sekme==="bugun")ciz();
}
function mandalaDefter(){
  if(!mEkran){mEkranAc();mDurum={tarih:null,ses:false}}
  else if(mDurum){mSureEkle();clearInterval(mDurum.zz);clearInterval(mDurum.nz)}
  Handpan.durdur();if(mDurum)mDurum.ses=false;
  if(mDurum)mDurum.adim="defter";
  mKaranlik(false);
  const liste=Object.entries(D.mandala).filter(([,m])=>mDoluMu(m)).sort((a,b)=>b[0].localeCompare(a[0]));
  const toplamDk=Math.round(liste.reduce((t,[,m])=>t+(m.sure||0),0)/60);
  mEkran.innerHTML=`<div class="mbar"><button data-m-kapat aria-label="Kapat">×</button><span class="mzaman">Güç galerim</span><span style="width:44px"></span></div>
   <p class="kucuk soluk" style="text-align:center;margin:0 16px">${liste.length?`${liste.length} mandala · kendine ayırdığın toplam ${toplamDk} dakika`:"Henüz boyanmış mandala yok. İlki bugün olsun mu?"}</p>
   <div class="mgrid">${liste.map(([t,m])=>{const v2=mSurum(m)===2&&m.bitti,B=v2?mandala2Bilgi(t):null;
     return `<button data-m-gun="${t}">${mSVG(t,m)}
     <div class="kucuk" style="margin-top:6px;font-weight:700">${trTarih(t,true)}</div>
     ${v2?`<div class="mg-guc">“${kac(B.guc)}”</div>`:""}
     <div class="kucuk soluk">${m.bitti?(mDuyguBul(m.duygu)?.e||"✓")+(m.guc?" · "+kac(m.guc):""):"yarım"}</div></button>`}).join("")}</div>
   ${D.mandala[bugun()]&&mDoluMu(D.mandala[bugun()])?"":`<div class="malt"><button class="btn" data-m-gun="${bugun()}">🎨 Bugünün mandalası</button></div>`}`;
}
/* ---- Resim olarak paylaşma ---- */
async function mResim(t,m){
  const url=URL.createObjectURL(new Blob([mSVG(t,m,true)],{type:"image/svg+xml"}));
  try{const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=url});return img}
  finally{setTimeout(()=>URL.revokeObjectURL(url),2000)}
}
function mSar(x,metin,gen){const k=String(metin).split(" "),s=[];let a="";
  for(const w of k){const d=a?a+" "+w:w;if(x.measureText(d).width>gen&&a){s.push(a);a=w}else a=d}if(a)s.push(a);return s}
async function mKartCiz(t){
  const {m,B,oku,du,ic,orta}=mKartBilgi(t),W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  try{await Promise.all(["italic 600 54px Fraunces","700 30px Nunito","400 30px Nunito"].map(f=>document.fonts.load(f)))}catch(_){}
  x.fillStyle="#140B26";x.fillRect(0,0,W,H);
  const g=x.createRadialGradient(W/2,430,0,W/2,430,900);g.addColorStop(0,ic);g.addColorStop(.3,orta);g.addColorStop(.75,"#140B26");
  x.fillStyle=g;x.fillRect(0,0,W,H);
  x.textAlign="center";x.fillStyle="rgba(255,255,255,.8)";x.font="700 28px Nunito, sans-serif";
  x.fillText(`${B.tema.ad} · ${B.hafta.ad} haftası`.toLocaleUpperCase("tr-TR"),W/2,82);
  const img=await mResim(t,m);
  x.save();x.shadowColor="rgba(255,236,200,.75)";x.shadowBlur=70;x.drawImage(img,W/2-310,120,620,620);x.restore();
  x.drawImage(img,W/2-310,120,620,620);
  let y=800;
  x.fillStyle="#FFE6A8";x.font="700 30px Nunito, sans-serif";x.fillText(B.sembolAd.toLocaleUpperCase("tr-TR"),W/2,y);y+=66;
  x.fillStyle="#FFFFFF";x.font="italic 600 52px Fraunces, Georgia, serif";
  for(const s of mSar(x,"“"+B.guc+"”",900)){x.fillText(s,W/2,y);y+=64}
  y+=4;x.fillStyle="rgba(255,255,255,.85)";x.font="400 30px Nunito, sans-serif";
  for(const s of mSar(x,B.anlam,900)){x.fillText(s,W/2,y);y+=40}
  if(oku.length){y+=26;const n=oku.length,ara=46,bas=W/2-(n-1)*ara/2;
    oku.forEach((a,i)=>{x.beginPath();x.arc(bas+i*ara,y-10,15,0,Math.PI*2);x.fillStyle=a[4][2];x.fill();x.lineWidth=3;x.strokeStyle="rgba(255,255,255,.85)";x.stroke()});
    y+=50;x.fillStyle="rgba(255,255,255,.9)";x.font="600 28px Nunito, sans-serif";
    for(const s of mSar(x,oku.map(a=>a[1]+" "+a[2]).join(" · "),940)){x.fillText(s,W/2,y);y+=38}}
  if(m.guc){y+=24;x.font="400 32px Nunito, sans-serif";x.fillStyle="#FFFFFF";
    const on="Bugünkü gücüm: ",w1=x.measureText(on).width;x.font="italic 600 40px Fraunces, Georgia, serif";const w2=x.measureText(m.guc).width;
    const sol=W/2-(w1+w2)/2;x.textAlign="left";x.font="400 32px Nunito, sans-serif";x.fillText(on,sol,y);
    x.font="italic 600 40px Fraunces, Georgia, serif";x.fillStyle="#FFE6A8";x.fillText(m.guc,sol+w1,y);x.textAlign="center"}
  x.fillStyle="rgba(255,255,255,.65)";x.font="600 26px Nunito, sans-serif";
  x.fillText(`${D.profil.ad} · ${trTarih(t)}${du?" · "+du.a:""} · Kanka VIP`,W/2,H-46);
  return c;
}
async function mPaylas(){
  const t=mDurum&&mDurum.tarih;if(!t)return;
  try{
    const m=D.mandala[t];let c;
    if(mSurum(m)===2&&m.bitti)c=await mKartCiz(t);
    else{const img=await mResim(t,m);
      c=document.createElement("canvas");c.width=c.height=1080;const x=c.getContext("2d");
      x.fillStyle="#FBF5EE";x.fillRect(0,0,1080,1080);x.drawImage(img,70,50,940,940);
      x.fillStyle="#8A7E8C";x.font="600 30px Nunito, sans-serif";x.textAlign="center";
      x.fillText(`${D.profil.ad} · ${trTarih(t,true)} · Kanka VIP`,540,1040)}
    const blob=await new Promise(ok=>c.toBlob(ok,"image/png"));
    const dosya=new File([blob],`guc-karti-${t}.png`,{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[dosya]})){await navigator.share({files:[dosya],text:"Bugünkü güç kartım 🎨💛"});return}
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=dosya.name;document.body.appendChild(a);a.click();
    setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);tost("Resim indirildi; WhatsApp'tan gönderebilirsin");
  }catch(e){if(e&&e.name!=="AbortError")tost("Resim hazırlanamadı")}
}
function mRenkSec(r){
  mDurum.renk=r;
  mEkran.querySelectorAll("[data-m-renk]").forEach(x=>x.classList.toggle("aktif",x.dataset.mRenk===r));
  const s=mEkran.querySelector("#mSecili");if(s)s.style.background=r;
}
function mSesKapat(){
  Handpan.durdur();mDurum.ses=false;const b=mEkran&&mEkran.querySelector("[data-m-ses]");if(b)b.textContent="🔇";
}
function mMuzikPanel(){
  mEkran.querySelector(".mpanel")?.remove();
  const p=document.createElement("div");p.className="mpanel";
  p.innerHTML=`<div class="mpanel-ic">
    <div class="kart-baslik"><h3>🎵 Kendi müziğin</h3><button class="sil" data-m-panel-kapat aria-label="Kapat">×</button></div>
    ${D.muzikUrl?`<button class="btn tam" data-m-muzik-ac style="margin-top:6px">▶ Müziğimi aç</button>
      <p class="kucuk soluk" style="margin-top:6px">Müzik açılınca buraya geri dön ve boyamaya devam et.</p>`
    :`<p class="kucuk" style="margin-top:4px">Uygulamanın kendi handpan sesi yerine sevdiğin bir müziği dinleyebilirsin. Bir kez eklemen yeterli:</p>
      <ol class="madim"><li>Aşağıdan YouTube ya da Spotify'da handpan ara.</li>
      <li>Beğendiğin müzikte <b>Paylaş</b> → <b>Bağlantıyı kopyala</b>'ya dokun.</li>
      <li>Kanka VIP'e geri dön, bağlantıyı aşağıdaki kutuya yapıştır ve <b>Kaydet</b>.</li></ol>`}
    <div class="satir" style="gap:8px;margin-top:10px;flex-wrap:wrap">${M_MUZIK_ARA.map(([a,u])=>`<a class="btn ince ikincil" href="${u}" target="_blank" rel="noopener noreferrer" data-m-muzik-dis>${a}</a>`).join("")}</div>
    <label>Müzik bağlantın</label>
    <input id="mMuzikUrl" type="url" inputmode="url" placeholder="https://… yapıştır" value="${kac(D.muzikUrl)}">
    <button class="btn ada tam" style="margin-top:8px" data-m-muzik-kaydet>Kaydet</button>
    <p class="kucuk soluk" style="margin-top:8px">Not: YouTube, uygulamadan çıkınca çoğu telefonda müziği durdurur. Spotify ise arkada çalmaya devam eder.</p>
  </div>`;
  mEkran.appendChild(p);
}
function mTik(e){
  if(!mDurum)return;
  const yol=e.target.closest("path[data-b]");
  if(yol&&mDurum.adim==="boya"&&e.target.closest("#mTuval")){
    const m=mKayit(mDurum.tarih),i=yol.dataset.b,once=m.r[i]||"";
    const yeni=mDurum.renk==="#FFFFFF"?"":mDurum.renk;
    if(once===yeni)return;
    mDurum.geri.push([i,once]);if(mDurum.geri.length>200)mDurum.geri.shift();
    if(yeni)m.r[i]=yeni;else delete m.r[i];
    yol.setAttribute("fill",yeni||"#FFFFFF");kaydet();return;
  }
  const b=e.target.closest("button,a[data-m-muzik-dis]");if(!b)return;const d=b.dataset;
  if(d.mKapat!==undefined)return mandalaKapat();
  if(d.mSes!==undefined){
    if(Handpan.acik){Handpan.durdur();mDurum.ses=false}else{mDurum.ses=Handpan.baslat(mDurum.tarih||bugun());if(!mDurum.ses)tost("Bu telefonda ses çalınamadı")}
    b.textContent=mDurum.ses?"🔊":"🔇";if(mDurum.ses)tost("Ses gelmiyorsa telefonun sessiz modunu kapat");return}
  if(d.mNiyet!==undefined)return mNiyet();
  if(d.mHbilgi!==undefined)return mNiyet(true);
  if(d.mBoya!==undefined)return mBoya();
  if(d.mRenk){mRenkSec(d.mRenk);return}
  if(d.mGeri!==undefined){const s=mDurum.geri.pop();if(!s)return tost("Geri alınacak bir şey yok");
    const m=mKayit(mDurum.tarih);if(s[1])m.r[s[0]]=s[1];else delete m.r[s[0]];
    const p=mEkran.querySelector(`#mTuval path[data-b="${s[0]}"]`);if(p)p.setAttribute("fill",s[1]||"#FFFFFF");kaydet();return}
  if(d.mMuzik!==undefined)return mMuzikPanel();
  if(d.mPanelKapat!==undefined){mEkran.querySelector(".mpanel")?.remove();return}
  if(d.mMuzikAc!==undefined){const u=guvenliUrl(D.muzikUrl);if(u){mSesKapat();mEkran.querySelector(".mpanel")?.remove();window.open(u,"_blank","noopener")}return}
  if(d.mMuzikKaydet!==undefined){const v=(mEkran.querySelector("#mMuzikUrl")?.value||"").trim();
    if(!v){D.muzikUrl="";kaydet();tost("Müzik bağlantısı silindi");return mMuzikPanel()}
    const u=guvenliUrl(v);if(!u)return tost("Bağlantı https:// ile başlamalı");
    D.muzikUrl=u;kaydet();tost("Müziğin kaydedildi 🎵");return mMuzikPanel()}
  if(d.mMuzikDis!==undefined){mSesKapat();return}   // arama bağlantısı kendi kendine açılır
  if(d.mBitir!==undefined){mSureEkle();return mBitir()}
  if(d.mDuygu){const m=mKayit(mDurum.tarih);m.duygu=d.mDuygu;m.bitti=true;kaydet();
    mEkran.querySelectorAll("[data-m-duygu]").forEach(x=>x.classList.toggle("aktif",x===b));
    if(!document.getElementById("mGucum"))mSonGoster();return}
  if(d.mKart!==undefined){const g=mEkran.querySelector("#mGucum");if(g){mKayit(mDurum.tarih).guc=g.value.trim().slice(0,40);kaydet()}return mGucKarti()}
  if(d.mPaylas!==undefined)return mPaylas();
  if(d.mDefter!==undefined)return mandalaDefter();
  if(d.mGun){const t=d.mGun,m=D.mandala[t];mDurum=mYeniDurum(t);mDurum.ses=Handpan.baslat(t);
    if(m&&m.bitti&&mSurum(m)===2)return mGucKarti();
    if(t===bugun()&&!mDoluMu(m))mNefes();else mBoya();return}
}

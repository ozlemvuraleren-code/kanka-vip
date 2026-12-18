/* Kanka VIP — Yeni mandala (PROTOTİP)
   - Her ay, 12 aylık sağlamlık yolculuğunun temasına bağlı bir sembol ailesi.
   - Her gün: farklı merkez sembol + farklı çerçeve + farklı simetri + farklı motif halkaları.
   - Canlı, açıktan koyuya 10 renk ailesi; her ailenin bir "renk dili" var.
   - Boyama sonunda: koyu zeminde ışıyan "güç kartı". */

/* ================= RENKLER ================= */
const M2_AILE=[ // [anahtar, ad, anlam, yansıma cümlesi, 6 ton açıktan koyuya]
 ["kirmizi","Kırmızı","cesaret ve canlılık","Kırmızı, içindeki cesareti ve canlılığı çağırıyor olabilir.",["#FFC2C2","#FF7B7B","#FF3B3B","#E01E37","#B5121B","#7A0A12"]],
 ["turuncu","Turuncu","neşe ve yaratıcılık","Turuncu, neşeye ve yaratıcılığa yer açtığını gösteriyor olabilir.",["#FFD8B0","#FFB066","#FF8C1A","#F26A0A","#C94E06","#8A3204"]],
 ["sari","Sarı","umut ve ışık","Sarı, umudun ve ışığın senden yana olduğunu hatırlatıyor.",["#FFF3A6","#FFE45C","#FFD21F","#F5B700","#D99A00","#A87400"]],
 ["yesil","Yeşil","büyüme ve iyileşme","Yeşil, içinde büyüyen ve iyileşen bir şeylere işaret ediyor olabilir.",["#C9F2B5","#8EDB6A","#4CBB2F","#2E9E44","#1B7A3A","#0E5229"]],
 ["turkuaz","Turkuaz","ferahlık ve ifade","Turkuaz, ferahlamaya ve kendini ifade etmeye davet ediyor.",["#B8F3F0","#62DCD6","#1FC2C2","#0EA5A8","#0A7F86","#075A60"]],
 ["mavi","Mavi","sakinlik ve güven","Mavi, sakinliği ve güveni aradığını ya da bulduğunu söylüyor olabilir.",["#BFD9FF","#7AB2FF","#3B82F6","#1F5FD6","#1442A0","#0B2A6B"]],
 ["mor","Mor","dönüşüm ve bilgelik","Mor, dönüşümün ve iç bilgeliğin rengi.",["#E3CCFF","#C59BFF","#9B5DE5","#7B2CBF","#5A189A","#3C096C"]],
 ["pembe","Pembe","şefkat ve sevgi","Pembe, kendine şefkatle yaklaştığını gösteriyor olabilir.",["#FFD3EC","#FF9CCF","#FF5FAF","#F72585","#C9186C","#8E0F4C"]],
 ["toprak","Toprak","köklenme ve sağlamlık","Toprak tonları, köklenmeye ve sağlam durmaya dair.",["#F1D9BD","#D9A86C","#B9783F","#8C5226","#633617","#3D200C"]],
 ["notr","Siyah-beyaz","denge ve sadelik","Nötr tonlar, sadeliğe ve dengeye alan açıyor.",["#FFFFFF","#D9D9D9","#9E9E9E","#5C5C5C","#2A2A2A","#000000"]]
];
const M2_RENK_AILE={};M2_AILE.forEach(([k,,,,t])=>t.forEach(c=>M2_RENK_AILE[c.toUpperCase()]=k));
const R2=(aile,ton)=>M2_AILE.find(a=>a[0]===aile)[4][ton-1];

/* ================= SEMBOLLER ================= */
const M2_SEMBOL={
 goz:["Ayna","Kendine meraklı ve nazik bir gözle bakmak, değişimin başlangıcıdır."],
 spiral:["Spiral","Büyümek düz bir çizgi değildir; her dönüş seni biraz daha ileri taşır."],
 yildiz:["Kutup Yıldızı","Karanlık ne kadar derinse yıldızlar o kadar parlak görünür."],
 ay:["Ay","Ay da evre evre değişir; her hâlin geçer ve yeniden dolarsın."],
 dalga:["Dalga","Dalgayı durduramazsın ama onunla yüzmeyi öğrenebilirsin."],
 lotus:["Lotus","Çamurun içinden açar; zorluklar güzelliğin toprağı olabilir."],
 petek:["Bal Peteği","Sağlam sınırlar, içindeki tatlılığı korur."],
 pusula:["Pusula Gülü","Yolunu kaybettiğinde değerlerin seni yönlendirir."],
 dag:["Dağ","Zirveye adım adım çıkılır; dinlenmek de yolun parçası."],
 agac:["Hayat Ağacı","Kökleri derinde olan ağaç fırtınada eğilir ama devrilmez."],
 kalp:["Kalp","Kendine gösterdiğin şefkat, en güçlü kalkanındır."],
 cicek:["Çiçek","Küçük sevinçler, hayatın açan çiçekleridir."],
 kus:["Kuş","Kanatlarına güven; rüzgâr seni taşır."],
 nar:["Nar","Bir narın içinde yüzlerce tane; senin içinde de sayısız güç."],
 kelebek:["Kelebek","Dönüşüm zaman ister; koza da yolculuğun parçası."],
 gunes:["Güneş","Bulutlar geçicidir; güneş hep oradadır."],
 basak:["Başak","Ektiğin her küçük şey, zamanı gelince filizlenir."]
};

/* ================= 12 AYIN TEMASI ================= */
const M2_TEMA=[
 {ad:"Kendimle Tanışıyorum",sembol:["goz","spiral","yildiz"],motif:["hucre","nokta","damla","yaprak","spiralKanca"],
  palet:[["kirmizi",2],["turuncu",3],["sari",2],["turkuaz",3],["mor",3],["pembe",2]],
  niyet:["Bugün kendinde neyi merak ediyorsun?","Kendine hangi gözle bakmak istersin?","Bugün kendinde fark ettiğin küçük bir güzellik ne?"],
  guc:["Kendimi merakla ve nazikçe tanıyorum.","İçimde keşfedilmeyi bekleyen bir dünya var.","Kendi hikâyemin hem yazarı hem okuruyum.","Olduğum hâlimle buradayım ve bu yeterli."]},
 {ad:"Duygularımla Dostum",sembol:["ay","dalga","lotus"],motif:["dalgaBant","damla","hilal","yuvarlak","kemer"],
  palet:[["mavi",3],["turkuaz",2],["mor",3],["pembe",3],["sari",2],["mavi",5]],
  niyet:["Şu an içinde hangi duygu var? Ona bir renk versen hangisi olurdu?","Bugün hangi duygun biraz ilgi istiyor?","Bu hafta seni en çok ne duygulandırdı?"],
  guc:["Duygularım misafirim; gelirler ve giderler.","Her duygum bana bir şey anlatıyor.","Hissettiğim her şey insan olmamın parçası.","Dalgalar ne kadar büyük olsa da ben okyanusum."]},
 {ad:"Sınırlarım, Alanım",sembol:["petek","pusula","dag"],motif:["tugla","elmas","hucre","zigzag","zincir"],
  palet:[["yesil",4],["toprak",3],["sari",3],["turuncu",4],["mavi",4],["toprak",5]],
  niyet:["Bugün neye 'evet', neye 'hayır' demek istiyorsun?","Kendine ait alanında seni ne iyi hissettiriyor?","Hangi sınırın seni koruyor?"],
  guc:["Sınırlarım beni ve sevdiklerimi korur.","'Hayır' demek de kendime 'evet' demektir.","Alanım bana ait ve kıymetli.","Sağlam sınırlar, yumuşak bir kalbi korur."]},
 {ad:"Bedenim, Evim",sembol:["agac","kalp","cicek"],motif:["yaprak","tuy","cift","cicekler","yuvarlak"],
  palet:[["yesil",3],["yesil",2],["sari",3],["kirmizi",3],["turuncu",2],["toprak",4]],
  niyet:["Bedenin bugün sana ne söylüyor?","Bugün bedenine nasıl iyi davrandın?","Nefesin şu an nasıl? Bir kez derin al."],
  guc:["Bedenim beni taşıyan en sadık dostum.","Nefesim her an yanımda taşıdığım sakinlik.","Bedenime minnetle bakıyorum.","Dinlenmek de bir güçtür."]},
 {ad:"Düşüncelerimi Tartıyorum",sembol:["pusula","goz","spiral"],motif:["elmas","isin","nokta","hucre","damla"],
  palet:[["mavi",3],["mavi",5],["turkuaz",3],["sari",3],["mor",2],["notr",3]],
  niyet:["Bugün aklını en çok meşgul eden düşünce ne? Onu bir buluta koy ve izle.","Hangi düşüncene bugün biraz şüpheyle bakabilirsin?","Kendine bugün nasıl konuştun?"],
  guc:["Düşüncelerim bulut, ben gökyüzüyüm.","Her düşünceme inanmak zorunda değilim.","Bakış açımı değiştirdiğimde manzara değişir.","Zihnimin pusulası bende."]},
 {ad:"Belirsizlikle Yürümek",sembol:["yildiz","dag","ay"],motif:["yildizlar","zigzag","isin","hilal","nokta"],
  palet:[["mavi",6],["mor",4],["sari",3],["turuncu",3],["turkuaz",3],["sari",1]],
  niyet:["Bilmediğin bir şeyin içinde yürürken sana ne güç veriyor?","Bugün atabileceğin en küçük adım ne?","Geçmişte belirsizliği nasıl aşmıştın?"],
  guc:["Her adımı görmesem de yolda kalabilirim.","Karanlık gecede yıldızlar daha parlak.","Belirsizlik, yeni olasılıkların kapısıdır.","Bir sonraki adımı bilmem yeterli."]},
 {ad:"Bağlarım, Köklerim",sembol:["agac","kus","nar"],motif:["zincir","tugla","yaprak","kemer","tuy"],
  palet:[["toprak",4],["yesil",4],["yesil",2],["sari",3],["turuncu",3],["kirmizi",4]],
  niyet:["Seni besleyen köklerin kimler, neler?","Bugün kime 'iyi ki varsın' demek istersin?","Hangi bağın sana güç veriyor?"],
  guc:["Köklerim derinde, dallarım güneşe uzanıyor.","Sevdiklerimle bağım beni ayakta tutar.","Yalnız değilim; görünmez köklerle bağlıyım.","Yardım istemek de güçlü olmaktır."]},
 {ad:"Kendime Şefkat",sembol:["kalp","lotus","kelebek"],motif:["kalpler","yuvarlak","cicekler","kemer","damla"],
  palet:[["pembe",3],["pembe",5],["kirmizi",3],["mor",3],["sari",2],["turuncu",2]],
  niyet:["Bugün kendine en iyi arkadaşın gibi ne söylerdin?","Kendine hangi konuda biraz daha sabırlı olabilirsin?","Bugün kalbine nasıl iyi baktın?"],
  guc:["Kendime nazik davranmayı seçiyorum.","Mükemmel değil, gerçek olmam yeterli.","Kalbime iyi bakıyorum.","Hatalarım da beni ben yapan yolun parçası."]},
 {ad:"Anlam ve Değerlerim",sembol:["gunes","pusula","yildiz"],motif:["isin","alev","nokta","elmas","cift"],
  palet:[["sari",4],["turuncu",4],["kirmizi",4],["mor",4],["mavi",4],["toprak",3]],
  niyet:["Hayatında sana en çok anlam katan şey ne?","Bugün hangi değerine sadık kaldın?","Seni sabah yataktan kaldıran ne?"],
  guc:["Değerlerim yolumu aydınlatan güneşim.","Yaptığım küçük şeyler de anlam taşır.","Neye önem verdiğimi biliyorum.","Pusulam içimde."]},
 {ad:"Değişimle Esnemek",sembol:["kelebek","dalga","kus"],motif:["dalgaBant","alev","tuy","damla","spiralKanca"],
  palet:[["turkuaz",3],["mavi",4],["mor",3],["pembe",4],["turuncu",3],["yesil",3]],
  niyet:["Şu an hayatında hangi değişime alan açıyorsun?","Bugün nerede biraz esneyebilirsin?","Hangi değişim sana ilk başta zor gelip sonra iyi geldi?"],
  guc:["Eğiliyorum ama kırılmıyorum.","Koza da yolculuğun parçası.","Değişim, büyümenin başka bir adı.","Rüzgâra göre yelkenimi ayarlıyorum."]},
 {ad:"Şükran ve Küçük Sevinçler",sembol:["nar","cicek","gunes"],motif:["cicekler","kalpler","nokta","yuvarlak","yaprak"],
  palet:[["kirmizi",4],["pembe",4],["turuncu",3],["sari",3],["yesil",3],["mor",4]],
  niyet:["Bugün seni gülümseten küçük şey neydi?","Bugün neye teşekkür etmek istersin?","Elindeki hangi güzelliği bugün fark ettin?"],
  guc:["Elimdekileri görmek kalbimi dolduruyor.","Küçük sevinçler hayatımın çiçekleri.","Bugün de teşekkür edecek çok şeyim var.","Bir narın taneleri gibi, sayısız güzellik içimde."]},
 {ad:"Yolun Hasadı",sembol:["basak","gunes","lotus"],motif:["tuy","isin","alev","cift","yaprak"],
  palet:[["sari",4],["turuncu",4],["toprak",3],["kirmizi",4],["yesil",4],["sari",2]],
  niyet:["Bu yıl kendinde en çok neyi büyüttün?","Geçen yılın sana öğrettiği en değerli şey ne?","Yeni yıla yanında ne götürmek istersin?"],
  guc:["Ektiğim her şeyin hasadını topluyorum.","Geldiğim yola gururla bakıyorum.","Bu yıl da büyüdüm, hem de çok.","Yeni sayfa açılıyor; kalem yine bende."]}
];
const M2_TUM_MOTIF=["hucre","yaprak","yuvarlak","kemer","nokta","elmas","cift","alev","damla","dalgaBant","zigzag","isin",
  "kalpler","yildizlar","cicekler","hilal","tuy","zincir","tugla","spiralKanca"];

/* ================= YARDIMCILAR ================= */
function m2Tohum(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function m2Rng(t){let a=t>>>0;return()=>{a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const m2f=n=>(Math.round(n*10)/10).toString();
const m2X=(r,a)=>r*Math.sin(a), m2Y=(r,a)=>-r*Math.cos(a), m2P=(r,a)=>m2f(m2X(r,a))+" "+m2f(m2Y(r,a));
/* Daire 4 Bezier eğrisiyle çizilir (yay komutu yok); böylece ölçekleme/döndürme dönüşümleri güvenle uygulanır */
const m2Daire=(cx,cy,r)=>{const k=r*.5523,F=m2f;
  return `M${F(cx)} ${F(cy-r)}C${F(cx+k)} ${F(cy-r)} ${F(cx+r)} ${F(cy-k)} ${F(cx+r)} ${F(cy)}C${F(cx+r)} ${F(cy+k)} ${F(cx+k)} ${F(cy+r)} ${F(cx)} ${F(cy+r)}`+
    `C${F(cx-k)} ${F(cy+r)} ${F(cx-r)} ${F(cy+k)} ${F(cx-r)} ${F(cy)}C${F(cx-r)} ${F(cy-k)} ${F(cx-k)} ${F(cy-r)} ${F(cx)} ${F(cy-r)}Z`};
const m2Halka=(r1,r2)=>m2Daire(0,0,r2)+m2Daire(0,0,r1);
const m2Poly=pts=>"M"+pts.map(([x,y])=>m2f(x)+" "+m2f(y)).join("L")+"Z";
/* Yalnız M/L/Q/C/Z içeren yola koordinat dönüşümü uygular */
function m2Tr(d,fn){return d.replace(/(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g,(m,a,b)=>{const [x,y]=fn(+a,+b);return m2f(x)+" "+m2f(y)})}
/* -50..50 kutusunda çizilmiş yerel şekli; s boyutunda, (r,a) noktasına, dışa bakacak biçimde yerleştirir */
function m2Yerlestir(d,s,r,a,don=true){const k=s/50,cx=m2X(r,a),cy=m2Y(r,a),c=Math.cos(don?a:0),sn=Math.sin(don?a:0);
  return m2Tr(d,(x,y)=>{x*=k;y*=k;return [cx+x*c-y*sn,cy+x*sn+y*c]})}
const m2Ayna=d=>m2Tr(d,(x,y)=>[-x,y]);
/* yerel çerçevede yukarı (−y) bakan yaprak; taban (bx,by), uzunluk, yarım genişlik, açı (derece) */
function m2Yaprak(bx,by,len,w,deg,tip="sivri"){
  const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a),T=(x,y)=>[bx+x*c-y*s,by+x*s+y*c];
  const p=tip==="sivri"?`M0 0 Q${-w*1.25} ${-len*.5} 0 ${-len} Q${w*1.25} ${-len*.5} 0 0Z`
    :`M0 0 C${-w*1.3} ${-len*.3} ${-w} ${-len} 0 ${-len} C${w} ${-len} ${w*1.3} ${-len*.3} 0 0Z`;
  return m2Tr(p,T);
}
function m2Elips(cx,cy,rx,ry,deg=0,n=18){const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  return m2Poly(Array.from({length:n},(_,i)=>{const t=i/n*2*Math.PI,x=rx*Math.cos(t),y=ry*Math.sin(t);return [cx+x*c-y*s,cy+x*s+y*c]}))}

/* ================= MERKEZ SEMBOLLERİ =================
   Hepsi −50..50 kutusunda (yarıçap ≈ 46) çizilir; sonra ölçeklenir. Dizideki sıra = çizim sırası (sonraki üste). */
const M2_CIZ={
 goz(){const L=[];
  L.push("M-46 0 Q0 -58 46 0 Q0 -40 -46 0Z");            // üst kapak
  L.push("M-46 0 Q0 -40 46 0 Q0 40 -46 0Z");             // göz akı
  L.push(m2Daire(0,0,19));L.push(m2Daire(0,0,12));L.push(m2Daire(0,0,6));L.push(m2Daire(-5,-5,2.6));
  for(let i=-3;i<=3;i++){const a=i*0.32;L.push(m2Yaprak(52*Math.sin(a)*.86,-30-6*Math.cos(a),11,2.6,i*17))}
  L.push("M-30 22 Q0 40 30 22 Q0 32 -30 22Z");return L},
 spiral(){const L=[m2Daire(0,0,46)],n=5;
  for(let k=0;k<n;k++){const a0=k*2*Math.PI/n,dis=[],ic=[];
    for(let i=0;i<=14;i++){const t=i/14,r=8+38*t,a=a0+t*2.4;dis.push([m2X(r,a),m2Y(r,a)]);ic.push([m2X(r,a+0.5*(1-t)+0.06),m2Y(r,a+0.5*(1-t)+0.06)])}
    L.push(m2Poly([...dis,...ic.reverse()]))}
  L.push(m2Daire(0,0,9));L.push(m2Daire(0,0,4));return L},
 yildiz(){const L=[m2Halka(30,40)],u=[[0,-46],[46,0],[0,46],[-46,0]],k=[[10,-10],[10,10],[-10,10],[-10,-10]];
  for(let i=0;i<4;i++){const t=u[i],sag=k[i],sol=k[(i+3)%4];L.push(m2Poly([[0,0],sol,t]));L.push(m2Poly([[0,0],t,sag]))}
  for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;L.push(m2Poly([[0,0],[m2X(28,a-.22),m2Y(28,a-.22)],[m2X(34,a),m2Y(34,a)],[m2X(28,a+.22),m2Y(28,a+.22)]]))}
  L.push(m2Daire(0,0,6));return L},
 ay(){const L=[m2Daire(0,0,46)];
  L.push("M-4 -40 C-30 -38 -42 -14 -40 6 C-38 28 -18 42 6 40 C-14 32 -22 16 -22 0 C-22 -18 -16 -32 -4 -40Z");
  [[18,-20,9],[26,10,6],[6,22,4.5],[30,-34,4]].forEach(([x,y,s])=>L.push(m2Poly(Array.from({length:8},(_,i)=>{const r=i%2?s*.38:s,a=i*Math.PI/4;return [x+m2X(r,a),y+m2Y(r,a)]}))));
  [[-28,-8,3],[-30,14,2.5],[-18,-24,2.5]].forEach(([x,y,r])=>L.push(m2Daire(x,y,r)));return L},
 dalga(){const L=[m2Daire(0,0,46)];L.push(m2Daire(0,-18,14));
  const seviye=[-4,8,20,32,46];
  for(let b=0;b<seviye.length-1;b++){const y1=seviye[b],y2=seviye[b+1],ust=[],alt=[];
    const g1=Math.sqrt(Math.max(0,46*46-y1*y1)),g2=Math.sqrt(Math.max(0,46*46-Math.min(y2,45.5)**2));
    for(let i=0;i<=16;i++){const x=-g1+2*g1*i/16;ust.push([x,y1+3*Math.sin(x/7+b)])}
    for(let i=16;i>=0;i--){const x=-g2+2*g2*i/16;alt.push([x,Math.min(y2,45.5)+(b<3?3*Math.sin(x/7+b+1):0)])}
    L.push(m2Poly([...ust,...alt]))}
  return L},
 lotus(){const L=[m2Daire(0,0,46)];
  [-64,-32,0,32,64].forEach(d=>L.push(m2Yaprak(0,18,40,10,d)));
  [-38,-14,14,38].forEach(d=>L.push(m2Yaprak(0,18,30,9,d)));
  L.push(m2Yaprak(0,18,26,10,0,"yuvarlak"));
  L.push("M-40 20 Q-20 14 0 20 Q20 26 40 20 L38 30 Q20 34 0 30 Q-20 26 -38 30Z");
  L.push("M-30 32 Q-15 28 0 32 Q15 36 30 32 L26 40 Q12 42 0 40 Q-12 38 -26 40Z");return L},
 petek(){const L=[],s=13,h=(cx,cy,r)=>m2Poly(Array.from({length:6},(_,i)=>[cx+r*Math.cos(i*Math.PI/3),cy+r*Math.sin(i*Math.PI/3)]));
  L.push(h(0,0,48));
  const c=[[0,0]];for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;c.push([Math.cos(a)*s*Math.sqrt(3),Math.sin(a)*s*Math.sqrt(3)])}
  c.forEach(([x,y],i)=>{L.push(h(x,y,s-1.2));if(i===0)L.push(h(x,y,s*.5))});return L},
 pusula(){const L=[m2Halka(26,36)];
  for(let i=0;i<8;i++){const a=i*Math.PI/4,uzun=i%2===0,r=uzun?46:30,w=uzun?.2:.3,ri=uzun?9:8;
    const uc=[m2X(r,a),m2Y(r,a)],sol=[m2X(ri,a-w*1.6),m2Y(ri,a-w*1.6)],sag=[m2X(ri,a+w*1.6),m2Y(ri,a+w*1.6)];
    L.push(m2Poly([[0,0],sol,uc]));L.push(m2Poly([[0,0],uc,sag]))}
  L.push(m2Daire(0,0,7));L.push(m2Daire(0,0,3));return L},
 dag(){const L=[m2Daire(0,0,46)];L.push(m2Daire(10,-20,12));
  L.push("M-24 -10 C-20 -16 -12 -16 -8 -12 C-4 -18 6 -16 6 -10 C10 -10 12 -4 8 -2 L-24 -2 C-30 -2 -30 -10 -24 -10Z");
  L.push(m2Poly([[-46,28],[-20,-4],[6,28]]));L.push(m2Poly([[-10,28],[16,-12],[44,28]]));
  L.push(m2Poly([[16,-12],[23,-3],[19,-1],[16,-4],[12,0],[9,-3]]));
  L.push(m2Poly([[-20,-4],[-15,2],[-18,3],[-21,1],[-24,4],[-26,2]]));
  L.push("M-44 28 L44 28 C40 38 30 44 0 46 C-30 44 -40 38 -44 28Z");return L},
 agac(){const L=[m2Daire(0,0,46)];
  L.push("M-5 34 C-5 20 -4 8 -3 -4 L3 -4 C4 8 5 20 5 34Z");
  L.push("M-3 2 C-10 -2 -16 -6 -20 -12 L-16 -14 C-12 -8 -7 -5 -2 -2Z");L.push(m2Ayna("M-3 2 C-10 -2 -16 -6 -20 -12 L-16 -14 C-12 -8 -7 -5 -2 -2Z"));
  [[-24,-6,12],[24,-6,12],[-14,-22,14],[14,-22,14],[0,-30,14],[-26,-24,9],[26,-24,9],[0,-12,10]].forEach(([x,y,r])=>L.push(m2Daire(x,y,r)));
  [[-10,-26],[12,-30],[-22,-10],[20,-12],[0,-38],[4,-16]].forEach(([x,y])=>L.push(m2Daire(x,y,3)));
  const kok="M-4 32 C-12 36 -20 38 -32 40 C-20 34 -12 30 -5 27Z",kok2="M-3 33 C-8 38 -12 42 -16 46 C-12 38 -9 34 -4 30Z";
  L.push(kok);L.push(m2Ayna(kok));L.push(kok2);L.push(m2Ayna(kok2));return L},
 kalp(){const L=[m2Daire(0,0,46)],k="M0 40 C-30 18 -46 0 -46 -16 C-46 -32 -30 -42 -16 -40 C-8 -39 -2 -33 0 -26 C2 -33 8 -39 16 -40 C30 -42 46 -32 46 -16 C46 0 30 18 0 40Z";
  L.push(m2Tr(k,(x,y)=>[x*.94,y*.94+2]));L.push(m2Tr(k,(x,y)=>[x*.66,y*.66+2]));L.push(m2Tr(k,(x,y)=>[x*.36,y*.36+2]));
  [[-34,-36],[34,-36],[0,-44]].forEach(([x,y])=>L.push(m2Tr(k,(a,b)=>[x+a*.1,y+b*.1])));return L},
 cicek(){const L=[m2Daire(0,0,46)];
  for(let i=0;i<6;i++)L.push(m2Yaprak(0,0,44,15,i*60+30,"yuvarlak"));
  for(let i=0;i<6;i++)L.push(m2Yaprak(0,0,40,14,i*60,"yuvarlak"));
  for(let i=0;i<6;i++)L.push(m2Yaprak(0,0,24,8,i*60+30,"sivri"));
  L.push(m2Daire(0,0,11));for(let i=0;i<6;i++){const a=i*Math.PI/3;L.push(m2Daire(m2X(6,a),m2Y(6,a),2.2))}return L},
 kus(){const L=[m2Daire(0,0,46)];
  L.push("M-6 -2 C-12 -22 -4 -38 14 -44 C14 -30 16 -16 10 -2Z");
  L.push("M-32 10 C-18 -4 -2 -6 12 -2 C18 -12 28 -16 40 -14 C34 -8 30 -2 26 6 C20 18 4 22 -12 20 C-20 26 -30 30 -42 30 C-36 24 -34 16 -32 10Z");
  L.push("M2 -2 C6 -20 20 -32 36 -34 C30 -22 24 -10 16 0Z");
  L.push(m2Daire(31,-10,2.2));L.push(m2Poly([[40,-14],[46,-12],[40,-10]]));
  L.push(m2Yaprak(44,-6,10,3,140));L.push(m2Yaprak(44,-6,10,3,200));L.push(m2Yaprak(42,-8,9,3,100));return L},
 nar(){const L=[m2Daire(0,0,46)];
  L.push(m2Yaprak(-6,-26,20,6,-55));L.push(m2Yaprak(6,-26,20,6,55));
  L.push(m2Daire(0,8,32));
  L.push(m2Poly([[-10,-22],[-13,-34],[-5,-28],[0,-38],[5,-28],[13,-34],[10,-22]]));
  L.push(m2Elips(2,10,20,17));
  [[-10,2],[0,0],[10,2],[-14,12],[-4,10],[6,10],[16,12],[-9,20],[1,20],[11,20]].forEach(([x,y])=>L.push(m2Elips(x+2,y,3.6,4.4)));return L},
 kelebek(){const L=[m2Daire(0,0,46)];
  const ust="M2 -2 C14 -34 42 -44 44 -20 C46 -6 30 4 2 4Z",alt="M2 4 C26 6 40 18 32 34 C24 44 8 30 2 10Z";
  [ust,alt].forEach(w=>{L.push(w);L.push(m2Ayna(w))});
  [[24,-18,7],[34,-26,3.5],[20,18,5]].forEach(([x,y,r])=>{L.push(m2Daire(x,y,r));L.push(m2Daire(-x,y,r))});
  L.push(m2Elips(0,4,3.6,22));L.push(m2Daire(0,-21,4));L.push(m2Daire(-9,-32,2));L.push(m2Daire(9,-32,2));return L},
 gunes(){const L=[m2Daire(0,0,46)];
  for(let i=0;i<12;i++){const a=i*Math.PI/6;L.push(m2Poly([[m2X(24,a-.18),m2Y(24,a-.18)],[m2X(46,a),m2Y(46,a)],[m2X(24,a+.18),m2Y(24,a+.18)]]))}
  for(let i=0;i<12;i++){const a=(i+.5)*Math.PI/6;L.push(m2Yaprak(m2X(23,a),m2Y(23,a),13,4,a*180/Math.PI,"yuvarlak"))}
  L.push(m2Daire(0,0,24));L.push(m2Daire(0,0,17));L.push(m2Daire(0,0,9));return L},
 basak(){const L=[m2Daire(0,0,46)];
  [-24,0,24].forEach(d=>{const a=d*Math.PI/180,c=Math.cos(a),s=Math.sin(a),T=(x,y)=>[x*c-(y-36)*s,(x*s+(y-36)*c)+36];
    L.push(m2Tr("M-1.2 36 L-1.2 -30 L1.2 -30 L1.2 36Z",T));
    for(let i=0;i<6;i++){const y=-30+i*9;L.push(m2Tr(m2Elips(-4.5,y,3.4,6.5,-30),T));L.push(m2Tr(m2Elips(4.5,y,3.4,6.5,30),T))}
    L.push(m2Tr(m2Elips(0,-37,3,6.5),T))});
  L.push("M-14 24 C-6 20 6 20 14 24 L12 31 C4 28 -4 28 -12 31Z");return L}
};

/* ================= HALKA MOTİFLERİ ================= */
function m2Halkalar(S,tur,r1,r2,n,kay,grup,arkaplan=true){
  const h=r2-r1,adim=2*Math.PI/n,rm=(r1+r2)/2,g=()=>grup.n++;
  const sivri=(a,w,ra=r1,rb=r2)=>{const m=ra+(rb-ra)*.55;return `M${m2P(ra,a-w)}Q${m2P(m,a-w*1.25)} ${m2P(rb,a)}Q${m2P(m,a+w*1.25)} ${m2P(ra,a+w)}A${m2f(ra)} ${m2f(ra)} 0 0 0 ${m2P(ra,a-w)}Z`};
  const yuv=(a,w,ra=r1,rb=r2)=>{const m=ra+(rb-ra)*.75;return `M${m2P(ra,a-w)}C${m2P(m,a-w*1.3)} ${m2P(rb,a-w*.6)} ${m2P(rb,a)}C${m2P(rb,a+w*.6)} ${m2P(m,a+w*1.3)} ${m2P(ra,a+w)}A${m2f(ra)} ${m2f(ra)} 0 0 0 ${m2P(ra,a-w)}Z`};
  const hucre=(ra,rb,a0,a1)=>`M${m2P(ra,a0)}L${m2P(rb,a0)}A${m2f(rb)} ${m2f(rb)} 0 0 1 ${m2P(rb,a1)}L${m2P(ra,a1)}A${m2f(ra)} ${m2f(ra)} 0 0 0 ${m2P(ra,a0)}Z`;
  const ekle=(d,gr)=>S.push({d,g:gr});
  const kendiZemini=["hucre","tugla","dalgaBant","zigzag"].includes(tur);
  if(arkaplan&&!kendiZemini)ekle(m2Halka(r1,r2),g());
  const A=j=>j*adim+kay;
  if(tur==="hucre"){const g1=g(),g2=g();for(let j=0;j<n;j++)ekle(hucre(r1,r2,A(j),A(j+1)),j%2?g2:g1);return}
  if(tur==="tugla"){const g1=g(),g2=g();for(let j=0;j<n;j++){ekle(hucre(r1,rm,A(j),A(j+1)),g1);ekle(hucre(rm,r2,A(j+.5),A(j+1.5)),g2)}return}
  if(tur==="zigzag"){ekle(m2Halka(r1,r2),g());const g1=g(),g2=g();
    for(let j=0;j<n;j++){ekle(m2Poly([[m2X(r1,A(j)),m2Y(r1,A(j))],[m2X(r2,A(j+.5)),m2Y(r2,A(j+.5))],[m2X(r1,A(j+1)),m2Y(r1,A(j+1))]]),g1);
      ekle(m2Poly([[m2X(r1+h*.12,A(j+.5)),m2Y(r1+h*.12,A(j+.5))],[m2X(r1+h*.45,A(j+.3)),m2Y(r1+h*.45,A(j+.3))],[m2X(r1+h*.8,A(j+.5)),m2Y(r1+h*.8,A(j+.5))],[m2X(r1+h*.45,A(j+.7)),m2Y(r1+h*.45,A(j+.7))]]),g2)}return}
  if(tur==="dalgaBant"){const g1=g(),g2=g(),dalga=a=>rm+h*.22*Math.sin(n*(a-kay)+Math.PI/2),N=10;
    for(let j=0;j<n;j++){const ic=[],dis=[],ust=[];
      for(let i=0;i<=N;i++){const a=A(j)+adim*i/N;ic.push([m2X(r1,a),m2Y(r1,a)]);dis.push([m2X(dalga(a),a),m2Y(dalga(a),a)]);ust.push([m2X(r2,a),m2Y(r2,a)])}
      ekle(m2Poly([...ic,...dis.slice().reverse()]),g1);ekle(m2Poly([...dis,...ust.reverse()]),g2)}return}
  const g1=g(),g2=g();
  for(let j=0;j<n;j++){const a=A(j);
    switch(tur){
      case "yaprak":ekle(sivri(a,adim*.48),g1);if(h>22)ekle(sivri(a,adim*.22,r1,r1+h*.6),g2);break;
      case "yuvarlak":ekle(yuv(a,adim*.42),g1);if(h>22)ekle(m2Daire(m2X(r1+h*.4,a),m2Y(r1+h*.4,a),Math.min(h*.14,rm*Math.sin(adim/2)*.3)),g2);break;
      case "kemer":ekle(yuv(a,adim*.5),g1);if(h>20)ekle(yuv(a,adim*.3,r1,r1+h*.6),g2);break;
      case "nokta":{const rad=Math.min(h*.34,rm*Math.sin(adim/2)*.72);ekle(m2Daire(m2X(rm,a),m2Y(rm,a),rad),g1);
        if(rad>7)ekle(m2Daire(m2X(rm,a),m2Y(rm,a),rad*.45),g2);break}
      case "elmas":{const m=rm,w=adim*.42;ekle(m2Poly([[m2X(r1,a),m2Y(r1,a)],[m2X(m,a-w),m2Y(m,a-w)],[m2X(r2,a),m2Y(r2,a)],[m2X(m,a+w),m2Y(m,a+w)]]),g1);
        ekle(m2Poly([[m2X(r1+h*.25,a),m2Y(r1+h*.25,a)],[m2X(m,a-w*.45),m2Y(m,a-w*.45)],[m2X(r2-h*.25,a),m2Y(r2-h*.25,a)],[m2X(m,a+w*.45),m2Y(m,a+w*.45)]]),g2);break}
      case "cift":ekle(sivri(a,adim*.42),g1);ekle(sivri(a+adim/2,adim*.26,r1,r1+h*.62),g2);break;
      case "alev":{const w=adim*.45;ekle(`M${m2P(r1,a-w)}C${m2P(r1+h*.5,a-w*1.3)} ${m2P(r1+h*.75,a+w*.7)} ${m2P(r2,a+w*.25)}C${m2P(r1+h*.6,a+w*1.1)} ${m2P(r1+h*.3,a+w*.9)} ${m2P(r1,a+w)}A${m2f(r1)} ${m2f(r1)} 0 0 0 ${m2P(r1,a-w)}Z`,g1);
        ekle(m2Daire(m2X(r1+h*.3,a),m2Y(r1+h*.3,a),Math.min(h*.1,rm*adim*.1)),g2);break}
      case "damla":{const w=adim*.4;ekle(`M${m2P(r2,a)}C${m2P(r1+h*.55,a+w*1.15)} ${m2P(r1+h*.02,a+w)} ${m2P(r1+h*.02,a)}C${m2P(r1+h*.02,a-w)} ${m2P(r1+h*.55,a-w*1.15)} ${m2P(r2,a)}Z`,g1);
        ekle(m2Daire(m2X(r1+h*.3,a),m2Y(r1+h*.3,a),Math.min(h*.14,rm*adim*.13)),g2);break}
      case "isin":{const w=adim*.22;ekle(m2Poly([[m2X(r1,a-w),m2Y(r1,a-w)],[m2X(r2,a),m2Y(r2,a)],[m2X(r1,a+w),m2Y(r1,a+w)]]),g1);
        const b=a+adim/2;ekle(m2Poly([[m2X(r1,b-w*.8),m2Y(r1,b-w*.8)],[m2X(r1+h*.55,b),m2Y(r1+h*.55,b)],[m2X(r1,b+w*.8),m2Y(r1,b+w*.8)]]),g2);break}
      case "kalpler":{const s=Math.min(h*.5,rm*Math.sin(adim/2)*.95);
        ekle(m2Yerlestir("M0 40 C-30 18 -46 0 -46 -16 C-46 -32 -30 -42 -16 -40 C-8 -39 -2 -33 0 -26 C2 -33 8 -39 16 -40 C30 -42 46 -32 46 -16 C46 0 30 18 0 40Z",s,rm,a),g1);
        ekle(m2Daire(m2X(rm,a+adim/2),m2Y(rm,a+adim/2),Math.min(h*.12,s*.25)),g2);break}
      case "yildizlar":{const s=Math.min(h*.48,rm*Math.sin(adim/2)*.95),pts=Array.from({length:10},(_,i)=>{const r=i%2?19:46,b=i*Math.PI/5;return [m2X(r,b),m2Y(r,b)]});
        ekle(m2Yerlestir(m2Poly(pts),s,rm,a),g1);ekle(m2Daire(m2X(rm,a+adim/2),m2Y(rm,a+adim/2),Math.min(h*.1,s*.2)),g2);break}
      case "cicekler":{const s=Math.min(h*.45,rm*Math.sin(adim/2)*.9);
        for(let k=0;k<5;k++){const b=k*2*Math.PI/5;ekle(m2Yerlestir(m2Daire(m2X(24,b),m2Y(24,b),20),s,rm,a),g1)}
        ekle(m2Daire(m2X(rm,a),m2Y(rm,a),s*.32),g2);break}
      case "hilal":{const s=Math.min(h*.48,rm*Math.sin(adim/2)*.95);
        ekle(m2Yerlestir("M-4 -40 C-30 -38 -42 -14 -40 6 C-38 28 -18 42 6 40 C-14 32 -22 16 -22 0 C-22 -18 -16 -32 -4 -40Z",s,rm,a),g1);
        ekle(m2Daire(m2X(rm,a+adim/2),m2Y(rm,a+adim/2),Math.min(h*.1,s*.22)),g2);break}
      case "tuy":{const w=adim*.42,m=r1+h*.55;
        ekle(`M${m2P(r1,a)}Q${m2P(m,a-w*1.3)} ${m2P(r2,a)}L${m2P(r1,a)}Z`,g1);ekle(`M${m2P(r1,a)}L${m2P(r2,a)}Q${m2P(m,a+w*1.3)} ${m2P(r1,a)}Z`,g2);break}
      case "zincir":{const c=Math.min(h*.46,rm*Math.sin(adim/2)*1.25);ekle(m2Daire(m2X(rm,a),m2Y(rm,a),c),j%2?g2:g1);break}
      case "spiralKanca":{const s=Math.min(h*.5,rm*Math.sin(adim/2)*1.1);
        ekle(m2Yerlestir("M0 40 C-20 40 -30 20 -30 0 C-30 -24 -12 -40 8 -40 C28 -40 40 -24 38 -6 C36 10 22 16 10 12 C0 8 -2 -4 6 -10 C12 -14 20 -10 18 -2 C26 -10 22 -26 8 -28 C-8 -30 -18 -16 -18 0 C-18 18 -8 30 6 34Z",s,rm,a),g1);
        ekle(m2Daire(m2X(rm,a+adim/2),m2Y(rm,a+adim/2),Math.min(h*.12,s*.22)),g2);break}
    }}
}

/* ================= MANDALA ÜRETİCİ ================= */
const m2Onbellek=new Map();
function mandala2Bilgi(tarih){
  const [y,takvimAy,gun]=tarih.split("-").map(Number),H=haftaBul(tarih),ay=H.ay+1,T=M2_TEMA[H.ay];   // tema: haftanın ayı
  const sembol=T.sembol[gun%3];   // ardışık iki gün asla aynı sembol olmaz
  return {tema:T,ay,takvimAy,gun,sembol,sembolAd:M2_SEMBOL[sembol][0],anlam:M2_SEMBOL[sembol][1],
    hafta:H.hafta,gunNo:H.gunNo,gunAd:H.gunAd,niyet:H.soru,guc:H.guc,palet:T.palet.map(([a,t])=>R2(a,t))};
}
function mandala2Sekil(tarih){
  if(m2Onbellek.has(tarih))return m2Onbellek.get(tarih);
  // Çok kalabalık (telefonda yorucu) desen çıkarsa aynı gün için başka bir tohumla yeniden dene
  let s;for(let i=0;i<8;i++){s=m2Uret(tarih,i?"-"+i:"");if(s.S.length<=240)break}
  m2Onbellek.set(tarih,s);return s;
}
function m2Uret(tarih,tuz){
  const B=mandala2Bilgi(tarih),R=m2Rng(m2Tohum("m2s-"+tarih+tuz)),sec=a=>a[Math.floor(R()*a.length)];
  const S=[],grup={n:0};
  const cerceve=sec(["daire","daire","kare","yildiz","cicek"]);
  const k=sec([5,6,6,7,8,8,9,10,12]);                   // ana simetri
  const rE=sec([64,70,76,82]);                           // merkez sembol yarıçapı (anlamın taşıyıcısı; belirgin olsun)
  // merkez: zemin + sembol
  const u=rE/50,gE=grup.n++;
  M2_CIZ[B.sembol]().forEach((d,i)=>S.push({d:m2Tr(d,(x,y)=>[x*u,y*u]),g:gE+1+i}));
  grup.n=gE+1+60;
  // halkalar
  const son={daire:196,kare:170,yildiz:158,cicek:166}[cerceve];
  let r=rE+sec([2,4,6]);const kullanilan=new Set();
  const sinir=[];while(r<son-14){let h=sec([18,22,26,30,34]);if(son-(r+h)<16)h=son-r;sinir.push([r,r+h]);r+=h}
  sinir.forEach(([r1,r2],i)=>{
    const sec2=(R()<.62?B.tema.motif:M2_TUM_MOTIF).filter(t=>!kullanilan.has(t));
    const tur=sec(sec2.length?sec2:M2_TUM_MOTIF.filter(t=>!kullanilan.has(t)));
    kullanilan.add(tur);
    const ns=[1,2,3,4,5,6].map(m=>k*m).filter(n=>2*Math.PI*r1/n>=21&&2*Math.PI*r1/n<=66);   // telefonda parmakla rahat boyanacak boyut
    const n=ns.length?sec(ns.slice(0,2)):k*2,kay=R()<.5?Math.PI/n:0;
    m2Halkalar(S,tur,r1,r2,n,kay,grup);
  });
  // çerçeve
  if(cerceve==="kare"){const Rr=son,W=198,g1=grup.n++,g2=grup.n++,g3=grup.n++;
    // köşe alanları: kare − daire
    [[0,-W,W,-W,W,0],[W,0,W,W,0,W],[0,W,-W,W,-W,0],[-W,0,-W,-W,0,-W]].forEach(([x1,y1,x2,y2,x3,y3],i)=>{
      const p1=[x1*Rr/W,y1*Rr/W],p3=[x3*Rr/W,y3*Rr/W];
      S.push({d:`M${m2f(p1[0])} ${m2f(p1[1])}L${m2f(x1)} ${m2f(y1)}L${m2f(x2)} ${m2f(y2)}L${m2f(x3)} ${m2f(y3)}L${m2f(p3[0])} ${m2f(p3[1])}A${m2f(Rr)} ${m2f(Rr)} 0 0 0 ${m2f(p1[0])} ${m2f(p1[1])}Z`,g:g1})});
    for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;
      S.push({d:`M${m2P(Rr,a-.2)}Q${m2P(Rr+30,a-.22)} ${m2P(Rr+58,a)}Q${m2P(Rr+30,a+.22)} ${m2P(Rr,a+.2)}Z`,g:g2});
      S.push({d:m2Daire(m2X(Rr+70,a),m2Y(Rr+70,a),8),g:g3});
      S.push({d:`M${m2P(Rr,a-.09)}Q${m2P(Rr+16,a-.1)} ${m2P(Rr+32,a)}Q${m2P(Rr+16,a+.1)} ${m2P(Rr,a+.09)}Z`,g:g3})}
  }else if(cerceve==="yildiz"){const n=k*sec([2,3,4]);m2Halkalar(S,"isin",son,198,n,R()<.5?Math.PI/n:0,grup,false)}
  else if(cerceve==="cicek"){const n=k*sec([2,3]);m2Halkalar(S,"kemer",son,196,n,0,grup,false)}
  return {S,B,cerceve,k};
}
function mandala2SVG(tarih,renkler,dis){
  const {S}=mandala2Sekil(tarih),rk=renkler||{};
  return `<svg ${dis?'xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" ':""}viewBox="-200 -200 400 400" role="img" aria-label="Mandala">`+
    `<g stroke="#2E2433" stroke-width="1.2" stroke-linejoin="round" fill-rule="evenodd">`+
    S.map((s,i)=>`<path data-b="${i}" d="${s.d}" fill="${/^#[0-9a-f]{6}$/i.test(rk[i]||"")?rk[i]:"#FFFFFF"}"/>`).join("")+`</g></svg>`;
}

/* ================= GÜÇ KARTI ================= */
function m2RenkOkuma(renkler){
  const say={};Object.values(renkler||{}).forEach(c=>{const a=M2_RENK_AILE[String(c).toUpperCase()]||"diger";if(a!=="notr"||c.toUpperCase()!=="#FFFFFF")say[a]=(say[a]||0)+1});
  const sira=Object.entries(say).filter(([a])=>a!=="diger").sort((x,y)=>y[1]-x[1]).slice(0,3).map(([a])=>M2_AILE.find(x=>x[0]===a));
  return sira;
}
function mandala2Kart(tarih,renkler,o={}){
  const B=mandala2Bilgi(tarih),oku=m2RenkOkuma(renkler);
  const AYLAR=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
  const ana=oku[0]?oku[0][4][3]:"#9B5DE5";
  return `<div class="gkart" style="--ana:${ana}">
    <div class="gk-ust">${B.tema.ad} · ${B.hafta.ad} haftası</div>
    <div class="gk-mandala">${mandala2SVG(tarih,renkler)}</div>
    <div class="gk-sembol">${B.sembolAd}</div>
    <div class="gk-guc">“${B.guc}”</div>
    <div class="gk-anlam">${B.anlam}</div>
    ${oku.length?`<div class="gk-renk"><div class="gk-noktalar">${oku.map(a=>`<span style="background:${a[4][2]}"></span>`).join("")}</div>
      <div>${oku.map(a=>`<b>${a[1]}</b> ${a[2]}`).join(" · ")}</div>
      <p>${oku.slice(0,2).map(a=>a[3]).join(" ")}</p></div>`:""}
    ${o.gucum?`<div class="gk-gucum">Bugünkü gücüm: <b>${o.gucum}</b></div>`:""}
    <div class="gk-alt">${o.ad||""} · ${B.gun} ${AYLAR[B.takvimAy-1]}${o.duygu?" · "+o.duygu:""} · Kanka VIP</div>
  </div>`;
}

/* ================= PROTOTİP: otomatik boyama (yalnız gösterim için) ================= */
function mandala2OtoBoya(tarih,tohum=""){
  const {S,B}=mandala2Sekil(tarih),R=m2Rng(m2Tohum("boya-"+tarih+tohum));
  const tonlar=[...B.palet];B.tema.palet.forEach(([a,t])=>{tonlar.push(R2(a,Math.min(6,t+2)));tonlar.push(R2(a,Math.max(1,t-1)))});
  const grupRenk={},r={};let onceki="";
  S.forEach((s,i)=>{if(!(s.g in grupRenk)){let c;do{c=tonlar[Math.floor(R()*tonlar.length)]}while(c===onceki&&tonlar.length>1);grupRenk[s.g]=c;onceki=c}
    r[i]=grupRenk[s.g]});
  return r;
}

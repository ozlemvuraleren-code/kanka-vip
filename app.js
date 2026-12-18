"use strict";
/* ============ VERİ ============ */
const AYLAR=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];

const YOLCULUK=[
 {tema:"Kendimle Tanışıyorum",renk:"#E9806A",giris:"Yeni yıla kendine merakla bakarak başla. Bu ay amaç değişmek değil; fark etmek.",
  alistirma:"Her akşam 3 dakika: Bugün en çok ne hissettim? Bedenimin neresinde hissettim?",
  sorular:["Şu an hayatımda beni en çok besleyen üç şey ne?","İnsanlar beni nasıl tanır, ben kendimi nasıl tanırım? Arada fark var mı?","Zorlandığımda ilk tepkim ne oluyor: kaçmak, savaşmak, donmak, yoksa yardım istemek?","Bu yılın sonunda kendime hangi cümleyi söyleyebilmek isterim?"],
  sozler:["Kendini tanımak, bir yolculuğa en iyi haritayla çıkmaktır.","Bugün kendine bir yabancıya göstereceğin nezaketle bak.","Her yeni gün, kendinle yeniden tanışma fırsatı.","Ne hissettiğini bilmek, ne yapacağını bilmenin yarısıdır.","Durup nefes almak da bir adımdır.","Kendi hikâyenin hem yazarı hem okurusun."]},
 {tema:"Duygularımla Dostum",renk:"#A98FC4",giris:"Duygular misafir gibidir: gelir, oturur, gider. Bu ay onları kapıda karşılamayı deneyeceğiz.",
  alistirma:"Zor bir duygu geldiğinde ona isim ver: 'Şu an kaygı var.' Sonra 4 saniye nefes al, 6 saniye ver.",
  sorular:["En çok hangi duyguyu bastırmaya çalışıyorum? Neden?","Öfkem bana hangi ihtiyacımı haber veriyor?","Son ağladığımda ya da çok güldüğümde ne olmuştu?","Bir duygumu yargılamadan sadece izlesem ne değişir?"],
  sozler:["Hissettiğin her şey geçicidir; sen kalıcısın.","Duygular düşman değil, haber getiren postacılardır.","Bugün kalbine 'seni duyuyorum' de.","Yumuşak olmak zayıf olmak değildir.","Fırtınayı durduramazsın ama yelkenini ayarlayabilirsin.","Gözyaşı da güneş gibi toprağı besler."]},
 {tema:"Sınırlarım, Alanım",renk:"#7FAF95",giris:"Sınır koymak duvar örmek değil, bahçene çit yapmaktır. Bu ay kendi bahçeni koruyacaksın.",
  alistirma:"Bu hafta istemediğin küçük bir şeye kibarca 'hayır' de ve sonra nasıl hissettiğini yaz.",
  sorular:["En çok kime ve neye 'hayır' demekte zorlanıyorum?","Bir sınırım çiğnendiğinde bedenim bana nasıl haber veriyor?","'Evet' dediğimde aslında neye 'hayır' demiş oluyorum?","Kendime ayırdığım zamanı nasıl koruyabilirim?"],
  sozler:["'Hayır' da tam bir cümledir.","Kendini korumak, başkalarını sevmene engel değil.","Herkese yetişmeye çalışırken kendini geride bırakma.","Bahçene çit koymak, çiçeklerini korumaktır.","Senin de dinlenmeye hakkın var.","Sevgiyle konulan sınır, ilişkiyi güçlendirir."]},
 {tema:"Bedenim, Evim",renk:"#F2C877",giris:"Zihin ile beden aynı evin odalarıdır. Bahar geldi; bedenini dinleme ayı.",
  alistirma:"Her gün 10 dakika yürü ve yürürken 5 şey gör, 4 şey duy, 3 şeye dokun.",
  sorular:["Bedenim bana son zamanlarda ne anlatmaya çalışıyor?","Hangi hareket beni gerçekten iyi hissettiriyor?","Uykum, yemeğim ve suyum için kendime nasıl özen gösteriyorum?","Bedenime teşekkür etsem, en çok neyi için ederdim?"],
  sozler:["Bedenin, bütün hayatını taşıyan sadık dostun.","Bugün bir bardak su, kendine küçük bir sevgi mektubu.","Yürüdüğün her adım zihnini de hafifletir.","Dinlenmek, tembellik değil bakımdır.","Nefesin her zaman yanında taşıdığın sakinlik.","Bahar dışarıda olduğu kadar içinde de açar."]},
 {tema:"Düşüncelerimi Tartıyorum",renk:"#4A86A8",giris:"Her düşünce bir gerçek değildir. Bu ay zihnin söylediklerini nazikçe sorgulayacağız.",
  alistirma:"Seni üzen bir düşünceyi yaz. Yanına sor: Bunun kanıtı ne? Bir arkadaşım bunu düşünse ona ne derdim?",
  sorular:["Kendime en sık söylediğim olumsuz cümle ne?","Bu cümle kimin sesine benziyor?","En kötü senaryo yerine en olası senaryo ne olurdu?","Bir olaya üç farklı açıdan bakabilsem ne görürdüm?"],
  sozler:["Düşüncelerin bulut, sen gökyüzüsün.","Her 'ya olursa' için bir 'ya olmazsa' da var.","Zihnin sana hikâye anlatır; hangisine inanacağını sen seçersin.","Esnek dal kırılmaz.","Bugün kendine bir arkadaşın gibi konuş.","Bakış açısını değiştirmek, manzarayı değiştirir."]},
 {tema:"Belirsizlikle Yürümek",renk:"#E9806A",giris:"Hayat her zaman net değil. Bu ay, bilmediğimiz şeylerle birlikte yürümeyi öğreneceğiz.",
  alistirma:"Kontrol edebildiklerim / edemediklerim diye iki liste yap. Bu hafta sadece ilk listeye odaklan.",
  sorular:["Belirsizlik karşısında en çok neyden korkuyorum?","Geçmişte belirsiz bir dönemi nasıl atlattım? Bana ne yardım etti?","Bugün kontrolümde olan tek küçük şey ne?","Her şeyi bilmesem de güvende hissettiğim anlar hangileri?"],
  sozler:["Yolun tamamını görmen gerekmez, bir sonraki adım yeter.","Bilmemek de yaşamın bir parçası.","Bugün yalnızca bugünü yaşa.","Dalgalar gelir gider, sen kıyıda durmayı öğrenirsin.","Kontrol edemediğini bırak, avucunda kalanı sev.","Belirsizlik, sürprizlerin de kapısıdır."]},
 {tema:"Bağlarım, Köklerim",renk:"#7FAF95",giris:"Güçlü olmak yalnız olmak demek değil. Bu ay seni tutan bağlara bakacağız.",
  alistirma:"Bu hafta sana iyi gelen birine 'iyi ki varsın' mesajı gönder.",
  sorular:["Zor zamanımda ilk kimi arıyorum? Neden?","Hangi ilişkilerim beni büyütüyor, hangileri yoruyor?","Yardım istemek bana neden zor ya da kolay geliyor?","Arkadaşlarım için nasıl bir dostum?"],
  sozler:["İyi dostlar, karanlıkta yanan küçük lambalardır.","Yardım istemek cesarettir.","Paylaşılan yük hafifler, paylaşılan sevinç çoğalır.","Kökü sağlam ağacı rüzgâr yıkamaz.","Bugün birine iyi ki varsın de.","Birlikte gülmek, en güzel ilaç."]},
 {tema:"Kendime Şefkat",renk:"#A98FC4",giris:"Kendine en iyi arkadaşına davrandığın gibi davranmak... Bu ayın tek ödevi bu.",
  alistirma:"Zorlandığında elini kalbine koy ve kendine şunu söyle: 'Bu zor bir an. Herkes zorlanır. Kendime nazik olabilirim.'",
  sorular:["Hata yaptığımda kendime nasıl konuşuyorum?","Kendimi en son ne zaman gerçekten affettim?","Bugün kendime hangi küçük iyiliği yapabilirim?","Mükemmel olmak zorunda olmasaydım neyi farklı yapardım?"],
  sozler:["Kendine nazik ol; sen de sevilmeye layıksın.","Mükemmel değil, gerçek ol.","Hatalar, öğrenmenin ayak izleridir.","Kendine bugün biraz daha sabırlı davran.","Yeterince iyisin, şu an olduğun hâlinle.","Kalbine iyi bakmak, en önemli işin."]},
 {tema:"Anlam ve Değerlerim",renk:"#F2C877",giris:"Yeni bir başlangıç mevsimi. Bu ay pusulamıza, yani değerlerimize bakıyoruz.",
  alistirma:"Senin için en önemli 5 değeri seç (adalet, özgürlük, sevgi, merak, huzur...). Bu hafta her gün birine uygun küçük bir şey yap.",
  sorular:["Hayatımda olmazsa olmaz üç değerim ne?","Günlük hayatım bu değerlerle ne kadar uyumlu?","Bana anlam veren anlar hangileri?","Geriye bakınca neyle hatırlanmak isterim?"],
  sozler:["Pusulan değerlerindir; yolun sisli olsa da yön verir.","Anlam, büyük işlerden çok küçük anlarda saklı.","Bugün senin için önemli olanı yap.","Neden'ini bilen, nasıl'ı bulur.","Hayatın, en sevdiğin kitap kadar özel.","İçindeki sesi dinle; o seni tanır."]},
 {tema:"Değişimle Esnemek",renk:"#4A86A8",giris:"Ağaçlar yapraklarını bırakır ve yine de ayakta kalır. Bu ay değişimle dans etmeyi deneyeceğiz.",
  alistirma:"Bu hafta rutininde bir şeyi değiştir: farklı bir yoldan yürü, yeni bir yemek dene, bir kitabın son sayfasından başla.",
  sorular:["Hayatımda şu an hangi değişimle uğraşıyorum?","Bırakmam gereken ama tutunduğum bir şey var mı?","Geçmişte zorlandığım bir değişim bana ne kazandırdı?","Esnek olmak benim için ne anlama geliyor?"],
  sozler:["Yaprak düşer, ağaç kalır.","Değişim, büyümenin başka bir adı.","Esneyen, kırılmaz.","Bırakmak da bir sevgi biçimidir.","Her son, gizli bir başlangıç taşır.","Bugün yeni bir şey dene, küçük de olsa."]},
 {tema:"Şükran ve Küçük Sevinçler",renk:"#E9806A",giris:"Günler kısalırken içimizdeki ışığı çoğaltalım. Bu ay küçük güzellikleri toplayacağız.",
  alistirma:"Her akşam o günün 3 güzel anını yaz. Ne kadar küçük olursa o kadar iyi: sıcak bir çay, bir gülümseme...",
  sorular:["Bugün beni gülümseten küçük şey neydi?","Hayatımda kolayca unuttuğum ama değerli olan ne var?","Kime teşekkür etmeyi ertelediğim?","Kendimde takdir ettiğim üç özellik ne?"],
  sozler:["Mutluluk, fark edilen küçük anlarda saklı.","Bugün bir şeye teşekkür et.","Sıcak bir çay, iyi bir sohbet; hayat bazen bu kadar basit.","Işık, onu görebilen gözlerde çoğalır.","Elindekileri saymak, kalbini doldurur.","Bugün kendine güzel bir an hediye et."]},
 {tema:"Yolun Hasadı",renk:"#7FAF95",giris:"Bir yılı birlikte yürüdük. Bu ay ektiklerini topluyor, kendini kutluyorsun.",
  alistirma:"Ocak ayında yazdığın cevaplara geri dön ve oku. Bugünkü sen, o zamanki sana ne söylerdi?",
  sorular:["Bu yıl kendim hakkında öğrendiğim en önemli şey ne?","Hangi zorluğu atlattım ve bunu nasıl başardım?","Bu yıl kendimle ilgili en çok neyle gurur duyuyorum?","Yeni yıla yanımda hangi üç şeyi götürmek istiyorum?"],
  sozler:["Geldiğin yola bak; ne kadar güçlü olduğunu gör.","Kendini kutlamak için başka bir sebep bekleme.","Her adım bir hasattı.","Bu yıl da büyüdün, hem de çok.","Teşekkürler, kendine; hiç vazgeçmediğin için.","Yeni yıl, yeni sayfa; kalem yine senin elinde."]}
];

/* Besin listesi, hazır tabaklar ve tahmin tablosu besinler.js'de (BESINLER, TABAKLAR, TAHMIN). */

const HAFIF=[
 {ad:"Mercimek çorbası",kcal:160,ogun:["öğle","akşam"],not:"Lif ve protein dolu, tok tutar",g:1},
 {ad:"Yoğurt + 2 ceviz + tarçın",kcal:180,ogun:["sabah","ara"],not:"Bağırsak dostu, pratik",g:1},
 {ad:"Menemen (az yağlı) + 1 dilim tam buğday",kcal:290,ogun:["sabah"],not:"Güne sıcak başlangıç"},
 {ad:"Menemen (az yağlı) + 1 dilim karabuğday ekmeği",kcal:300,ogun:["sabah"],not:"Glutensiz, sıcacık bir sabah",g:1},
 {ad:"Haşlanmış yumurta + domates-salatalık",kcal:115,ogun:["sabah","ara"],not:"Hafif ve doyurucu",g:1},
 {ad:"Avokadolu karabuğday ekmeği + yumurta",kcal:280,ogun:["sabah"],not:"İyi yağlar, uzun tokluk",g:1},
 {ad:"Chia puding + yaban mersini",kcal:230,ogun:["sabah","ara"],not:"Bir gece önceden hazırla",g:1},
 {ad:"Elma + 10 badem",kcal:150,ogun:["ara"],not:"Tatlı isteğine iyi gelir",g:1},
 {ad:"Zeytinyağlı taze fasulye + yoğurt",kcal:290,ogun:["öğle","akşam"],not:"Ege mutfağından hafif bir tabak",g:1},
 {ad:"Izgara tavuk + bol yeşil salata",kcal:350,ogun:["öğle","akşam"],not:"Protein dengesi için",g:1},
 {ad:"Izgara balık + roka salatası",kcal:330,ogun:["akşam"],not:"Omega-3, İzmir usulü",g:1},
 {ad:"Fırın sebze + 3 kaşık humus",kcal:300,ogun:["öğle","akşam"],not:"Renkli tabak, renkli gün",g:1},
 {ad:"Kefir + 1 avuç çilek",kcal:150,ogun:["ara","sabah"],not:"Ferahlatıcı ara öğün",g:1},
 {ad:"Kinoa salatası",kcal:250,ogun:["öğle"],not:"Uzun süre tok tutar",g:1},
 {ad:"Karabuğday salatası + yoğurt",kcal:290,ogun:["öğle","akşam"],not:"Glutensiz, lifli ve doyurucu",g:1},
 {ad:"Buddha bowl (nohut, sebze, tahin)",kcal:420,ogun:["öğle"],not:"Tek kasede dengeli öğün",g:1},
 {ad:"Pancar-ceviz salatası + lor",kcal:230,ogun:["öğle","akşam"],not:"Demir, lif ve renk",g:1},
 {ad:"Ayran + 4 mercimek köftesi",kcal:270,ogun:["öğle","ara"],not:"Paylaşmalık hafif öğün"},
 {ad:"Cacık + 1 dilim tam buğday",kcal:155,ogun:["akşam","ara"],not:"Akşam için hafif"},
 {ad:"Cacık + 2 pirinç patlağı",kcal:160,ogun:["akşam","ara"],not:"Akşam için hafif ve glutensiz",g:1},
 {ad:"Lor peyniri + domates + nane",kcal:110,ogun:["sabah","ara"],not:"Düşük kalori, yüksek protein",g:1},
 {ad:"Ispanak yemeği + yoğurt",kcal:260,ogun:["akşam"],not:"Demir ve kalsiyum bir arada",g:1},
 {ad:"Havuç + 3 kaşık humus",kcal:150,ogun:["ara"],not:"Çıtır ve tok tutan bir ara",g:1},
 {ad:"Bitki çayı + 2 kuru kayısı",kcal:50,ogun:["ara","akşam"],not:"Akşam tatlı krizi için",g:1}
];
/* ---- Sofra yardımcıları ---- */
function sade(s){return String(s||"").toLocaleLowerCase("tr").replace(/[çğıöşüâîû]/g,c=>({"ç":"c","ğ":"g","ı":"i","ö":"o","ş":"s","ü":"u","â":"a","î":"i","û":"u"})[c])}
const BESIN_DIZIN=(typeof BESINLER!=="undefined"?BESINLER:[]).map(([ad,kcal,kat,g])=>({ad,kcal,g:!!g,h:sade(ad+" "+(BESIN_KAT[kat]||"")+(g?" glutensiz":""))}));
function besinBul(ad){return BESIN_DIZIN.find(b=>b.ad===ad)}
function glutensizMi(){return !!D.profil?.glutensiz}
function adetYaz(a){const t=Math.floor(a),y=a-t>0.01;return (t?String(t):"")+(y?"½":"")||"½"}
function yemekAra(q){
  const qs=sade(q).split(/\s+/).filter(Boolean);if(!qs.length)return [];
  const benim=(D.benimYemek||[]).map(b=>({ad:b.ad,kcal:b.kcal,g:false,benim:true,h:sade(b.ad)}));
  const gl=glutensizMi();
  return [...benim,...BESIN_DIZIN].filter(b=>qs.every(k=>b.h.includes(k))).map(b=>{const a=sade(b.ad);
    let p=a.startsWith(qs[0])?0:(a.split(/[\s(,/-]+/).some(w=>w.startsWith(qs[0]))?1:2);
    if(b.benim)p-=3; if(gl&&!b.g&&!b.benim)p+=3; return [p,b]}).sort((x,y)=>x[0]-y[0]).slice(0,30).map(x=>x[1]);
}
function tahminKcal(){
  const tur=$("#ozelTur")?.value, boy=+(document.querySelector("[data-ozel-boy].aktif")?.dataset.ozelBoy||1);
  const t=TAHMIN[+tur];const k=$("#ozelKcal");
  if(t&&k){k.value=Math.round(t[1]*boy/5)*5;const n=$("#ozelNot");if(n)n.textContent=`Orta porsiyon ≈ ${t[2]}. Tahmini değer; biliyorsan değiştirebilirsin.`}
}

const GIDER_KAT=["Market","Fatura","Kira / Aidat","Ulaşım","Sağlık","Giyim","Kültür-Sanat","Keyif","Çocuk / Aile","Diğer"];
const GELIR_KAT=["Maaş","Ek gelir","Kira geliri","Diğer"];
const BIRIKIM_ONERI=[
 {b:"50/30/20 kuralı",m:"Gelirinin %50'si temel ihtiyaçlara, %30'u keyfe, %20'si birikime. Kendi oranını zamanla bulursun."},
 {b:"Önce kendine öde",m:"Maaş yatınca birikimi ilk gün ayır, harcamaları kalan tutarla yap."},
 {b:"Acil durum fonu",m:"3–6 aylık temel giderini bir kenarda tutmak, kaygıyı da azaltır."},
 {b:"24 saat kuralı",m:"Planlamadığın bir şeyi almadan önce 24 saat bekle. Hâlâ istiyorsan al."},
 {b:"Küçük sızıntılar",m:"Günlük kahve, abonelikler, kargo ücretleri... Ay sonunda toplamına bir bak."},
 {b:"Kumbara hedefi",m:"Birikime bir isim ver: 'Kapadokya tatili', 'Yeni koltuk'. İsmi olan hedef daha kolay büyür."},
 {b:"Abonelik temizliği",m:"Ayda bir kez kullanmadığın üyelikleri kontrol et ve iptal et."},
 {b:"Nakit zarf yöntemi",m:"Market ya da keyif için haftalık nakit ayır; bittiğinde o hafta o kalem kapanır."}
];
const ETK_TUR=["Konser","Tiyatro","Sergi","Sinema","Opera / Bale","Söyleşi","Festival","Atölye","Diğer"];
const KAYNAKLAR=[
 ["İzmir Büyükşehir Belediyesi – Etkinlikler","https://www.izmir.bel.tr"],
 ["Devlet Tiyatroları","https://www.devtiyatro.gov.tr"],
 ["Devlet Opera ve Balesi","https://www.operabale.gov.tr"],
 ["Biletix","https://www.biletix.com"],
 ["Biletinial","https://biletinial.com"]
];
const ISIMLER=["Nehir","Şerife","Gülhan","Duygu","Özlem"];

/* Köşem: hazır kısayol kataloğu (dokununca telefondaki uygulama ya da site açılır) */
const KISAYOL_KATALOG=[
 ["WhatsApp","https://wa.me/","#4FA971"],["Instagram","https://www.instagram.com","#C46F8E"],["1000Kitap","https://1000kitap.com","#D9A441"],
 ["YouTube","https://www.youtube.com","#D2604F"],["Spotify","https://open.spotify.com","#4E9C6E"],["Pinterest","https://www.pinterest.com","#C0573F"],
 ["Haritalar","https://maps.google.com","#4A86A8"],["Biletix","https://www.biletix.com","#5E9C9C"],["Storytel","https://www.storytel.com/tr","#E9806A"],
 ["Gmail","https://mail.google.com","#B4513C"],["Netflix","https://www.netflix.com","#3E3441"],["Hava durumu","https://www.mgm.gov.tr","#7FAF95"]
];
const ILGI_KATALOG=["Psikoloji","Kitaplar","Sağlıklı yaşam","Sanat","Müzik","Sinema","Doğa","Seyahat","Felsefe","Yemek","Bahçe","Yoga"];
const ILGI_RENK=["var(--lavanta-acik)","var(--gunes-acik)","var(--ada-acik)","var(--mercan-acik)","var(--ege-acik)"];
const ILGI_EK={
 "Psikoloji":[["Psyche","https://psyche.co"],["Psychology Today","https://www.psychologytoday.com"]],
 "Kitaplar":[["1000Kitap","https://1000kitap.com"],["K24 Edebiyat","https://www.k24kitap.org"]]
};
/* Günün keşfi: internet olmadan da her gün yeni bir içerik */
const KESIF={
 "Psikoloji":[
  ["Bilişsel esneklik","Bir duruma farklı açılardan bakabilme ve plan bozulduğunda yeni bir yol bulabilme becerisi. Egzersizle güçlenir: Bugün bir sorunun üç farklı çözümünü yaz."],
  ["Öz-şefkat","Zorlandığında kendine, sevdiğin bir arkadaşına davrandığın gibi davranmak. Araştırmalar öz-şefkatin dayanıklılığı artırdığını gösteriyor."],
  ["Ruminasyon","Aynı düşünceyi zihinde tekrar tekrar döndürmek. Fark ettiğinde 'şu an düşünüyorum' de ve dikkatini beş duyuna taşı."],
  ["Akış (flow)","Bir işe öyle dalarsın ki zaman kaybolur. Akış anları mutluluğun en güçlü kaynaklarından. Seni akışa sokan uğraş ne?"],
  ["Duygusal ayrıntı","'Kötüyüm' yerine 'hayal kırıklığına uğradım, biraz da yorgunum' diyebilmek. Duyguyu ne kadar ince adlandırırsan o kadar iyi yönetirsin."],
  ["Olumsuzluk eğilimi","Beynimiz kötü haberi iyi haberden daha çok hatırlar; bu eski bir hayatta kalma mekanizması. Dengelemek için güzel anlara bilinçli olarak birkaç saniye fazla bak."],
  ["Tolerans penceresi","Zorlayıcı duygularla baş edebildiğimiz alan. Uykusuzluk ve stres bu pencereyi daraltır; dinlenmek genişletir."],
  ["Spot ışığı etkisi","Başkalarının bizi gerçekte olduğundan çok daha fazla fark ettiğini sanırız. Çoğu insan kendi hikâyesiyle meşgul, yani biraz rahatlayabilirsin."],
  ["Hedonik uyum","Yeni bir şeyin verdiği mutluluğa çabuk alışırız. Şükran pratiği, bu alışmayı yavaşlatmanın en kolay yolu."],
  ["Sosyal destek","Güvendiğin birkaç kişiyle düzenli bağ, stresin bedene etkisini azaltır. Kız kız buluşmalar da bir sağlık pratiği."]
 ],
 "Kitaplar":[
  ["İnsanın Anlam Arayışı – Viktor E. Frankl","Toplama kampından sağ çıkan bir psikiyatristin, en karanlık koşullarda bile anlam bulmanın gücünü anlattığı kısa ve etkileyici bir kitap."],
  ["Kendine Ait Bir Oda – Virginia Woolf","Kadınların yaratıcılığı için gereken 'kendine ait alan' üzerine zamansız bir deneme."],
  ["Huzur – Ahmet Hamdi Tanpınar","İstanbul, aşk ve iç dünyanın şiirsel bir anlatımı; yavaş okunmayı hak eden bir klasik."],
  ["Akış – Mihaly Csikszentmihalyi","Mutluluğu, kendimizi tamamen kaptırdığımız anlarda arayan pozitif psikolojinin temel kitaplarından."],
  ["Bilinmeyen Bir Kadının Mektubu – Stefan Zweig","Bir oturuşta okunan, iz bırakan kısa bir novella."],
  ["Aylak Adam – Yusuf Atılgan","Modern insanın yalnızlığı ve aradığı 'o' üzerine Türk edebiyatının önemli romanlarından."],
  ["Yüzyıllık Yalnızlık – Gabriel García Márquez","Büyülü gerçekçiliğin başyapıtı; bir ailenin kuşaklar boyu süren hikâyesi."],
  ["Martı – Richard Bach","Sınırlarını zorlamak isteyen bir martının kısa, umut dolu masalı."],
  ["Benim Adım Kırmızı – Orhan Pamuk","Osmanlı nakkaşları arasında geçen, sanat ve bakış üzerine bir polisiye."],
  ["Tehlikeli Oyunlar – Oğuz Atay","İç dünyasında kaybolan Hikmet'in ironik ve dokunaklı hikâyesi."]
 ]
};

/* ============ DURUM ============ */
const ANAHTAR="gunlugum_2027";
const bos={profil:null,gorevler:[],su:{},yemek:[],cevaplar:{},para:[],kumbara:{ad:"",hedef:0,biriken:0},etkinlik:[],anilar:[],kitaplar:[],kitapHedef:12,kisayol:null,ilgiler:null,rutin:[],rutinTik:{},gunluk:{},kilit:null,ikram:{},benimYemek:[],mandala:{},mandalaSaat:"",muzikUrl:"",sonYedek:"",yedekErtele:"",haftaGordu:""};
let D=JSON.parse(JSON.stringify(bos));
function kosemVarsayilan(){
  if(!D.profil)return;
  const oz=D.profil.ad==="Özlem";
  if(!Array.isArray(D.kisayol))D.kisayol=KISAYOL_KATALOG.filter(k=>["WhatsApp","Instagram",...(oz?["1000Kitap"]:[])].includes(k[0])).map(([ad,url,renk])=>({id:id(),ad,url,renk}));
  if(!Array.isArray(D.ilgiler))D.ilgiler=oz?["Psikoloji","Kitaplar"]:["Psikoloji"];
}
/* ============ KAYIT: IndexedDB (fotoğraflar için geniş alan), yoksa localStorage ============ */
const DB_AD="gunlugum", DEPO="veri";
let dbSoz=null, idbYok=false, kayitZ=null, kayitUyarildi=false;
function dbAc(){
  if(!dbSoz)dbSoz=new Promise((ok,hata)=>{
    if(!("indexedDB" in window))return hata(new Error("indexedDB yok"));
    const r=indexedDB.open(DB_AD,1);
    r.onupgradeneeded=()=>r.result.createObjectStore(DEPO);
    r.onsuccess=()=>ok(r.result);r.onerror=()=>hata(r.error);
  });
  return dbSoz;
}
async function depoOku(){
  try{const db=await dbAc();
    const v=await new Promise((ok,hata)=>{const r=db.transaction(DEPO).objectStore(DEPO).get("durum");r.onsuccess=()=>ok(r.result);r.onerror=()=>hata(r.error)});
    if(v&&typeof v==="object")return v;
  }catch(_){idbYok=true}
  try{return JSON.parse(localStorage.getItem(ANAHTAR)||"{}")||{}}catch(_){return {}}   // eski sürümden taşıma
}
function kayitHatasi(e){
  if(e&&(e.name==="QuotaExceededError"||e.code===22))tost("Hafıza doldu. Bazı fotoğrafları silmeyi dene.");
  else if(!kayitUyarildi){kayitUyarildi=true;tost("Bu tarayıcı kayıt yapmaya izin vermiyor.")}
}
async function depoYaz(){
  if(!idbYok){
    try{const db=await dbAc();
      await new Promise((ok,hata)=>{const tx=db.transaction(DEPO,"readwrite");tx.objectStore(DEPO).put(D,"durum");
        tx.oncomplete=ok;tx.onerror=()=>hata(tx.error);tx.onabort=()=>hata(tx.error)});
      try{localStorage.removeItem(ANAHTAR)}catch(_){}
      return;
    }catch(e){if(e&&e.name==="QuotaExceededError")return kayitHatasi(e);idbYok=true}
  }
  try{localStorage.setItem(ANAHTAR,JSON.stringify(D))}catch(e){kayitHatasi(e)}
}
/* Dışarıdan gelebilecek veriyi (yedek dosyası) ekrana basmadan önce biçime sok.
   Kendi kayıtlarımız zaten bu biçimde; bu yalnızca bozuk ya da kötü niyetli dosyalara karşı bir emniyet. */
function veriTemizle(v){
  const S=x=>typeof x==="string"?x:(x==null?"":String(x));
  const N=x=>{const n=Number(x);return Number.isFinite(n)?n:0};
  const ID=x=>S(x).replace(/[^a-z0-9]/gi,"").slice(0,24)||id();
  const TARIH=x=>/^\d{4}-\d{2}-\d{2}$/.test(S(x))?S(x):bugun();
  const SAAT=x=>/^\d{2}:\d{2}$/.test(S(x))?S(x):"";
  const FOTO=x=>/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(S(x))?S(x):"";
  const URLx=x=>guvenliUrl(x)||"";
  const L=x=>Array.isArray(x)?x.filter(o=>o&&typeof o==="object"):[];
  const O=x=>x&&typeof x==="object"&&!Array.isArray(x)?x:{};
  const t=Object.assign(JSON.parse(JSON.stringify(bos)),O(v));
  if(t.profil){const p=O(t.profil);t.profil={ad:S(p.ad).slice(0,30)||"Sevgili",kalori:N(p.kalori)||1800,suHedef:Math.min(15,Math.max(4,N(p.suHedef)||10)),baslangic:TARIH(p.baslangic),icecek:p.icecek==="cay"||p.icecek==="kahve"?p.icecek:undefined,glutensiz:p.glutensiz===true?true:undefined}}
  t.gorevler=L(t.gorevler).map(g=>({id:ID(g.id),tarih:TARIH(g.tarih),saat:SAAT(g.saat),metin:S(g.metin),bitti:!!g.bitti}));
  t.su=Object.fromEntries(Object.entries(O(t.su)).filter(([k])=>/^\d{4}-\d{2}-\d{2}$/.test(k)).map(([k,x])=>[k,Math.min(15,Math.max(0,N(x)))]));
  t.yemek=L(t.yemek).map(y=>({id:ID(y.id),tarih:TARIH(y.tarih),ogun:["sabah","öğle","ara","akşam"].includes(y.ogun)?y.ogun:"ara",ad:S(y.ad),kcal:N(y.kcal),adet:N(y.adet)>0?Math.min(20,Math.max(0.5,Math.round(N(y.adet)*2)/2)):1}));
  t.benimYemek=L(t.benimYemek).map(b=>({ad:S(b.ad).trim().slice(0,60),kcal:Math.min(3000,Math.max(0,Math.round(N(b.kcal))))})).filter(b=>b.ad).slice(0,200);
  t.cevaplar=Object.fromEntries(Object.entries(O(t.cevaplar)).filter(([k])=>/^\d{1,2}-\d$/.test(k)).map(([k,x])=>[k,S(x)]));
  t.para=L(t.para).map(p=>({id:ID(p.id),tur:p.tur==="gelir"?"gelir":"gider",tutar:N(p.tutar),kategori:S(p.kategori),aciklama:S(p.aciklama),tarih:TARIH(p.tarih)}));
  const K=O(t.kumbara);t.kumbara={ad:S(K.ad),hedef:N(K.hedef),biriken:N(K.biriken)};
  t.etkinlik=L(t.etkinlik).map(e=>({id:ID(e.id),ad:S(e.ad),tur:S(e.tur),tarih:TARIH(e.tarih),saat:SAAT(e.saat),yer:S(e.yer),kiminle:S(e.kiminle),
    durum:e.durum==="gitti"?"gitti":"plan",puan:Math.min(5,Math.max(0,Math.round(N(e.puan)))),not:S(e.not),foto:FOTO(e.foto)}));
  t.anilar=L(t.anilar).map(a=>({id:ID(a.id),foto:FOTO(a.foto),not:S(a.not),tarih:TARIH(a.tarih)})).filter(a=>a.foto);
  t.kitapHedef=Math.max(1,Math.round(N(t.kitapHedef))||12);
  t.kitaplar=L(t.kitaplar).map(k=>({id:ID(k.id),ad:S(k.ad)||"Kitap",yazar:S(k.yazar),durum:["okuyorum","okunacak","okudum"].includes(k.durum)?k.durum:"okunacak",
    sayfa:Math.max(0,Math.round(N(k.sayfa))),okunan:Math.max(0,Math.round(N(k.okunan))),kulup:!!k.kulup,puan:Math.min(5,Math.max(0,Math.round(N(k.puan)))),
    eklendi:TARIH(k.eklendi),baslangic:k.baslangic?TARIH(k.baslangic):undefined,bitis:k.bitis?TARIH(k.bitis):undefined,
    notlar:L(k.notlar).map(n=>({id:ID(n.id),tur:n.tur==="dusunce"?"dusunce":"alinti",metin:S(n.metin),sayfa:Math.max(0,Math.round(N(n.sayfa))),tarih:TARIH(n.tarih)}))}));
  t.kisayol=t.kisayol==null?null:L(t.kisayol).map(k=>({id:ID(k.id),ad:S(k.ad).slice(0,20)||"Site",url:URLx(k.url),renk:/^#[0-9a-f]{6}$/i.test(S(k.renk))?k.renk:undefined})).filter(k=>k.url);
  t.ilgiler=t.ilgiler==null?null:(Array.isArray(t.ilgiler)?t.ilgiler.map(S).filter(Boolean).map(x=>x.slice(0,30)):null);
  t.rutin=L(t.rutin).map(r=>({id:ID(r.id),ad:S(r.ad),url:r.url?URLx(r.url):""}));
  t.rutinTik=Object.fromEntries(Object.entries(O(t.rutinTik)).filter(([k])=>/^\d{4}-\d{2}-\d{2}$/.test(k)).map(([k,x])=>[k,Array.isArray(x)?x.map(ID):[]]));
  t.gunluk=Object.fromEntries(Object.entries(O(t.gunluk)).filter(([k])=>/^\d{4}-\d{2}-\d{2}$/.test(k)).map(([k,g])=>{g=O(g);
    return [k,{duygu:["harika","iyi","idare","yorgun","zor"].includes(g.duygu)?g.duygu:"",metin:S(g.metin),sukur:(Array.isArray(g.sukur)?g.sukur:[]).slice(0,3).map(S),foto:FOTO(g.foto),guncelleme:S(g.guncelleme)}]}));
  const KL=O(t.kilit);t.kilit=KL.ozet&&KL.tuz?{tuz:S(KL.tuz),ozet:S(KL.ozet),ipucu:S(KL.ipucu).slice(0,60)}:null;
  t.kurulumGizle=!!t.kurulumGizle;
  t.mandala=Object.fromEntries(Object.entries(O(t.mandala)).filter(([k])=>/^\d{4}-\d{2}-\d{2}$/.test(k)).map(([k,m])=>{m=O(m);
    const r=Object.fromEntries(Object.entries(O(m.r)).filter(([i,c])=>/^\d{1,3}$/.test(i)&&/^#[0-9a-f]{6}$/i.test(S(c))));
    const x={r,bitti:!!m.bitti,duygu:["sakin","hafif","keyif","yorgun","karisik"].includes(m.duygu)?m.duygu:"",sure:Math.min(86400,Math.max(0,Math.round(N(m.sure))))};
    if(m.v===2){x.v=2;x.guc=S(m.guc).slice(0,40)}   // v yoksa eski desenli mandala
    return [k,x]}));
  t.haftaGordu=/^\d{4}-\d{1,2}-[0-4]$/.test(S(t.haftaGordu))?t.haftaGordu:"";
  t.mandalaSaat=SAAT(t.mandalaSaat);
  t.sonYedek=/^\d{4}-\d{2}-\d{2}$/.test(S(t.sonYedek))?t.sonYedek:"";
  t.yedekErtele=/^\d{4}-\d{2}-\d{2}$/.test(S(t.yedekErtele))?t.yedekErtele:"";
  t.muzikUrl=t.muzikUrl?URLx(t.muzikUrl):"";
  t.ikram=Object.fromEntries(Object.entries(O(t.ikram)).filter(([k])=>/^\d{4}-\d{2}-\d{2}$/.test(k)).map(([k,x])=>[k,!!x]));
  return t;
}
function kaydet(){clearTimeout(kayitZ);kayitZ=setTimeout(depoYaz,250)}
function kaydetHemen(){clearTimeout(kayitZ);return depoYaz()}
let sekme="bugun", seciliAy=new Date().getMonth(), paraAy=ayAnahtar(new Date()), yemekGun=bugun();

/* ============ YARDIMCILAR ============ */
function bugun(d=new Date()){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function ayAnahtar(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")}
function kac(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function id(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function tl(n){return (Number(n)||0).toLocaleString("tr-TR",{maximumFractionDigits:2})+" ₺"}
function trTarih(s,uzun){const d=new Date(s+"T00:00");return d.toLocaleDateString("tr-TR",uzun?{weekday:"long",day:"numeric",month:"long"}:{day:"numeric",month:"long"})}
function gunNo(){const d=new Date();return Math.floor((d-new Date(d.getFullYear(),0,0))/864e5)}
function haftaNo(){return Math.min(4,Math.ceil(new Date().getDate()/7))}
function selam(){const s=new Date().getHours();return s<12?"Günaydın":s<18?"Tünaydın":"İyi akşamlar"}
function gununSozu(){
  if(typeof gunaydinSozu==="function"){const s=gunaydinSozu(new Date());if(s)return s}
  const a=YOLCULUK[new Date().getMonth()];return a.sozler[gunNo()%a.sozler.length];
}
function tost(m){document.querySelectorAll(".tost").forEach(x=>x.remove());const t=document.createElement("div");t.className="tost";t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}
function suHedef(){return D.profil?.suHedef||10}
function kaloriHedef(){return D.profil?.kalori||1800}
/* Öneri: WhatsApp'ı hazır mesajla açar; kişi Özlem'i ya da grubu kendisi seçer (uygulamada telefon numarası tutulmaz) */
function oneriGonderilebilir(){return D.profil&&D.profil.ad!=="Özlem"}
function oneriGonder(){
  const metin="💡 Kanka VIP için önerim:\n\n\n— "+(D.profil?.ad||"");
  waMesaj(metin);
}
function oneriKarti(){
  return oneriGonderilebilir()?`<div class="kart" style="background:var(--gunes-acik);text-align:center">
     <div style="font-size:30px">💡</div><h3 style="margin:4px 0">Aklına bir fikir mi geldi?</h3>
     <p class="kucuk">Kanka VIP'te görmek istediğin yeni bir bölüm, bir soru, bir düzeltme… Özlem'e yaz, birlikte büyütelim.</p>
     <button class="btn" style="margin-top:12px;background:var(--gunes);color:#5C4313" data-oneri-gonder>Özlem'e öneri gönder</button></div>`:"";
}
/* ============ SABAH İKRAMI: her gün 10.00'da Özlem'den kahve (Gülhan'a çay) ============ */
const IKRAM_SAAT=10;
const IKRAM_SOZ={
 kahve:["Bir yudum mola, bir nefes sen.","Köpüğü bol olsun, günün güzel geçsin.","Bu fincan senin için; acele etme.","Bir fincan kahvenin kırk yıl hatırı var; bizimkinin ömür boyu.",
  "İki dakika dur, sadece kahveni iç.","Bugün de buradayım; kahven benden.","Kokusu yetişsin, gerisini sohbete bırakalım.","Kahven sıcak, kalbin sıcak olsun.",
  "Günün ortasında küçük bir kucaklama: kahve.","Bir fincan, bir gülümseme, biraz da sen."],
 cay:["Demli bir çay, demli bir dostluk.","İnce belli bardakta sıcacık bir mola.","Tavşan kanı bir çay, senin için demlendi.","Çay bahane, sohbet şahane.",
  "Bir çay içimlik ara ver kendine.","Çayın taze, günün güzel olsun.","Şekerini sen at, sevgisini ben kattım.","Bu bardak senin; yudum yudum iç.",
  "Çaydanlık hep sıcak, kapımız hep açık.","Bir bardak çay, bin bardak muhabbet."]
};
function icecek(){const i=D.profil?.icecek;return i==="cay"||i==="kahve"?i:(D.profil?.ad==="Gülhan"?"cay":"kahve")}
function ikramZamani(){return new Date().getHours()>=IKRAM_SAAT}
function ikramMetni(){
  const t=icecek(), l=IKRAM_SOZ[t], oz=D.profil?.ad==="Özlem";
  return {baslik:oz?(t==="cay"?"Kızlardan sana bir çay 🫖":"Kızlardan sana bir kahve ☕"):(t==="cay"?"Özlem'den sana bir çay 🫖":"Özlem'den sana bir kahve ☕"),
    soz:l[gunNo()%l.length]};
}
function fincanSVG(tur){
  const buhar=`<g class="buhar" fill="none" stroke="#C9B6A6" stroke-width="2.5" stroke-linecap="round">
    <path d="M50 30 q-6 -7 0 -14 q6 -7 0 -14"/><path d="M60 26 q-6 -7 0 -14 q6 -7 0 -14"/><path d="M70 30 q-6 -7 0 -14 q6 -7 0 -14"/></g>`;
  if(tur==="cay")return `<svg viewBox="0 0 120 112" width="120" height="112" aria-hidden="true">${buhar}
    <ellipse cx="60" cy="98" rx="40" ry="8" fill="#fff" stroke="#E8DCD2" stroke-width="2"/><ellipse cx="60" cy="97" rx="22" ry="4" fill="#F3ECE4"/>
    <defs><clipPath id="cayKes"><rect x="0" y="44" width="120" height="60"/></clipPath>
      <linearGradient id="cayRenk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D2603A"/><stop offset="1" stop-color="#8E2F1C"/></linearGradient></defs>
    <path d="M44 36 q-3 20 7 30 q4 5 0 11 q-5 9 -2 18 h22 q3 -9 -2 -18 q-4 -6 0 -11 q10 -10 7 -30 z" fill="url(#cayRenk)" clip-path="url(#cayKes)"/>
    <path d="M44 36 q-3 20 7 30 q4 5 0 11 q-5 9 -2 18 h22 q3 -9 -2 -18 q-4 -6 0 -11 q10 -10 7 -30 z" fill="rgba(255,255,255,.25)" stroke="#D8C8BC" stroke-width="2"/>
    <ellipse cx="60" cy="36" rx="16" ry="3" fill="none" stroke="#D8C8BC" stroke-width="2"/>
    <path d="M86 96 l18 -6" stroke="#C9B9B0" stroke-width="3" stroke-linecap="round"/></svg>`;
  return `<svg viewBox="0 0 120 112" width="120" height="112" aria-hidden="true">${buhar}
    <ellipse cx="60" cy="96" rx="46" ry="9" fill="#fff" stroke="#E8DCD2" stroke-width="2"/><ellipse cx="60" cy="95" rx="26" ry="5" fill="#F3ECE4"/>
    <path d="M86 56 q15 2 11 15 q-3 9 -13 6" fill="none" stroke="#E9806A" stroke-width="4" stroke-linecap="round"/>
    <path d="M33 46 h54 l-6 40 q-1 5 -6 5 h-30 q-5 0 -6 -5 z" fill="#fff" stroke="#E9806A" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M36 62 h48" stroke="#F2C877" stroke-width="3"/><path d="M38 70 h44" stroke="#FBE3DC" stroke-width="2"/>
    <ellipse cx="60" cy="46" rx="27" ry="5.5" fill="#6B4430"/><ellipse cx="60" cy="46" rx="20" ry="3.6" fill="#C9A27E" opacity=".85"/></svg>`;
}
function ikramKarti(){
  if(!D.profil||!ikramZamani())return "";
  const m=ikramMetni(), t=icecek(), ictim=!!(D.ikram||{})[bugun()], oz=D.profil.ad==="Özlem";
  const kizlar=ISIMLER.filter(i=>i!=="Özlem"), kahveSay=kizlar.filter(i=>i!=="Gülhan").length;
  return `<div class="kart ikram">
    <div class="fincan">${fincanSVG(t)}</div>
    <h3>${m.baslik}</h3>
    <p class="soz-kucuk">“${m.soz}”</p>
    ${oz?`<p class="kucuk soluk" style="margin-top:6px">Sen de bugün kızlara ${kahveSay} kahve, 1 çay ısmarladın 💛</p>`:""}
    ${ictim?`<p class="kucuk" style="margin-top:12px;color:#4E8C6B;font-weight:700">Afiyet olsun! ${t==="cay"?"🫖":"☕"}</p>`
      :`<button class="btn" style="margin-top:12px" data-ikram-ic>${t==="cay"?"Çayımı içtim":"Kahvemi içtim"}${oz?"":", teşekkürler Özlem"} 💛</button>`}
    ${!oz&&ictim?`<button class="btn ince ikincil" style="margin-top:8px" data-ikram-tesekkur>WhatsApp'tan teşekkür et</button>`:""}
  </div>`;
}
function paylas(metin){
  if(navigator.share){navigator.share({text:metin}).catch(()=>{})}
  else waMesaj(metin);
}
function fotoKucult(dosya){return new Promise((ok,hata)=>{
  const r=new FileReader();r.onerror=hata;r.onload=()=>{const img=new Image();img.onerror=hata;img.onload=()=>{
    const m=900,o=Math.min(1,m/Math.max(img.width,img.height));const c=document.createElement("canvas");
    c.width=Math.round(img.width*o);c.height=Math.round(img.height*o);c.getContext("2d").drawImage(img,0,0,c.width,c.height);
    ok(c.toDataURL("image/jpeg",.72))};img.src=r.result};r.readAsDataURL(dosya)})}

/* ============ İKONLAR ============ */
const IK={
 bugun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
 sofra:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 12h18a9 9 0 0 1-18 0Z"/><path d="M8 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4"/></svg>',
 yol:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h11a3 3 0 0 1 3 3v15H8a3 3 0 0 1-3-3V3Z"/><path d="M5 18a3 3 0 0 1 3-3h11M9 7h6M9 10h4"/></svg>',
 cuzdan:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="6" width="18" height="14" rx="3"/><path d="M16 13h2M3 10h18M6 6l9-3 2 3"/></svg>',
 kosem:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="M17.5 14.5v6M14.5 17.5h6"/></svg>',
 kitap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5Z"/><path d="M12 6v14"/></svg>',
 ajanda:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>',
 ayar:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.8 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3.2 14H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>'
};
const SEKMELER=[["bugun","Bugün"],["kosem","Köşem"],["sofra","Sofra"],["yol","Defterim"],["kitap","Kitaplık"],["cuzdan","Cüzdan"],["ajanda","Ajanda"]];

/* ============ ÇİZİM ============ */
const $=s=>document.querySelector(s);
function ciz(){
  if(!D.profil){$("#menu").style.display="none";$("#uygulama").innerHTML=karsilama();return}
  $("#menu").style.display="";kosemVarsayilan();
  $("#menu").innerHTML=SEKMELER.map(([k,a])=>`<button class="${sekme===k?"aktif":""}" data-sekme="${k}">${IK[k]}<span>${a}</span></button>`).join("");
  const sayfa={bugun:sBugun,kosem:sKosem,sofra:sSofra,yol:sDefter,kitap:sKitap,cuzdan:sCuzdan,ajanda:sAjanda}[sekme]();
  $("#uygulama").innerHTML=sayfa;
  if(sekme==="yol")document.querySelector(".ay.aktif")?.scrollIntoView({inline:"center",block:"nearest"});
}

function karsilama(){
  return `<div class="karsilama">
   <img src="ikon-192.png" alt="" width="88" height="88" style="border-radius:24px;box-shadow:var(--golge)">
   <div class="marka">Kanka VIP</div>
   <h1 style="margin-top:6px">Hoş geldin</h1>
   <p class="soluk">2027'de sana eşlik edecek günlüğün hazır.<br>Sen hangimizsin?</p>
   <div class="isimler">${ISIMLER.map(i=>`<button data-isim="${i}">${i}</button>`).join("")}</div>
   <div style="margin-top:28px;text-align:center">
     <p class="kucuk soluk">Daha önce kullandın ve yedeğin mi var?</p>
     <label class="btn ikincil" style="margin-top:8px;justify-content:center">💾 Yedeğimi geri yükle<input type="file" accept="application/json,text/plain,.json,.txt" id="kYedek" hidden></label>
     <div><button class="kucuk" style="margin-top:10px;color:var(--mercan);font-weight:700" data-yedek-rehber>Nasıl yapılır? ›</button></div>
   </div>
  </div>`;
}
function mektup(ad){
  const ozlem=ad==="Özlem";
  return `<div class="karsilama">
    <div class="mektup">
      <p>Sevgili ${kac(ad)},</p><br>
      ${ozlem?`<p>Bu günlüğü dört güzel kadın için hazırladın; şimdi sıra sende. Kendine de onlara gösterdiğin özeni göster.</p>`
      :`<p>Yıllardır aynı sayfaları, aynı sofraları, aynı kaygıları ve aynı kahkahaları paylaştık. Bu günlük 2027 boyunca sabahları sana günaydın desin, suyunu hatırlatsın, kendine dönüp bakman için küçük sorular sorsun diye hazırlandı.</p><br><p>Her şey sadece senin telefonunda kalır. Burası senin alanın.</p>`}
      <br><p>Sevgiyle,<br>${ozlem?"Kendine":"Özlem"} 💛</p>
    </div>
    <button class="btn tam" style="margin-top:22px" data-basla="${kac(ad)}">Hadi başlayalım</button>
  </div>`;
}

function buyukBas(t){return t.charAt(0).toLocaleUpperCase("tr")+t.slice(1)}
function ust(baslik,alt){
  return `<div class="ust"><div><div class="tarih">${alt??buyukBas(trTarih(bugun(),true))}</div><h1>${baslik}</h1></div>
   <button class="ayar-btn" data-ac="ayarlar" aria-label="Ayarlar">${IK.ayar}</button></div>`;
}

/* ---- BUGÜN ---- */
function sBugun(){
  const b=bugun(), ay=YOLCULUK[new Date().getMonth()], su=D.su[b]||0;
  const gorevler=D.gorevler.filter(g=>g.tarih===b).sort((x,y)=>(x.saat||"99").localeCompare(y.saat||"99"));
  const biten=gorevler.filter(g=>g.bitti).length;
  const qid=new Date().getMonth()+"-"+(haftaNo()-1);
  const kcal=Math.round(D.yemek.filter(y=>y.tarih===b).reduce((t,y)=>t+y.kcal*y.adet,0));
  return `${ust(selam()+", "+kac(D.profil.ad))}
  <main>
   <div class="kart gunaydin">
     <span class="tema">${AYLAR[new Date().getMonth()]} · ${ay.tema}</span>
     <p class="soz">“${gununSozu()}”</p>
     <button class="btn ince" style="background:rgba(255,255,255,.6);color:#4A2E2A" data-paylas-soz>Kızlarla paylaş</button>
   </div>

   ${ikramKarti()}

   ${mandalaKarti()}

   ${!kuruluMu()&&!D.kurulumGizle?`<div class="kart" style="background:var(--ege-acik)">
     <div class="kart-baslik"><h3>📲 Telefonuna kur</h3><button class="sil" data-kurulum-gizle aria-label="Gizle">×</button></div>
     <p class="kucuk">Günlüğünü ana ekrana ekle; uygulama gibi açılsın, internetsiz de çalışsın${iphoneMu()?" ve yazdıkların güvende kalsın":""}.</p>
     <button class="btn ege" style="margin-top:12px" data-kurulum>${kurulumIstegi?"Şimdi kur":"Nasıl kurarım?"}</button></div>`:""}

   ${yedekKarti()}

   ${D.kisayol.length?`<div class="kart" style="padding:14px 12px">
     <div class="kart-baslik" style="padding:0 6px"><span class="etiket">Köşem</span><button class="kucuk" style="color:var(--mercan);font-weight:700" data-git="kosem">Tümü ›</button></div>
     <div class="serit">${D.kisayol.map(k=>kisayolHTML(k)).join("")}</div></div>`:""}

   ${(()=>{const gs=D.gunluk[b];
     if(gunlukDolu(gs)&&kilitli())return `<button class="kart" data-gunluk-ac="${b}" style="width:100%;text-align:left;display:flex;justify-content:space-between;align-items:center"><span><span class="etiket">Bugünün sayfası</span><br><b>Yazıldı ✓</b></span><span style="font-size:24px">🔒</span></button>`;
     if(gunlukDolu(gs))return `<button class="sayfa" data-gunluk-ac="${b}" style="margin:14px 0"><div class="ust-bilgi"><span class="etiket">Bugünün sayfası</span><span style="font-size:22px">${gs.duygu?duyguBul(gs.duygu).e:"✎"}</span></div>
       ${gs.metin?`<p>${kac(gs.metin)}</p>`:`<p class="soluk">Bir şeyler eklemek için dokun…</p>`}</button>`;
     return `<div class="kart"><div class="kart-baslik"><h3>Bugün nasılsın?</h3><button class="kucuk" style="color:var(--mercan);font-weight:700" data-gunluk-ac="${b}">Yaz ›</button></div>
       <div class="duygular">${DUYGULAR.map(d=>`<button class="duygu" data-gunluk-ac="${b}" data-on-duygu="${d.k}"><span class="e">${d.e}</span>${d.a}</button>`).join("")}</div></div>`})()}

   <div class="kart">
     <div class="kart-baslik"><h3>Su</h3><span class="cip" style="background:var(--ege-acik);color:var(--ege)">${su} / ${suHedef()} bardak</span></div>
     <div class="bardaklar">${Array.from({length:suHedef()},(_,i)=>`<button class="bardak ${i<su?"dolu":""}" data-su="${i}" aria-label="${i+1}. bardak"></button>`).join("")}</div>
     <p class="kucuk soluk" style="margin-top:10px">${su>=suHedef()?"Harika! Bugünün suyu tamam 💧":su===0?"Güne bir bardak suyla başla.":"Bir bardağa dokun, işaretle."}</p>
   </div>

   <div class="kart">
     <div class="kart-baslik"><h3>Bugünün işleri</h3><span class="cip">${biten}/${gorevler.length}</span></div>
     ${gorevler.length?gorevler.map(g=>`<div class="gorev ${g.bitti?"bitti":""}">
        <button class="tik ${g.bitti?"ok":""}" data-gorev-tik="${g.id}" aria-label="Tamamlandı">${g.bitti?"✓":""}</button>
        <span class="metin">${kac(g.metin)}</span>${g.saat?`<span class="saat">${kac(g.saat)}</span>`:""}
        <button class="sil" data-gorev-sil="${g.id}" aria-label="Sil">×</button></div>`).join("")
      :`<p class="soluk kucuk">Bugün için henüz bir iş yok. Küçük bir hedef ekle.</p>`}
     <div class="satir" style="margin-top:12px">
       <input id="gMetin" placeholder="Ne yapacaksın?" maxlength="120">
       <input id="gSaat" type="time" style="width:118px">
       <button class="btn" data-gorev-ekle aria-label="Ekle">+</button>
     </div>
   </div>

   <div class="kart" style="background:var(--lavanta-acik)">
     <div class="etiket">Bu haftanın sorusu</div>
     <p style="font-family:Fraunces,serif;font-size:19px;margin:8px 0 12px">${ay.sorular[haftaNo()-1]}</p>
     <button class="btn ince" style="background:var(--lavanta)" data-git="yol" data-defter="yol">${D.cevaplar[qid]?"Cevabımı gör":"Cevapla"}</button>
   </div>

   ${D.kitaplar.filter(k=>k.durum==="okuyorum").slice(0,1).map(k=>`<button class="kitap" data-kitap-ac="${k.id}">
     <div class="sirt" style="background:${kitapRenk(k.ad)}">${kac(k.ad.charAt(0))}</div>
     <div class="bilgi"><div class="etiket">Okuduğun kitap</div><h3>${kac(k.ad)}</h3>
       ${k.sayfa?`<div class="cubuk" style="height:8px;margin-top:8px"><i style="width:${Math.min(100,(k.okunan||0)/k.sayfa*100)}%;background:var(--lavanta)"></i></div>
       <div class="kucuk soluk" style="margin-top:4px">Sayfa ${k.okunan||0} / ${k.sayfa}</div>`:`<div class="kucuk soluk">${kac(k.yazar)}</div>`}</div></button>`).join("")}

   <div class="kart" data-git="sofra" style="cursor:pointer">
     <div class="kart-baslik"><h3>Sofra</h3><span class="soluk kucuk">${kcal} / ${kaloriHedef()} kcal</span></div>
     <div class="cubuk"><i style="width:${Math.min(100,kcal/kaloriHedef()*100)}%;background:${kcal>kaloriHedef()?"var(--mercan)":"var(--ada)"}"></i></div>
   </div>
  </main>`;
}

/* ---- DEFTER KİLİDİ ----
   Not: Bu bir mahremiyet perdesidir; veriler telefonda şifrelenmeden durur.
   Şifrenin kendisi saklanmaz, yalnızca tuzlanmış SHA-256 özeti tutulur. */
let defterAcik=false, hataliDeneme=0, beklemeBitis=0, gunlukTaslakKaydet=null;
function kilitli(){return !!(D.kilit&&D.kilit.ozet)&&!defterAcik}
async function pinOzet(pin,tuz){
  const veri=tuz+":"+pin;
  if(window.crypto&&crypto.subtle){
    const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(veri));
    return "s:"+[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
  }
  let h=2166136261;for(let i=0;i<2000;i++)for(const c of veri+i){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}
  return "f:"+h.toString(16);
}
function rastgeleTuz(){const a=new Uint8Array(16);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,"0")).join("")}
async function pinDogruMu(pin){return D.kilit&&await pinOzet(pin,D.kilit.tuz)===D.kilit.ozet}
/* 4 haneli şifre penceresi. dogrula(pin) true dönerse pencere kapanır ve tamam(pin) çağrılır. */
function pinGir({baslik,alt,dogrula,tamam,unuttum}){
  let pin="";
  const p=pencere(`<div style="text-align:center;padding-top:8px">
     <div style="font-size:34px">🔒</div><h2 style="margin-top:6px">${baslik}</h2><p class="soluk kucuk" id="pinAlt">${alt||""}</p>
     <div class="pin-noktalar" id="pinN">${"<i></i>".repeat(4)}</div>
     <div class="tuslar">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-pin-tus="${n}">${n}</button>`).join("")}
       <button class="bos" data-pin-unuttum>${unuttum?"Unuttum":""}</button><button data-pin-tus="0">0</button><button class="bos" data-pin-sil aria-label="Sil">⌫</button></div>
   </div>`);
  const n=p.querySelector("#pinN"), altEl=p.querySelector("#pinAlt");
  const goster=()=>n.querySelectorAll("i").forEach((x,i)=>x.classList.toggle("dolu",i<pin.length));
  p.addEventListener("click",async e=>{
    const t=e.target.closest("button");if(!t)return;
    if(t.dataset.pinUnuttum!==undefined&&unuttum){unuttum(altEl);return}
    if(t.dataset.pinSil!==undefined){pin=pin.slice(0,-1);goster();return}
    if(t.dataset.pinTus===undefined||pin.length>=4)return;
    if(Date.now()<beklemeBitis){altEl.textContent=`Çok fazla deneme. ${Math.ceil((beklemeBitis-Date.now())/1000)} saniye bekle.`;return}
    pin+=t.dataset.pinTus;goster();
    if(pin.length===4){
      const ok=await dogrula(pin);
      if(ok){p.remove();tamam(pin)}
      else{n.classList.remove("hata");void n.offsetWidth;n.classList.add("hata");
        setTimeout(()=>{pin="";goster()},350);
        if(typeof ok==="string")altEl.textContent=ok;
        else{hataliDeneme++;if(hataliDeneme>=5){beklemeBitis=Date.now()+30000;hataliDeneme=0;altEl.textContent="Çok fazla deneme. 30 saniye bekle."}else altEl.textContent="Şifre yanlış, tekrar dene."}}
    }
  });
  return p;
}
function kilidiAc(sonra){
  if(!kilitli()){sonra();return}
  pinGir({baslik:"Defterim kilitli",alt:"4 haneli şifreni gir",
    dogrula:pinDogruMu,tamam:()=>{defterAcik=true;hataliDeneme=0;sonra()},
    unuttum:el=>{el.innerHTML=D.kilit.ipucu?`İpucun: <b>${kac(D.kilit.ipucu)}</b>`:"İpucu eklenmemiş. Yedek dosyan varsa oradan geri yükleyebilirsin."}});
}
function sifreKoy(){
  pinGir({baslik:"Yeni şifre",alt:"Defterin için 4 haneli bir şifre seç",dogrula:()=>true,tamam:ilk=>{
    pinGir({baslik:"Şifreyi tekrarla",alt:"Aynı şifreyi bir kez daha gir",dogrula:p2=>p2===ilk||"Şifreler aynı değil, tekrar dene.",tamam:async()=>{
      const ipucu=(prompt("Unutursan sana hatırlatacak bir ipucu yaz (şifrenin kendisini yazma):","")||"").trim().slice(0,60);
      const tuz=rastgeleTuz();D.kilit={tuz,ozet:await pinOzet(ilk,tuz),ipucu};defterAcik=false;kaydet();ciz();tost("Defterin artık şifreli 🔒");
    }});
  }});
}
document.addEventListener("visibilitychange",()=>{
  if(document.visibilityState!=="hidden"||!D.kilit)return;
  if(gunlukTaslakKaydet)gunlukTaslakKaydet();
  defterAcik=false;document.querySelectorAll(".perde.gizli-icerik").forEach(x=>x.remove());ciz();
});

/* ---- DEFTERİM: GÜNLÜK + YOLCULUK ---- */
let defterSekme="gunluk", gunlukAy=ayAnahtar(new Date());
const DUYGULAR=[
 {k:"harika",e:"☀️",a:"Harika",r:"#F2C877"},{k:"iyi",e:"🌤️",a:"İyi",r:"#9CC9AE"},{k:"idare",e:"⛅",a:"İdare eder",r:"#B9D3E2"},
 {k:"yorgun",e:"🌧️",a:"Yorgun",r:"#C9B6DC"},{k:"zor",e:"⛈️",a:"Zor gün",r:"#EBA796"}
];
const YAZI_IPUCU=["Bugün seni en çok ne düşündürdü?","Bugün kendine nasıl iyi davrandın?","Bugün seni ne şaşırttı?","Bugün kime ya da neye teşekkür etmek istersin?",
 "Bugün bedenin sana ne söyledi?","Bugün içinden ne geçti ama söylemedin?","Bugünün en sessiz anı hangisiydi?","Bugün neyi bırakmak istersin?",
 "Bugün seni güldüren neydi?","Yarın kendine hangi cümleyi söylemek istersin?","Bugün neyi iyi yaptın, ne kadar küçük olursa olsun?","Bugün hangi duygu sana uğradı ve ne istedi?"];
function duyguBul(k){return DUYGULAR.find(d=>d.k===k)}
function sDefter(){
  if(kilitli())return `${ust("Defterim","Sadece sana ait")}<div class="kilit-sayfa"><div class="simge">🔒</div><h2>Defterin kilitli</h2>
    <p class="soluk" style="margin:8px 0 22px">Günlüğün ve yolculuk cevapların şifreyle korunuyor.</p><button class="btn" data-kilit-ac>Kilidi aç</button></div>`;
  return `${ust("Defterim",defterSekme==="gunluk"?"Kendime yazdıklarım":"12 ayda kendime doğru")}
  <div class="cip-grup" style="padding:4px 16px 0">
    <button class="cip-sec ${defterSekme==="gunluk"?"aktif":""}" data-defter-sekme="gunluk">✎ Günlüğüm</button>
    <button class="cip-sec ${defterSekme==="yol"?"aktif":""}" data-defter-sekme="yol">🧭 12 aylık yolculuk</button>
  </div>
  ${defterSekme==="gunluk"?sGunluk():sYol()}`;
}
function sGunluk(){
  const b=bugun(), bu=D.gunluk[b];
  const [y,m]=gunlukAy.split("-").map(Number);
  const ilkGun=(new Date(y,m-1,1).getDay()+6)%7, gunSay=new Date(y,m,0).getDate();
  const ayKayit=Object.keys(D.gunluk).filter(k=>k.startsWith(gunlukAy)&&gunlukDolu(D.gunluk[k])).sort().reverse();
  // seri: bugünden (ya da dünden) geriye kesintisiz yazılan gün sayısı
  let seri=0;const x=new Date();if(!gunlukDolu(D.gunluk[b]))x.setDate(x.getDate()-1);
  while(gunlukDolu(D.gunluk[bugun(x)])){seri++;x.setDate(x.getDate()-1)}
  const sayac={};ayKayit.forEach(k=>{const d=D.gunluk[k].duygu;if(d)sayac[d]=(sayac[d]||0)+1});
  const enCok=Object.entries(sayac).sort((a,c)=>c[1]-a[1])[0];
  return `<main>
   <div class="kart" style="background:linear-gradient(135deg,#FBE3DC,#EFE8F6)">
     <div class="etiket">${buyukBas(trTarih(b,true))}</div>
     ${bu&&gunlukDolu(bu)?`<h3 style="margin:6px 0">${bu.duygu?duyguBul(bu.duygu).e+" ":""}Bugünün sayfası yazıldı</h3>
       <p class="kucuk">${kac((bu.metin||"").slice(0,90))}${(bu.metin||"").length>90?"…":""}</p>
       <button class="btn ince" style="margin-top:12px" data-gunluk-ac="${b}">Devam et</button>`
     :`<h3 style="margin:6px 0">Bugün içinden ne geçiyor?</h3><p class="kucuk soluk">${YAZI_IPUCU[gunNo()%YAZI_IPUCU.length]}</p>
       <button class="btn" style="margin-top:12px" data-gunluk-ac="${b}">✎ Bugünü yaz</button>`}
   </div>

   <div class="kart">
     <div class="satir" style="justify-content:space-between">
       <button class="btn ikincil ince" data-gunluk-ay="-1">‹</button><b>${AYLAR[m-1]} ${y}</b>
       <button class="btn ikincil ince" data-gunluk-ay="1" ${gunlukAy>=ayAnahtar(new Date())?"disabled style='opacity:.3'":""}>›</button></div>
     <div class="takvim">${["Pt","Sa","Ça","Pe","Cu","Ct","Pz"].map(g=>`<div class="gb">${g}</div>`).join("")}
       ${"<div></div>".repeat(ilkGun)}
       ${Array.from({length:gunSay},(_,i)=>{const t=gunlukAy+"-"+String(i+1).padStart(2,"0"),k=D.gunluk[t],du=k&&k.duygu?duyguBul(k.duygu):null;
         return `<button class="${gunlukDolu(k)?"yazili":""} ${t===b?"bugun":""}" data-gunluk-ac="${t}" ${t>b?"disabled":""}
           style="${du?`background:${du.r}`:gunlukDolu(k)?"background:#fff;box-shadow:inset 0 0 0 2px var(--cizgi)":""}" aria-label="${i+1} ${AYLAR[m-1]}">${i+1}</button>`}).join("")}
     </div>
     <div class="satir" style="justify-content:center;flex-wrap:wrap;gap:10px;margin-top:12px">${DUYGULAR.map(d=>`<span class="kucuk soluk"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${d.r}"></span> ${d.a}</span>`).join("")}</div>
   </div>

   <div class="ozet3" style="margin:4px 0 6px">
     <div style="background:#fff"><span class="kucuk soluk">Bu ay</span><b>${ayKayit.length} sayfa</b></div>
     <div style="background:#fff"><span class="kucuk soluk">Seri</span><b>${seri} gün${seri>=3?" 🔥":""}</b></div>
     <div style="background:#fff"><span class="kucuk soluk">Ayın havası</span><b>${enCok?duyguBul(enCok[0]).e:"–"}</b></div>
   </div>

   ${ayKayit.length?`<h3 style="margin:18px 4px 0">${AYLAR[m-1]} sayfaları</h3>`+ayKayit.map(k=>{const g=D.gunluk[k],du=g.duygu?duyguBul(g.duygu):null;
     return `<button class="sayfa" data-gunluk-ac="${k}"><div class="ust-bilgi"><b>${buyukBas(trTarih(k,true))}</b><span style="font-size:22px">${du?du.e:""}</span></div>
       ${g.metin?`<p>${kac(g.metin)}</p>`:""}
       ${(g.sukur||[]).filter(Boolean).length?`<div class="kucuk" style="color:#A9802F;margin-top:6px">✨ ${(g.sukur||[]).filter(Boolean).length} şükran</div>`:""}
       ${g.foto?`<img src="${g.foto}" alt="" style="width:100%;max-height:160px;object-fit:cover;border-radius:12px;margin-top:8px">`:""}</button>`}).join("")
    :`<div class="kart" style="text-align:center"><p class="soluk">Bu ay henüz sayfa yok. İlk satırı yazmak her zaman en güzelidir.</p></div>`}
  </main>`;
}
function gunlukDolu(g){return !!(g&&(g.metin||g.duygu||(g.sukur||[]).some(Boolean)||g.foto))}
function pGunluk(t,onDuygu){
  if(t>bugun())return;
  const g=Object.assign({duygu:"",metin:"",sukur:["","",""],foto:""},D.gunluk[t]||{});
  if(onDuygu)g.duygu=onDuygu;
  const ipucu=YAZI_IPUCU[Math.floor(new Date(t+"T00:00")/864e5)%YAZI_IPUCU.length];
  const p=pencere(`<div class="etiket" style="margin-top:4px">${t===bugun()?"Bugün":"Geçmiş bir sayfa"}</div>
    <h2>${buyukBas(trTarih(t,true))}</h2>
    <label>Bugün nasıl hissediyorsun?</label>
    <div class="duygular">${DUYGULAR.map(d=>`<button class="duygu ${g.duygu===d.k?"aktif":""}" data-g-duygu="${d.k}"><span class="e">${d.e}</span>${d.a}</button>`).join("")}</div>
    <label>Sevgili günlük…</label>
    <textarea id="gYazi" class="yazi-alani" maxlength="10000" placeholder="${ipucu}">${kac(g.metin)}</textarea>
    <label>Bugün şükran duyduğum üç şey</label>
    ${[0,1,2].map(i=>`<input class="g-sukur" style="margin-top:6px" maxlength="120" value="${kac(g.sukur[i]||"")}" placeholder="${["ör. sabah kahvemin kokusu","ör. Şerife'nin mesajı","ör. kendime ayırdığım yarım saat"][i]}">`).join("")}
    <label>Günün fotoğrafı (isteğe bağlı)</label>
    <div id="gFotoAlan">${g.foto?`<img src="${g.foto}" alt="" style="width:100%;border-radius:14px;max-height:220px;object-fit:cover">`:""}</div>
    <div class="satir" style="margin-top:6px"><label class="btn ince ikincil" style="margin:0;color:#B4513C">${g.foto?"Fotoğrafı değiştir":"📷 Fotoğraf ekle"}<input type="file" accept="image/*" id="gFoto" hidden></label>
      ${g.foto?`<button class="btn ince ikincil" id="gFotoSil">Kaldır</button>`:""}</div>
    <button class="btn tam" style="margin-top:18px" id="gKaydet">Sayfayı kaydet</button>
    ${gunlukDolu(D.gunluk[t])?`<button class="btn ikincil tam" style="margin-top:8px" id="gSil">Bu sayfayı sil</button>`:""}
    <p class="kucuk soluk" style="margin-top:12px;text-align:center">🔒 Yazdıkların sadece bu telefonda kalır.</p>`,
    ()=>{const y=p.querySelector("#gYazi").value.trim();return y===(g.metin||"")||confirm("Yazdıkların kaydedilmedi. Kaydetmeden çıkılsın mı?")});
  p.classList.add("gizli-icerik");
  gunlukTaslakKaydet=()=>{if(!document.body.contains(p))return;const y={...g,metin:p.querySelector("#gYazi").value.trim(),sukur:[...p.querySelectorAll(".g-sukur")].map(i=>i.value.trim())};
    if(gunlukDolu(y)){D.gunluk[t]=y;kaydet()}};
  p.querySelectorAll("[data-g-duygu]").forEach(b=>b.onclick=()=>{g.duygu=g.duygu===b.dataset.gDuygu?"":b.dataset.gDuygu;
    p.querySelectorAll("[data-g-duygu]").forEach(x=>x.classList.toggle("aktif",x.dataset.gDuygu===g.duygu))});
  p.querySelector("#gFoto").onchange=async e=>{const f=e.target.files[0];if(!f)return;
    try{g.foto=await fotoKucult(f);p.querySelector("#gFotoAlan").innerHTML=`<img src="${g.foto}" alt="" style="width:100%;border-radius:14px;max-height:220px;object-fit:cover">`}catch(_){tost("Fotoğraf yüklenemedi")}};
  const fs=p.querySelector("#gFotoSil");if(fs)fs.onclick=()=>{g.foto="";p.querySelector("#gFotoAlan").innerHTML="";fs.remove()};
  p.querySelector("#gKaydet").onclick=()=>{
    g.metin=p.querySelector("#gYazi").value.trim();g.sukur=[...p.querySelectorAll(".g-sukur")].map(i=>i.value.trim());g.guncelleme=new Date().toISOString();
    if(!gunlukDolu(g))return tost("Önce bir şeyler yaz ya da bir duygu seç");
    D.gunluk[t]=g;kaydet();p.remove();ciz();tost(t===bugun()?"Bugünün sayfası kaydedildi ✎":"Sayfa kaydedildi");
  };
  const s=p.querySelector("#gSil");if(s)s.onclick=()=>{if(confirm("Bu sayfa kalıcı olarak silinsin mi?")){delete D.gunluk[t];kaydet();p.remove();ciz()}};
}

/* ---- KÖŞEM ---- */
let kosemDuzen=false;
function guvenliUrl(u){
  u=String(u||"").trim();if(!u)return null;
  if(!/^[a-z][a-z0-9+.-]*:/i.test(u))u="https://"+u;
  try{const x=new URL(u);return (x.protocol==="https:"||x.protocol==="http:")&&x.hostname.includes(".")?x.href:null}catch(_){return null}
}
/* Android'de ana ekrana kurulu uygulamadan açılan wa.me bağlantısı WhatsApp'ı değil bir web sayfasını açıyor.
   Android'de WhatsApp'ı "whatsapp://" adresiyle (Chrome intent bağlantısı) açarız; WhatsApp yoksa web adresine düşer.
   Bu bağlantılar yalnızca burada, sabit kalıpla üretilir; kullanıcı verisi yalnızca kodlanmış metin/numara olarak girer. */
function androidMu(){return /android/i.test(navigator.userAgent)}
function waIntent(yol,web){return `intent://${yol}#Intent;scheme=whatsapp;S.browser_fallback_url=${encodeURIComponent(web)};end`}
function waKisayol(u){
  if(!androidMu())return null;
  try{const x=new URL(u);if(!/(^|\.)(wa\.me|whatsapp\.com)$/i.test(x.hostname))return null;
    const no=x.hostname.toLowerCase()==="wa.me"?x.pathname.replace(/\D/g,""):"";
    return waIntent(no?"send?phone="+no:"send",u);
  }catch(_){return null}
}
function waMesaj(metin){
  const web="https://wa.me/?text="+encodeURIComponent(metin);
  if(androidMu()){location.href=waIntent("send?text="+encodeURIComponent(metin),web);return}
  window.open(web,"_blank","noopener");
}
function kisayolHTML(k,duzen){
  const ic=`<span class="yuvar" style="background:${kac(k.renk||kitapRenk(k.ad))}">${kac(k.ad.charAt(0).toLocaleUpperCase("tr"))}</span><span class="ad">${kac(k.ad)}</span>`;
  if(duzen)return `<div class="kisayol">${ic}<button class="cikar" data-kisayol-sil="${k.id}" aria-label="${kac(k.ad)} kaldır">×</button></div>`;
  const wa=waKisayol(k.url);
  return wa?`<a class="kisayol" href="${kac(wa)}">${ic}</a>`
    :`<a class="kisayol" href="${kac(k.url)}" target="_blank" rel="noopener noreferrer">${ic}</a>`;
}
function araLink(site,q){
  const e=encodeURIComponent(q);
  return site==="haber"?`https://news.google.com/search?q=${e}&hl=tr&gl=TR&ceid=TR:tr`:`https://www.youtube.com/results?search_query=${e}`;
}
function sKosem(){
  const b=bugun(), tik=D.rutinTik[b]||[];
  const g=gunNo();
  return `${ust("Köşem","Senin dünyan, senin seçimlerin")}
  <main>
   <div class="kart">
     <div class="kart-baslik"><h3>Kısayollarım</h3><button class="cip-sec ${kosemDuzen?"aktif":""}" data-kosem-duzen>${kosemDuzen?"Bitti":"Düzenle"}</button></div>
     <div class="kisayollar">${D.kisayol.map(k=>kisayolHTML(k,kosemDuzen)).join("")}
       <button class="kisayol ekle" data-kisayol-yeni><span class="yuvar">+</span><span class="ad">Ekle</span></button></div>
     <p class="kucuk soluk" style="margin-top:14px">Dokununca telefonundaki uygulama ya da sitesi açılır.</p>
   </div>

   <h2 style="margin:22px 4px 4px">Bugün senin için</h2>
   ${D.ilgiler.length?D.ilgiler.map((ilgi,i)=>{const k=KESIF[ilgi],x=k?k[g%k.length]:null;
     return `<div class="kesif" style="background:${ILGI_RENK[i%ILGI_RENK.length]}">
       <div class="etiket">${kac(ilgi)}${x?(ilgi==="Kitaplar"?" · Günün kitap önerisi":" · Günün kavramı"):""}</div>
       ${x?`<div class="baslik">${x[0]}</div><p>${x[1]}</p>`:`<div class="baslik">Dünyadan ${kac(ilgi.toLocaleLowerCase("tr"))}</div><p class="kucuk">Bugünün en yeni haberleri ve videoları bir dokunuş uzağında.</p>`}
       <div class="link-sira"><a href="${araLink("haber",ilgi)}" target="_blank" rel="noopener noreferrer">📰 Güncel haberler</a>
         <a href="${araLink("video",ilgi)}" target="_blank" rel="noopener noreferrer">▶ Videolar</a>
         ${(ILGI_EK[ilgi]||[]).map(([a,u])=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${a} ↗</a>`).join("")}</div>
     </div>`}).join(""):`<div class="kart"><p class="soluk">Aşağıdan ilgi alanlarını seç; her gün sana göre içerik gelsin.</p></div>`}

   <div class="kart">
     <h3>İlgi alanlarım</h3>
     <p class="kucuk soluk" style="margin:2px 0 10px">Seçtiklerin "Bugün senin için" kısmında görünür.</p>
     <div class="cip-grup">${[...new Set([...ILGI_KATALOG,...D.ilgiler])].map(i=>`<button class="cip-sec ${D.ilgiler.includes(i)?"aktif":""}" data-ilgi="${kac(i)}">${kac(i)}</button>`).join("")}</div>
     <div class="satir" style="margin-top:12px"><input id="ilgiYeni" maxlength="30" placeholder="Başka bir konu: ör. seramik"><button class="btn" data-ilgi-ekle>+</button></div>
   </div>

   <div class="kart">
     <div class="kart-baslik"><h3>Online rutinlerim</h3><span class="cip">${D.rutin.filter(r=>tik.includes(r.id)).length}/${D.rutin.length}</span></div>
     <p class="kucuk soluk" style="margin-bottom:6px">Her gün yapmak istediğin küçük çevrim içi alışkanlıklar: bir podcast, bir meditasyon videosu, bir dil dersi…</p>
     ${D.rutin.map(r=>`<div class="gorev ${tik.includes(r.id)?"bitti":""}">
        <button class="tik ${tik.includes(r.id)?"ok":""}" data-rutin-tik="${r.id}" aria-label="Bugün yaptım">${tik.includes(r.id)?"✓":""}</button>
        <span class="metin">${kac(r.ad)}</span>
        ${r.url?`<a class="saat" style="text-decoration:none" href="${kac(r.url)}" target="_blank" rel="noopener noreferrer">Aç ↗</a>`:""}
        <button class="sil" data-rutin-sil="${r.id}" aria-label="Sil">×</button></div>`).join("")}
     <input id="rutinAd" style="margin-top:12px" maxlength="80" placeholder="ör. 10 dakika meditasyon">
     <div class="satir" style="margin-top:8px"><input id="rutinUrl" placeholder="Link (isteğe bağlı)" inputmode="url"><button class="btn" data-rutin-ekle>+</button></div>
   </div>
   ${oneriKarti()}
  </main>`;
}
function pKisayol(){
  const var_=new Set(D.kisayol.map(k=>k.url));
  const p=pencere(`<h2>Kısayol ekle</h2>
    <p class="kucuk soluk" style="margin:4px 0 14px">Telefonunda olan uygulamaları seç ya da istediğin bir siteyi ekle.</p>
    <div class="kisayollar">${KISAYOL_KATALOG.map((x,i)=>[...x,i]).filter(([,u])=>!var_.has(u)).map(([a,u,r,i])=>`<button class="kisayol" data-katalog="${i}"><span class="yuvar" style="background:${r}">${a.charAt(0)}</span><span class="ad">${a}</span></button>`).join("")}</div>
    <h3 style="margin-top:22px">Kendi kısayolum</h3>
    <label>Adı</label><input id="ksAd" maxlength="20" placeholder="ör. Podcast'im">
    <label>Adresi</label><input id="ksUrl" inputmode="url" placeholder="ör. www.ornek.com">
    <button class="btn tam" style="margin-top:14px" id="ksKaydet">Ekle</button>`);
  p.querySelectorAll("[data-katalog]").forEach(b=>b.onclick=()=>{const [ad,url,renk]=KISAYOL_KATALOG[+b.dataset.katalog];
    D.kisayol.push({id:id(),ad,url,renk});kaydet();p.remove();ciz();tost(ad+" eklendi")});
  p.querySelector("#ksKaydet").onclick=()=>{
    const ad=p.querySelector("#ksAd").value.trim(),url=guvenliUrl(p.querySelector("#ksUrl").value);
    if(!ad)return tost("Bir ad yaz");if(!url)return tost("Adres geçerli görünmüyor");
    D.kisayol.push({id:id(),ad,url});kaydet();p.remove();ciz();tost(ad+" eklendi");
  };
}

/* ---- SOFRA ---- */
function ogunSaat(){const s=new Date().getHours();return s<11?"sabah":s<15?"öğle":s<18?"ara":"akşam"}
function sSofra(){
  const liste=D.yemek.filter(y=>y.tarih===yemekGun);
  const top=Math.round(liste.reduce((t,y)=>t+y.kcal*y.adet,0)), hedef=kaloriHedef(), kalan=hedef-top;
  const yuzde=Math.min(100,top/hedef*100);
  const ogun=ogunSaat(), gl=glutensizMi();
  const hafif=HAFIF.filter(h=>!gl||h.g);
  let oneriler=hafif.filter(h=>h.ogun.includes(ogun)&&h.kcal<=Math.max(kalan,120));
  if(oneriler.length<3)oneriler=hafif.filter(h=>h.kcal<=200);
  const tabaklar=(typeof TABAKLAR!=="undefined"?TABAKLAR:[]).map(([ad,ikon,p])=>{const parca=p.map(([n,a])=>[besinBul(n),a]).filter(x=>x[0]);
    return {ad,ikon,parca,kcal:Math.round(parca.reduce((t,[b,a])=>t+b.kcal*a,0)),g:parca.every(([b])=>b.g)}}).filter(t=>t.parca.length&&(!gl||t.g));
  const benim=D.benimYemek||[];
  const g=gunNo(); oneriler=oneriler.map((o,i)=>[o,(i*7+g)%oneriler.length]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(x=>x[0]);
  const ogunler=["sabah","öğle","ara","akşam"];
  const ogunAd={sabah:"Kahvaltı","öğle":"Öğle",ara:"Ara öğün","akşam":"Akşam"};
  return `${ust("Sofra",yemekGun===bugun()?"Bugün ne yedim?":trTarih(yemekGun,true))}
  <main>
   <div class="kart" style="text-align:center">
     <div class="satir" style="justify-content:space-between">
       <button class="btn ikincil ince" data-yemek-gun="-1">‹</button>
       <div class="halka" style="background:conic-gradient(${kalan<0?"var(--mercan)":"var(--ada)"} ${yuzde*3.6}deg,var(--krem) 0)">
         <div><div><b>${top}</b><span class="kucuk soluk">kcal</span></div></div></div>
       <button class="btn ikincil ince" data-yemek-gun="1" ${yemekGun>=bugun()?"disabled style='opacity:.3'":""}>›</button>
     </div>
     <p style="margin-top:10px">${kalan>=0?`Hedefine <b>${kalan} kcal</b> var`:`Hedefi <b>${-kalan} kcal</b> aştın, yarın yeni bir gün 🌱`}</p>
     <p class="kucuk soluk">Günlük hedef: ${hedef} kcal · Ayarlardan değiştirebilirsin</p>
   </div>

   <div class="kart">
     <h3>Ne yedin?</h3>
     <label>Öğün</label>
     <div class="cip-grup" id="ogunSec">${ogunler.map(o=>`<button class="cip-sec ${o===ogun?"aktif":""}" data-ogun="${o}">${ogunAd[o]}</button>`).join("")}</div>
     <label>Yiyecek ara</label>
     <input id="yemekAra" placeholder="ör. karabuğday, pancar, simit, latte…" autocomplete="off">
     <div id="yemekSonuc"></div>
     ${tabaklar.length?`<label style="margin-top:12px">Hazır tabaklar <span class="kucuk soluk">· tek dokunuşla hepsi eklenir</span></label>
     <div class="tabaklar">${tabaklar.map((t,i)=>`<button data-tabak="${i}">${t.ikon} ${kac(t.ad)}<small>${t.parca.length} parça · ${t.kcal} kcal</small></button>`).join("")}</div>`:""}
     <details style="margin-top:10px" id="ozelDetay"><summary class="kucuk soluk" style="cursor:pointer">Listede yoksa kendin ekle · kaloriyi biz tahmin ederiz</summary>
       <div class="ozel-kutu">
         <label style="margin-top:0">Ne yedin?</label><input id="ozelAd" placeholder="ör. annemin kabak böreği" maxlength="60">
         <label>Ne tür bir şey?</label>
         <select id="ozelTur"><option value="">Seç…</option>${TAHMIN.map(([t],i)=>`<option value="${i}">${t}</option>`).join("")}</select>
         <label>Ne kadar?</label>
         <div class="cip-grup"><button class="cip-sec" data-ozel-boy="0.6">Az</button><button class="cip-sec aktif" data-ozel-boy="1">Normal</button><button class="cip-sec" data-ozel-boy="1.5">Bol</button></div>
         <label>Kalori</label><input id="ozelKcal" type="number" min="0" max="3000" placeholder="türünü seçince dolar">
         <p class="kucuk soluk" id="ozelNot" style="margin-top:4px">Türünü seçince kaloriyi tahmin ederiz. Bir kez eklediğin yiyecek aramada ⭐ ile çıkar.</p>
         <button class="btn ince ada" style="margin-top:8px" data-ozel-yemek>Ekle</button>
       </div>
       ${benim.length?`<div class="etiket" style="margin-top:12px">Benim yiyeceklerim</div>
       ${benim.map((b,i)=>`<div class="liste-oge"><button style="text-align:left;flex:1" data-yemek-ekle="${kac(b.ad)}|${b.kcal}">⭐ ${kac(b.ad)} <span class="soluk kucuk">${b.kcal} kcal</span></button><button class="sil" data-benim-sil="${i}" title="Listemden çıkar">×</button></div>`).join("")}`:""}
     </details>
   </div>

   ${ogunler.map(o=>{const l=liste.filter(y=>y.ogun===o);if(!l.length)return"";
     return `<div class="kart"><div class="kart-baslik"><h3>${ogunAd[o]}</h3><span class="soluk kucuk">${Math.round(l.reduce((t,y)=>t+y.kcal*y.adet,0))} kcal</span></div>
     ${l.map(y=>`<div class="liste-oge"><span style="flex:1">${kac(y.ad)}<div class="kucuk soluk">${Math.round(y.kcal*y.adet)} kcal</div></span><span class="satir">
       <span class="porsiyon"><button data-yemek-adet="${y.id}|-1" aria-label="Azalt">−</button><b>${adetYaz(y.adet)}</b><button data-yemek-adet="${y.id}|1" aria-label="Artır">+</button></span>
       <button class="sil" data-yemek-sil="${y.id}">×</button></span></div>`).join("")}</div>`}).join("")}

   <div class="kart">
     <div class="etiket">Sana hafif öneriler</div>
     ${oneriler.map(o=>`<div class="oneri"><div><b>${o.ad}</b><div class="kucuk soluk">${o.not}</div></div>
       <button class="btn ince ada" data-oneri-ekle="${kac(o.ad)}|${o.kcal}">${o.kcal}</button></div>`).join("")}
     <p class="kucuk soluk" style="margin-top:10px">${(D.su[bugun()]||0)<5?"💧 Su bardağın yarıdan az. Bazen açlık sandığımız şey susuzluktur.":"Kaloriler yaklaşık değerlerdir; bedenini dinlemek her şeyden önemli."}</p>
   </div>
  </main>`;
}

/* ---- YOLCULUK ---- */
function sYol(){
  const ay=YOLCULUK[seciliAy], buAy=new Date().getMonth();
  const cevapSay=Object.keys(D.cevaplar).filter(k=>D.cevaplar[k]).length;
  return `<main>
   <div class="kart"><div class="kart-baslik"><span class="etiket">Yıllık ilerleme</span><span class="kucuk soluk">${cevapSay} / 48 soru</span></div>
     <div class="cubuk"><i style="width:${cevapSay/48*100}%;background:var(--lavanta)"></i></div></div>
   <div class="aylar">${AYLAR.map((a,i)=>`<button class="ay ${i===seciliAy?"aktif":""} ${i===buAy?"bugun":""}" data-ay="${i}">${a.slice(0,3)}<br><span style="font-size:18px">${[0,1,2,3].every(h=>D.cevaplar[i+"-"+h])?"✓":"·"}</span></button>`).join("")}</div>
   <div class="kart" style="border-top:6px solid ${ay.renk}">
     <div class="etiket">${AYLAR[seciliAy]} teması</div>
     <h2 style="margin:6px 0 8px">${ay.tema}</h2>
     <p>${ay.giris}</p>
     <div style="background:var(--gunes-acik);border-radius:16px;padding:14px;margin-top:14px">
       <div class="etiket" style="color:#A9802F">Bu ayın alıştırması</div><p style="margin-top:4px">${ay.alistirma}</p></div>
     ${ay.sorular.map((s,h)=>{const k=seciliAy+"-"+h;return `<div class="soru">
        <div class="no">${h+1}. hafta${seciliAy===buAy&&h===haftaNo()-1?" · bu hafta":""}</div>
        <p>${s}</p>
        <textarea data-cevap="${k}" placeholder="İçinden geldiği gibi yaz…">${kac(D.cevaplar[k]||"")}</textarea>
        <div class="kaydedildi" id="k-${k}">${D.cevaplar[k]?"✓ Kaydedildi":""}</div></div>`}).join("")}
   </div>
  </main>`;
}

/* ---- KİTAPLIK ---- */
let kitapFiltre="okuyorum";
const KITAP_DURUM={okuyorum:"Okuyorum",okunacak:"Okuyacağım",okudum:"Okudum"};
function kitapRenk(ad){const r=["#E9806A","#7FAF95","#4A86A8","#A98FC4","#D9A441","#C46F8E","#5E9C9C"];let h=0;for(const c of String(ad))h=(h*31+c.charCodeAt(0))>>>0;return r[h%r.length]}
function sKitap(){
  const yil=String(new Date().getFullYear());
  const biten=D.kitaplar.filter(k=>k.durum==="okudum"&&(k.bitis||"").startsWith(yil)).length;
  const hedef=D.kitapHedef||12;
  const l=D.kitaplar.filter(k=>k.durum===kitapFiltre).sort((a,b)=>(b.bitis||b.eklendi||"").localeCompare(a.bitis||a.eklendi||""));
  const notSay=D.kitaplar.reduce((t,k)=>t+(k.notlar||[]).length,0);
  return `${ust("Kitaplık",yil+" okuma yolculuğum")}
  <main>
   <div class="kart" style="background:var(--lavanta-acik)">
     <div class="kart-baslik"><h3>${yil} hedefim</h3><button class="cip" style="background:#fff" data-kitap-hedef>${biten} / ${hedef} kitap ✎</button></div>
     <div class="cubuk" style="background:#fff"><i style="width:${Math.min(100,biten/hedef*100)}%;background:var(--lavanta)"></i></div>
     <p class="kucuk" style="margin-top:10px">${biten>=hedef?"Hedefini tamamladın! Kitaplar seninle gurur duyuyor 📚":biten?`Harika gidiyorsun. ${notSay} not biriktirdin.`:"Bir kitap, bir dünya. Okuduklarını ve altını çizdiklerini burada sakla."}</p>
   </div>
   <div class="cip-grup" style="margin:4px 0 2px">${Object.entries(KITAP_DURUM).map(([k,a])=>`<button class="cip-sec ${kitapFiltre===k?"aktif":""}" data-kitap-filtre="${k}">${a} <span class="soluk">${D.kitaplar.filter(x=>x.durum===k).length||""}</span></button>`).join("")}</div>
   <button class="btn tam" style="margin-top:12px;background:var(--lavanta)" data-kitap-yeni>+ Kitap ekle</button>
   ${l.length?l.map(k=>`<button class="kitap" data-kitap-ac="${k.id}">
      <div class="sirt" style="background:${kitapRenk(k.ad)}">${kac(k.ad.charAt(0))}</div>
      <div class="bilgi"><h3>${kac(k.ad)}</h3><div class="kucuk soluk">${kac(k.yazar)}${k.kulup?" · 📖 Kitap kulübü":""}</div>
        ${k.durum==="okuyorum"&&k.sayfa?`<div class="cubuk" style="height:8px;margin-top:8px"><i style="width:${Math.min(100,(k.okunan||0)/k.sayfa*100)}%;background:var(--lavanta)"></i></div>`:""}
        ${k.durum==="okudum"&&k.puan?`<div style="color:var(--mercan);margin-top:4px">${"♥".repeat(k.puan)}</div>`:""}
        <div class="kucuk" style="margin-top:4px;color:#7D62A0">${(k.notlar||[]).length?`✎ ${(k.notlar||[]).length} not`:""}</div>
      </div></button>`).join("")
    :`<div class="kart" style="text-align:center"><p class="soluk">${kitapFiltre==="okuyorum"?"Şu an okuduğun kitabı ekle.":kitapFiltre==="okunacak"?"Okumak istediğin kitapları buraya biriktir.":"Bitirdiğin kitaplar burada rafa dizilecek."}</p></div>`}
  </main>`;
}
function pKitapYeni(){
  const p=pencere(`<h2>Kitap ekle</h2>
    <label>Kitabın adı</label><input id="kbAd" maxlength="100" placeholder="ör. Kürk Mantolu Madonna">
    <label>Yazarı</label><input id="kbYazar" maxlength="80" placeholder="ör. Sabahattin Ali">
    <label>Durum</label><div class="cip-grup">${Object.entries(KITAP_DURUM).map(([k,a])=>`<button class="cip-sec ${k===kitapFiltre?"aktif":""}" data-kb-durum="${k}">${a}</button>`).join("")}</div>
    <label>Sayfa sayısı (isteğe bağlı)</label><input id="kbSayfa" type="number" min="1" inputmode="numeric">
    <label style="display:flex;gap:10px;align-items:center;margin-top:14px;color:var(--murekkep)"><input type="checkbox" id="kbKulup" style="width:22px;height:22px"> Kitap kulübü kitabı</label>
    <button class="btn tam" style="margin-top:16px;background:var(--lavanta)" id="kbKaydet">Kitaplığıma ekle</button>`);
  let durum=kitapFiltre;
  p.querySelectorAll("[data-kb-durum]").forEach(b=>b.onclick=()=>{durum=b.dataset.kbDurum;p.querySelectorAll("[data-kb-durum]").forEach(x=>x.classList.toggle("aktif",x===b))});
  p.querySelector("#kbKaydet").onclick=()=>{
    const ad=p.querySelector("#kbAd").value.trim();if(!ad)return tost("Kitabın adını yaz");
    const k={id:id(),ad,yazar:p.querySelector("#kbYazar").value.trim(),durum,sayfa:+p.querySelector("#kbSayfa").value||0,okunan:0,
      kulup:p.querySelector("#kbKulup").checked,puan:0,eklendi:bugun(),notlar:[]};
    if(durum==="okuyorum")k.baslangic=bugun();if(durum==="okudum")k.bitis=bugun();
    D.kitaplar.push(k);kitapFiltre=durum;kaydet();p.remove();ciz();tost("Rafına eklendi 📚");
  };
}
function notMetni(k,n){return (n.tur==="alinti"?"“"+n.metin+"”":n.metin)+"\n— "+k.ad+(k.yazar?", "+k.yazar:"")+(n.sayfa?" (s. "+n.sayfa+")":"")}
async function kopyala(m){try{await navigator.clipboard.writeText(m);tost("Kopyalandı. 1000Kitap'ta yapıştırabilirsin")}catch(_){prompt("Kopyala:",m)}}
function pKitap(kid){
  const k=D.kitaplar.find(x=>x.id===kid);if(!k)return;
  let notTur="alinti";
  const p=pencere("<div id='kbIc'></div>");
  const ic=()=>{const notlar=[...(k.notlar||[])].sort((a,b)=>(b.tarih||"").localeCompare(a.tarih||""));
   p.querySelector("#kbIc").innerHTML=`
    <div class="satir" style="gap:14px;margin-top:6px"><div class="sirt" style="background:${kitapRenk(k.ad)}">${kac(k.ad.charAt(0))}</div>
      <div><h2>${kac(k.ad)}</h2><div class="soluk">${kac(k.yazar)}</div></div></div>
    <div class="cip-grup" style="margin-top:14px">${Object.entries(KITAP_DURUM).map(([d,a])=>`<button class="cip-sec ${k.durum===d?"aktif":""}" data-k-durum="${d}">${a}</button>`).join("")}</div>
    ${k.durum==="okuyorum"?`<label>Kaçıncı sayfadasın?</label><div class="satir"><input id="kOkunan" type="number" min="0" value="${k.okunan||""}" inputmode="numeric">
      <span class="soluk" style="white-space:nowrap">/ <input id="kSayfa" type="number" min="1" value="${k.sayfa||""}" placeholder="toplam" style="width:96px;display:inline-block"></span>
      <button class="btn ince" style="background:var(--lavanta)" data-k-sayfa>✓</button></div>`:""}
    ${k.durum==="okudum"?`<label>Puanım</label><div>${[1,2,3,4,5].map(n=>`<button class="kalp ${n<=(k.puan||0)?"on":""}" data-k-puan="${n}">♥</button>`).join("")}</div>`:""}

    <h3 style="margin-top:22px">Notlarım ve altını çizdiklerim</h3>
    <div class="kart" style="margin-top:10px">
      <div class="cip-grup"><button class="cip-sec ${notTur==="alinti"?"aktif":""}" data-k-tur="alinti">❝ Alıntı</button><button class="cip-sec ${notTur==="dusunce"?"aktif":""}" data-k-tur="dusunce">✎ Düşüncem</button></div>
      <textarea id="kNot" style="margin-top:10px" maxlength="2000" placeholder="${notTur==="alinti"?"Altını çizdiğin cümleyi yaz…":"Bu kitap sende ne uyandırdı?"}"></textarea>
      <div class="satir" style="margin-top:8px"><input id="kNotSayfa" type="number" min="1" placeholder="Sayfa (isteğe bağlı)" inputmode="numeric"><button class="btn" style="background:var(--lavanta)" data-k-not-ekle>Kaydet</button></div>
    </div>
    ${notlar.length?notlar.map(n=>`<div class="not-kart ${n.tur==="alinti"?"alinti":""}">${n.tur==="alinti"?"“"+kac(n.metin)+"”":kac(n.metin)}
      <div class="alt"><span class="kucuk soluk">${n.sayfa?"s. "+n.sayfa+" · ":""}${trTarih(n.tarih)}</span>
        <span class="satir"><button class="btn ince ikincil" data-k-not-kopyala="${n.id}">Kopyala</button><button class="sil" data-k-not-sil="${n.id}">×</button></span></div></div>`).join("")
      :`<p class="kucuk soluk">Henüz not yok. Seni durduran bir cümle, aklına gelen bir düşünce… hepsi burada kalsın.</p>`}

    <div class="kart" style="background:var(--gunes-acik);margin-top:18px">
      <div class="etiket" style="color:#A9802F">1000Kitap'ta paylaşmak için</div>
      <p class="kucuk" style="margin-top:4px">Notun yanındaki <b>Kopyala</b>'ya dokun, sonra 1000Kitap'ı açıp kitabın sayfasına yapıştır.</p>
      <a class="btn ince" style="margin-top:10px;background:var(--gunes);color:#5C4313;text-decoration:none" href="https://1000kitap.com" target="_blank" rel="noopener">1000Kitap'ı aç ↗</a>
    </div>
    <button class="btn ikincil tam" style="margin-top:16px" data-k-sil>Kitabı kitaplığımdan çıkar</button>`};
  ic();
  p.addEventListener("click",async e=>{
    const t=e.target.closest("button");if(!t)return;const d=t.dataset;
    if(d.kDurum){k.durum=d.kDurum;if(d.kDurum==="okuyorum"&&!k.baslangic)k.baslangic=bugun();
      if(d.kDurum==="okudum"){k.bitis=bugun();if(k.sayfa)k.okunan=k.sayfa;tost("Bir kitap daha bitti, tebrikler! 🎉")}
      kitapFiltre=k.durum;kaydet();ic();ciz()}
    else if(d.kSayfa!==undefined){k.okunan=Math.max(0,+p.querySelector("#kOkunan").value||0);k.sayfa=+p.querySelector("#kSayfa").value||k.sayfa;
      if(k.sayfa&&k.okunan>=k.sayfa){k.okunan=k.sayfa;k.durum="okudum";k.bitis=bugun();kitapFiltre="okudum";tost("Son sayfa! Kitabı bitirdin 🎉")}else tost("Kaydedildi");
      kaydet();ic();ciz()}
    else if(d.kPuan){k.puan=+d.kPuan;kaydet();ic();ciz()}
    else if(d.kTur){notTur=d.kTur;const m=p.querySelector("#kNot").value;ic();p.querySelector("#kNot").value=m}
    else if(d.kNotEkle!==undefined){const m=p.querySelector("#kNot").value.trim();if(!m)return tost("Önce notunu yaz");
      (k.notlar=k.notlar||[]).push({id:id(),tur:notTur,metin:m,sayfa:+p.querySelector("#kNotSayfa").value||0,tarih:bugun()});kaydet();ic();ciz();tost("Not kaydedildi ✎")}
    else if(d.kNotKopyala){const n=k.notlar.find(x=>x.id===d.kNotKopyala);if(n)kopyala(notMetni(k,n))}
    else if(d.kNotSil){if(confirm("Bu not silinsin mi?")){k.notlar=k.notlar.filter(x=>x.id!==d.kNotSil);kaydet();ic();ciz()}}
    else if(d.kSil!==undefined){if(confirm("“"+k.ad+"” ve tüm notları silinsin mi?")){D.kitaplar=D.kitaplar.filter(x=>x.id!==k.id);kaydet();p.remove();ciz()}}
  });
}

/* ---- CÜZDAN ---- */
function sCuzdan(){
  const l=D.para.filter(p=>p.tarih.startsWith(paraAy)).sort((a,b)=>b.tarih.localeCompare(a.tarih));
  const gelir=l.filter(p=>p.tur==="gelir").reduce((t,p)=>t+p.tutar,0);
  const gider=l.filter(p=>p.tur==="gider").reduce((t,p)=>t+p.tutar,0);
  const kat={};l.filter(p=>p.tur==="gider").forEach(p=>kat[p.kategori]=(kat[p.kategori]||0)+p.tutar);
  const katS=Object.entries(kat).sort((a,b)=>b[1]-a[1]);
  const [y,m]=paraAy.split("-").map(Number);
  const K=D.kumbara, kYuzde=K.hedef?Math.min(100,K.biriken/K.hedef*100):0;
  const oneri=BIRIKIM_ONERI[gunNo()%BIRIKIM_ONERI.length];
  const oran=gelir?Math.round((gelir-gider)/gelir*100):0;
  return `${ust("Cüzdan",AYLAR[m-1]+" "+y)}
  <main>
   <div class="kart">
     <div class="satir" style="justify-content:space-between;margin-bottom:12px">
       <button class="btn ikincil ince" data-para-ay="-1">‹</button><b>${AYLAR[m-1]} ${y}</b><button class="btn ikincil ince" data-para-ay="1">›</button></div>
     <div class="ozet3">
       <div><span class="kucuk soluk">Gelir</span><b class="arti">${tl(gelir)}</b></div>
       <div><span class="kucuk soluk">Gider</span><b class="eksi">${tl(gider)}</b></div>
       <div><span class="kucuk soluk">Kalan</span><b class="${gelir-gider>=0?"arti":"eksi"}">${tl(gelir-gider)}</b></div>
     </div>
     ${gelir?`<p class="kucuk" style="margin-top:12px;text-align:center">${oran>=20?`Gelirinin <b>%${oran}</b>'i kaldı. Çok güzel gidiyorsun 🌱`:oran>=0?`Gelirinin <b>%${oran}</b>'i kaldı. Hedef %20 olabilir.`:"Bu ay gider geliri geçti. Bir nefes al, birlikte bakalım."}</p>`:""}
     <button class="btn tam" style="margin-top:14px" data-ac="para">+ Gelir / gider ekle</button>
   </div>

   ${katS.length?`<div class="kart"><h3 style="margin-bottom:8px">Nereye gitti?</h3>
     ${katS.map(([k,v])=>`<div style="margin:10px 0"><div class="satir" style="justify-content:space-between"><span>${kac(k)}</span><span class="kucuk"><b>${tl(v)}</b> · %${Math.round(v/gider*100)}</span></div>
       <div class="cubuk" style="height:8px;margin-top:4px"><i style="width:${v/gider*100}%;background:var(--mercan)"></i></div></div>`).join("")}</div>`:""}

   <div class="kart" style="background:var(--gunes-acik)">
     <div class="kart-baslik"><h3>🐷 Kumbaram</h3><button class="btn ince" style="background:var(--gunes);color:#5C4313" data-ac="kumbara">${K.hedef?"Güncelle":"Hedef koy"}</button></div>
     ${K.hedef?`<p><b>${kac(K.ad)}</b></p><div class="cubuk" style="margin:8px 0;background:#fff"><i style="width:${kYuzde}%;background:var(--gunes)"></i></div>
       <p class="kucuk">${tl(K.biriken)} / ${tl(K.hedef)} · %${Math.round(kYuzde)}</p>`:`<p class="kucuk soluk">Bir hayalin için hedef koy: tatil, kurs, yeni bir şey…</p>`}
   </div>

   <div class="kart"><div class="etiket">Günün birikim fikri</div><h3 style="margin:6px 0">${oneri.b}</h3><p>${oneri.m}</p></div>

   <div class="kart"><h3 style="margin-bottom:6px">Hareketler</h3>
     ${l.length?l.map(p=>`<div class="liste-oge"><div><div>${kac(p.aciklama||p.kategori)}</div><div class="kucuk soluk">${trTarih(p.tarih)} · ${kac(p.kategori)}</div></div>
       <span class="satir"><b class="${p.tur==="gelir"?"arti":"eksi"}">${p.tur==="gelir"?"+":"−"}${tl(p.tutar)}</b><button class="sil" data-para-sil="${p.id}">×</button></span></div>`).join("")
      :`<p class="soluk kucuk">Bu ay henüz kayıt yok.</p>`}
   </div>
  </main>`;
}

/* ---- AJANDA ---- */
let ajandaSekme="etkinlik";
function sAjanda(){
  const ma=ayAnahtar(new Date());
  const buAyGitti=D.etkinlik.filter(e=>e.durum==="gitti"&&e.tarih.startsWith(ma)).length;
  const hedef=2;
  const plan=D.etkinlik.filter(e=>e.durum!=="gitti").sort((a,b)=>a.tarih.localeCompare(b.tarih));
  const gitti=D.etkinlik.filter(e=>e.durum==="gitti").sort((a,b)=>b.tarih.localeCompare(a.tarih));
  const fotolar=[...D.anilar.map(a=>({...a,tip:"ani"})),...D.etkinlik.filter(e=>e.foto).map(e=>({id:e.id,foto:e.foto,not:e.ad,tarih:e.tarih,tip:"etk"}))].sort((a,b)=>b.tarih.localeCompare(a.tarih));
  return `${ust("Ajanda","Kültür, sanat ve anılar")}
  <main>
   <div class="kart" style="background:var(--ege-acik)">
     <div class="kart-baslik"><h3>${AYLAR[new Date().getMonth()]} hedefim</h3><span class="cip" style="background:#fff">${buAyGitti} / ${hedef}</span></div>
     <div class="satir" style="gap:10px">${Array.from({length:hedef},(_,i)=>`<div style="flex:1;height:54px;border-radius:14px;display:grid;place-items:center;font-size:24px;background:${i<buAyGitti?"var(--ege)":"#fff"};color:#fff">${i<buAyGitti?"★":""}</div>`).join("")}</div>
     <p class="kucuk" style="margin-top:10px">${buAyGitti>=hedef?"Bu ayın kültür hedefi tamam! Ruhun bayram ediyor 🎭":"Her ay 1–2 etkinlik: ruhuna iyi gelen bir randevu."}</p>
   </div>
   <div class="cip-grup" style="margin:4px 0 2px">
     <button class="cip-sec ${ajandaSekme==="etkinlik"?"aktif":""}" data-ajanda="etkinlik">Etkinlikler</button>
     <button class="cip-sec ${ajandaSekme==="ani"?"aktif":""}" data-ajanda="ani">Anı kutusu</button>
     <button class="cip-sec ${ajandaSekme==="kaynak"?"aktif":""}" data-ajanda="kaynak">Kaynaklar</button>
   </div>
   ${ajandaSekme==="etkinlik"?`
     <button class="btn tam" style="margin-top:12px" data-ac="etkinlik">+ Etkinlik ekle</button>
     ${plan.length?`<h3 style="margin:18px 4px 0">Yaklaşanlar</h3>${plan.map(e=>etkKart(e)).join("")}`:""}
     ${gitti.length?`<h3 style="margin:18px 4px 0">Gittiklerim</h3>${gitti.map(e=>etkKart(e)).join("")}`:""}
     ${!plan.length&&!gitti.length?`<div class="kart" style="text-align:center"><p class="soluk">Henüz etkinlik yok. Bu ay bir konser, bir sergi ya da bir oyun seç ve ajandana yaz.</p></div>`:""}
   `:ajandaSekme==="ani"?`
     <label class="btn tam" style="margin-top:12px;color:#fff">+ Fotoğraf ekle<input type="file" accept="image/*" id="aniFoto" hidden></label>
     <div class="kart">${fotolar.length?`<div class="foto-izgara">${fotolar.map(f=>`<img src="${f.foto}" alt="${kac(f.not)}" data-foto-ac="${f.tip}|${f.id}">`).join("")}</div>`
       :`<p class="soluk" style="text-align:center">Güzel anlarını buraya biriktir: bir sofra, bir manzara, bir gülüş.</p>`}</div>
   `:`
     <div class="kart"><p class="kucuk soluk" style="margin-bottom:6px">İzmir'deki etkinlikleri buralardan takip edebilir, beğendiğini ajandana ekleyebilirsin.</p>
     ${KAYNAKLAR.map(([a,u])=>`<a class="kaynak" href="${u}" target="_blank" rel="noopener">${a}<span>↗</span></a>`).join("")}</div>
   `}
  </main>`;
}
function etkKart(e){
  const g=e.durum==="gitti";
  return `<div class="etkinlik ${g?"gitti":""}">
    <div class="satir" style="justify-content:space-between"><span class="cip" style="background:${g?"var(--ada-acik)":"var(--ege-acik)"}">${kac(e.tur)}</span>
      <button class="sil" data-etk-sil="${e.id}">×</button></div>
    <h3 style="margin:8px 0 2px">${kac(e.ad)}</h3>
    <div class="kucuk soluk">${trTarih(e.tarih,true)}${e.saat?" · "+kac(e.saat):""}${e.yer?" · "+kac(e.yer):""}</div>
    ${e.kiminle?`<div class="kucuk" style="margin-top:4px">👭 ${kac(e.kiminle)}</div>`:""}
    ${g?`<div style="margin-top:8px">${[1,2,3,4,5].map(n=>`<button class="kalp ${n<=(e.puan||0)?"on":""}" data-puan="${e.id}|${n}">♥</button>`).join("")}</div>
      ${e.not?`<p style="margin-top:6px;font-style:italic">“${kac(e.not)}”</p>`:""}
      ${e.foto?`<img src="${e.foto}" alt="">`:""}
      <div class="satir" style="margin-top:10px;flex-wrap:wrap"><button class="btn ince ikincil" data-ac="etk-not|${e.id}">${e.not?"Notu düzenle":"Not yaz"}</button>
      <label class="btn ince ikincil">${e.foto?"Fotoğrafı değiştir":"Fotoğraf ekle"}<input type="file" accept="image/*" data-etk-foto="${e.id}" hidden></label></div>`
     :`<div class="satir" style="margin-top:10px;flex-wrap:wrap"><button class="btn ince ada" data-etk-gitti="${e.id}">✓ Gittim</button>
       <button class="btn ince ikincil" data-etk-paylas="${e.id}">Kızlara haber ver</button></div>`}
  </div>`;
}

/* ============ PENCERELER ============ */
function pencere(icerik,kapanabilir){
  const p=document.createElement("div");p.className="perde";p.innerHTML=`<div class="pencere"><button class="kapat" data-kapat>×</button>${icerik}</div>`;
  p.addEventListener("click",e=>{if((e.target===p||e.target.closest("[data-kapat]"))&&(!kapanabilir||kapanabilir()))p.remove()});
  document.body.appendChild(p);return p;
}
function pAyarlar(){
  const P=D.profil;
  const p=pencere(`<h2>Ayarlar</h2>
   <label>Adım</label><input id="aAd" value="${kac(P.ad)}" maxlength="30">
   <div class="ikili"><div><label>Günlük kalori hedefi</label><input id="aKcal" type="number" min="1000" max="4000" value="${kaloriHedef()}"></div>
   <div><label>Günlük su (bardak)</label><input id="aSu" type="number" min="4" max="15" value="${suHedef()}"></div></div>
   <label>Saat 10 ikramım</label>
   <div class="cip-grup"><button class="cip-sec ${icecek()==="kahve"?"aktif":""}" data-a-icecek="kahve">☕ Kahve</button><button class="cip-sec ${icecek()==="cay"?"aktif":""}" data-a-icecek="cay">🫖 Çay</button></div>
   <label>Beslenmem</label>
   <div class="cip-grup"><button class="cip-sec ${P.glutensiz?"aktif":""}" data-a-glutensiz>🌾 Glutensiz besleniyorum</button></div>
   <p class="kucuk soluk" style="margin-top:4px">Açarsan Sofra'da glutensiz besinler öne çıkar, öneriler ve hazır tabaklar glutensiz olur.</p>
   <h3 style="margin-top:24px">🎨 Kendime 10 dakika</h3>
   <div class="ikili"><div><label>Hatırlatma saati</label><input id="aMSaat" type="time" value="${kac(D.mandalaSaat)}"></div><div></div></div>
   <p class="kucuk soluk" style="margin-top:4px">Boş bırakırsan hatırlatmaz. O gün mandalanı bitirdiysen de rahatsız etmez.</p>
   <label>Benim müziğim (isteğe bağlı)</label><input id="aMuzik" type="url" inputmode="url" placeholder="YouTube ya da Spotify bağlantısı" value="${kac(D.muzikUrl)}">
   <p class="kucuk soluk" style="margin-top:4px">Uygulamanın kendi handpan sesi internetsiz çalışır. Sevdiğin bir müzik varsa bağlantısını buraya ya da boyama ekranındaki "🎵 Müziğim" düğmesinden ekle.</p>
   <p class="kucuk soluk" style="margin-top:6px">Kalori ihtiyacı kişiden kişiye değişir. Emin değilsen bir diyetisyene danışabilirsin.</p>
   <button class="btn tam" style="margin-top:14px" id="aKaydet">Kaydet</button>
   <h3 style="margin-top:24px">Hatırlatmalar</h3>
   <p class="kucuk soluk">Görev saatin geldiğinde ve gün içinde su için hatırlatır. Görev ve su hatırlatmaları uygulama açıkken ya da arka planda dururken gelir. Android'de kurulu uygulamaya sabah günaydın bildirimi de gelebilir.</p>
   <button class="btn ege tam" style="margin-top:8px" id="aBildirim">${"Notification" in window&&Notification.permission==="granted"?"Bildirimler açık ✓":"Bildirimlere izin ver"}</button>
   ${kuruluMu()?"":`<button class="btn ikincil tam" style="margin-top:8px" id="aKurulum">📲 Telefonuna kurma rehberi</button>`}
   <h3 style="margin-top:24px">Defterim şifresi</h3>
   <p class="kucuk soluk">${D.kilit?"Defterin şifreli 🔒 Uygulamadan çıkınca kendiliğinden kilitlenir.":"Günlüğünü ve yolculuk cevaplarını 4 haneli bir şifreyle koru."}</p>
   ${D.kilit?`<div class="ikili" style="margin-top:8px"><button class="btn ikincil" id="aSifreDegis">Değiştir</button><button class="btn ikincil" id="aSifreKaldir">Kaldır</button></div>`
     :`<button class="btn tam" style="margin-top:8px;background:var(--lavanta)" id="aSifreKoy">🔒 Şifre koy</button>`}
   ${oneriGonderilebilir()?`<h3 style="margin-top:24px">Öneri</h3>
   <p class="kucuk soluk">Yeni bir bölüm ya da düzeltme mi istiyorsun? WhatsApp'ta hazır bir mesaj açılır, Özlem'i ya da grubu seçip gönderirsin.</p>
   <button class="btn tam" style="margin-top:8px;background:var(--gunes);color:#5C4313" data-oneri-gonder>💡 Özlem'e öneri gönder</button>`:""}
   <h3 style="margin-top:24px">Yedek</h3>
   <p class="kucuk">Her şey sadece bu telefonda saklanır. <b>⚠️ Uygulamayı ana ekrandan silersen kayıtların da silinir.</b> Haftada bir yedeğini kendine gönder.</p>
   <p class="kucuk soluk" style="margin-top:6px">${D.sonYedek?`Son yedeğin: ${trTarih(D.sonYedek,true)}`:"Henüz hiç yedek almadın."} Yedek dosyası şifresizdir ve günlüğünü de içerir; sadece kendine (WhatsApp'ta kendi numarana, Drive'a ya da iCloud'a) gönder.</p>
   <button class="btn tam" style="margin-top:10px" id="aYedekAl">💾 Yedeğimi gönder</button>
   <label class="btn ikincil tam" style="justify-content:center;margin-top:8px">Yedekten geri yükle<input type="file" accept="application/json,text/plain,.json,.txt" id="aYedekYukle" hidden></label>
   <button class="kucuk" style="margin-top:10px;color:var(--mercan);font-weight:700;width:100%" id="aYedekRehber">Nasıl yapılır? ›</button>`);
  p.querySelector("#aKaydet").onclick=()=>{
    P.ad=p.querySelector("#aAd").value.trim()||P.ad;
    P.kalori=Math.min(4000,Math.max(1000,+p.querySelector("#aKcal").value||1800));
    P.suHedef=Math.min(15,Math.max(4,+p.querySelector("#aSu").value||10));
    const ic=p.querySelector("[data-a-icecek].aktif");if(ic)P.icecek=ic.dataset.aIcecek;
    if(p.querySelector("[data-a-glutensiz]").classList.contains("aktif"))P.glutensiz=true;else delete P.glutensiz;
    const ms=p.querySelector("#aMSaat").value;D.mandalaSaat=/^\d{2}:\d{2}$/.test(ms)?ms:"";
    const mu=p.querySelector("#aMuzik").value.trim();
    if(mu&&!guvenliUrl(mu)){tost("Müzik bağlantısı https:// ile başlamalı");return}
    D.muzikUrl=mu?guvenliUrl(mu):"";
    hatirlaticiKur();
    kaydet();p.remove();ciz();tost("Kaydedildi");
  };
  p.querySelector("#aBildirim").onclick=async()=>{
    if(!("Notification" in window))return tost("Bu tarayıcı bildirim desteklemiyor");
    const r=await Notification.requestPermission();
    if(r==="granted"){tost("Bildirimler açıldı");hatirlaticiKur();sabahSelamiKur();p.remove()}else tost("İzin verilmedi");
  };
  p.querySelectorAll("[data-a-icecek]").forEach(b=>b.onclick=()=>p.querySelectorAll("[data-a-icecek]").forEach(x=>x.classList.toggle("aktif",x===b)));
  p.querySelector("[data-a-glutensiz]").onclick=e=>e.currentTarget.classList.toggle("aktif");
  const ak=p.querySelector("#aKurulum");if(ak)ak.onclick=()=>{p.remove();if(kurulumIstegi)kurulumIstegi.prompt();else pKurulum()};
  const sk=p.querySelector("#aSifreKoy");if(sk)sk.onclick=()=>{p.remove();sifreKoy()};
  const sd=p.querySelector("#aSifreDegis");if(sd)sd.onclick=()=>{p.remove();
    pinGir({baslik:"Mevcut şifre",alt:"Önce şu anki şifreni gir",dogrula:pinDogruMu,tamam:()=>sifreKoy()})};
  const sr=p.querySelector("#aSifreKaldir");if(sr)sr.onclick=()=>{p.remove();
    pinGir({baslik:"Şifreyi kaldır",alt:"Onaylamak için şifreni gir",dogrula:pinDogruMu,tamam:()=>{D.kilit=null;defterAcik=false;kaydet();ciz();tost("Şifre kaldırıldı")}})};
  p.querySelector("#aYedekAl").onclick=()=>{p.remove();yedekVer()};
  p.querySelector("#aYedekRehber").onclick=()=>{p.remove();pYedekRehber()};
  p.querySelector("#aYedekYukle").onchange=e=>{
    const f=e.target.files[0];if(!f)return;e.target.value="";kilidiAc(()=>yedekOku(f,v=>{
      if(!confirm("Bu telefondaki kayıtların yerine yedektekiler gelecek. Emin misin?"))return;
      D=veriTemizle(v);defterAcik=false;kaydet();p.remove();ciz();hatirlaticiKur();tost("Yedek yüklendi 💛")}));
  };
}
/* ---- YEDEK ----
   Kayıtlar yalnızca bu telefonda. Ana ekrandaki simge silinirse telefon kayıtları da siler;
   bu yüzden yedeği paylaşım penceresiyle telefonun DIŞINA (kendine WhatsApp, Drive, iCloud) göndertiyoruz.
   Android Chrome .json paylaşmaya izin vermediği için dosya .txt; içi yine JSON. */
function gunFark(a,b){return Math.round((new Date(b+"T00:00")-new Date(a+"T00:00"))/864e5)}
function yedekGerekli(){
  if(!D.profil)return false;const b=bugun();
  if(D.yedekErtele&&gunFark(D.yedekErtele,b)<2)return false;
  if(D.sonYedek)return gunFark(D.sonYedek,b)>=7;
  return gunFark(D.profil.baslangic||b,b)>=2;
}
function yedekVer(){
  kilidiAc(async()=>{
    const ad="kanka-vip-yedek-"+(D.profil?.ad||"")+"-"+bugun();
    const metin=JSON.stringify({...D,sonYedek:bugun(),yedekErtele:""});
    const tamam=()=>{D.sonYedek=bugun();D.yedekErtele="";kaydet();ciz();tost("Yedeğin hazır 💾 Telefonunun dışında güvende")};
    try{
      const dosya=new File([metin],ad+".txt",{type:"text/plain"});
      if(navigator.canShare&&navigator.canShare({files:[dosya]})){
        await navigator.share({files:[dosya],title:"Kanka VIP yedeğim"});return tamam();
      }
    }catch(e){if(e&&e.name==="AbortError")return;}
    const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([metin],{type:"application/json"}));
    a.download=ad+".json";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
    tamam();
  });
}
function yedekOku(f,sonra){
  const r=new FileReader();
  r.onload=()=>{try{const v=JSON.parse(r.result);if(!v||typeof v!=="object"||!v.profil)throw 0;sonra(v)}
    catch(_){tost("Bu dosya bir Kanka VIP yedeği değil")}};
  r.onerror=()=>tost("Dosya okunamadı");
  r.readAsText(f);
}
function yedekKarti(){
  if(!yedekGerekli())return "";
  return `<div class="kart" style="background:var(--gunes-acik,#FCF1D6)">
    <div class="kart-baslik"><h3>💾 ${D.sonYedek?"Bu hafta yedeğini aldın mı?":"İlk yedeğini al"}</h3></div>
    <p class="kucuk">Kayıtların yalnızca bu telefonda duruyor. Uygulamayı yanlışlıkla silersen bu yedekle hepsi geri gelir. ${D.sonYedek?`Son yedeğin ${gunFark(D.sonYedek,bugun())} gün önce.`:""}</p>
    <p class="kucuk soluk" style="margin-top:6px">Yedeği <b>sadece kendine</b> gönder: WhatsApp'ta kendi numarana ya da Drive/iCloud'a. İçinde günlüğün de var, gruba gönderme.</p>
    <div class="satir" style="margin-top:12px;gap:8px"><button class="btn" data-yedek-ver>Yedeğimi gönder</button><button class="btn ikincil" data-yedek-ertele>Sonra</button></div>
    <button class="kucuk" style="margin-top:10px;color:var(--mercan);font-weight:700" data-yedek-rehber>Nasıl yapılır? ›</button>
  </div>`;
}
function pYedekRehber(){
  const adim=(n,m)=>`<div class="satir" style="align-items:flex-start;gap:12px;margin:10px 0"><span class="cip" style="background:var(--mercan);color:#fff;flex-shrink:0">${n}</span><span>${m}</span></div>`;
  const ios=iphoneMu();
  const iphone=`<div class="kart"><h3>🍎 iPhone</h3>
      <div class="etiket" style="margin-top:10px">Yedek gönderme</div>
      ${adim(1,"<b>Yedeğimi gönder</b>'e dokun.")}
      ${adim(2,"Açılan pencerede aşağı kaydır, <b>Dosyalara Kaydet</b>'i seç.")}
      ${adim(3,"<b>iCloud Drive</b>'ı seç, sağ üstten <b>Kaydet</b>. Bu kadar!")}
      <div class="etiket" style="margin-top:14px">Geri yükleme</div>
      ${adim(1,"Uygulamayı kurup açınca isimlerin altındaki <b>Yedeğimi geri yükle</b>'ye dokun.")}
      ${adim(2,"Açılan pencerede <b>Gözat</b> → <b>iCloud Drive</b>'a gir.")}
      ${adim(3,"En yeni tarihli <b>kanka-vip-yedek</b> dosyasına dokun. Kayıtların geri gelir.")}</div>`;
  const android=`<div class="kart"><h3>🤖 Android</h3>
      <div class="etiket" style="margin-top:10px">Yedek gönderme</div>
      ${adim(1,"<b>Yedeğimi gönder</b>'e dokun.")}
      ${adim(2,"Açılan pencerede <b>Drive</b>'ı seç.")}
      ${adim(3,"<b>Kaydet</b>'e dokun. Bu kadar!")}
      <div class="etiket" style="margin-top:14px">Geri yükleme</div>
      ${adim(1,"Uygulamayı kurup açınca isimlerin altındaki <b>Yedeğimi geri yükle</b>'ye dokun.")}
      ${adim(2,"Açılan pencerede sol üstteki <b>☰</b> menüsünden <b>Drive</b>'a gir.")}
      ${adim(3,"En yeni tarihli <b>kanka-vip-yedek</b> dosyasına dokun. Kayıtların geri gelir.")}</div>`;
  pencere(`<h2>Yedek nasıl alınır?</h2>
    <p class="kucuk soluk" style="margin-top:4px">Haftada bir, 10 saniyelik bir iş. Uygulama silinse ya da telefonun değişse bile kayıtların kaybolmaz.</p>
    ${ios?iphone+android:android+iphone}
    <div class="kart" style="background:var(--lavanta-acik)"><h3>💬 WhatsApp'a gönderdiysen</h3>
      <p class="kucuk" style="margin-top:6px">Kişi listesinin en üstünde kendi adın ("Siz") var; yedeği oraya gönderebilirsin. Geri yüklemeden önce WhatsApp'ta dosyaya dokun, <b>Paylaş</b> → iPhone'da <b>Dosyalara Kaydet</b>, Android'de <b>Drive</b> de; sonra yukarıdaki geri yükleme adımlarını izle.</p></div>
    <p class="kucuk soluk" style="text-align:center">🔒 Yedek dosyasında günlüğün de var. Sadece kendine gönder, gruba gönderme.</p>`);
}
function pKurulum(){
  const adim=(n,m)=>`<div class="satir" style="align-items:flex-start;gap:12px;margin:12px 0"><span class="cip" style="background:var(--mercan);color:#fff;flex-shrink:0">${n}</span><span>${m}</span></div>`;
  pencere(`<h2>Telefonuna kur</h2>
    <div class="kart"><h3>🍎 iPhone</h3>
      ${adim(1,"Bu sayfayı <b>Safari</b> ile aç.")}
      ${adim(2,"Alttaki <b>Paylaş</b> düğmesine dokun (yukarı ok çıkan kare).")}
      ${adim(3,"Listeyi kaydırıp <b>Ana Ekrana Ekle</b>'yi seç, sonra <b>Ekle</b>.")}
      ${adim(4,"Artık günlüğünü ana ekrandaki simgeden aç.")}
      <p class="kucuk soluk">iPhone'da ana ekrana eklenmeyen sitelerin kayıtları, uzun süre açılmazsa silinebiliyor. Kurmak bu yüzden önemli.</p></div>
    <div class="kart"><h3>🤖 Android</h3>
      ${adim(1,"Bu sayfayı <b>Chrome</b> ile aç.")}
      ${adim(2,"Sağ üstteki <b>⋮</b> menüsüne dokun.")}
      ${adim(3,"<b>Uygulamayı yükle</b> ya da <b>Ana ekrana ekle</b>'yi seç.")}</div>
    <div class="kart" style="background:#FBE3DC"><h3>⚠️ Simgeyi silme</h3>
      <p class="kucuk" style="margin-top:6px">Ana ekrandaki Kanka VIP simgesini silersen telefon, uygulamanın kayıtlarını da siler. Yerini değiştirmek istersen sadece taşı. Haftada bir Ayarlar'dan <b>Yedeğimi gönder</b> ile yedeğini kendine gönder.</p></div>
    <p class="kucuk soluk" style="text-align:center">Kurduktan sonra Ayarlar'dan bildirimlere izin vermeyi unutma.</p>`);
}
function pPara(){
  let tur="gider";
  const p=pencere(`<h2>Yeni kayıt</h2>
    <div class="cip-grup" style="margin-top:12px"><button class="cip-sec aktif" data-tur="gider">Gider</button><button class="cip-sec" data-tur="gelir">Gelir</button></div>
    <label>Tutar (₺)</label><input id="pTutar" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0">
    <label>Kategori</label><select id="pKat"></select>
    <label>Açıklama (isteğe bağlı)</label><input id="pAc" maxlength="60" placeholder="ör. Pazar alışverişi">
    <label>Tarih</label><input id="pTarih" type="date" value="${bugun()}">
    <button class="btn tam" style="margin-top:16px" id="pKaydet">Kaydet</button>`);
  const katDoldur=()=>p.querySelector("#pKat").innerHTML=(tur==="gider"?GIDER_KAT:GELIR_KAT).map(k=>`<option>${k}</option>`).join("");
  katDoldur();
  p.querySelectorAll("[data-tur]").forEach(b=>b.onclick=()=>{tur=b.dataset.tur;p.querySelectorAll("[data-tur]").forEach(x=>x.classList.toggle("aktif",x===b));katDoldur()});
  p.querySelector("#pKaydet").onclick=()=>{
    const t=parseFloat(p.querySelector("#pTutar").value);if(!(t>0))return tost("Tutarı yaz");
    const tarih=p.querySelector("#pTarih").value||bugun();
    D.para.push({id:id(),tur,tutar:t,kategori:p.querySelector("#pKat").value,aciklama:p.querySelector("#pAc").value.trim(),tarih});
    paraAy=tarih.slice(0,7);kaydet();p.remove();ciz();tost("Eklendi");
  };
}
function pKumbara(){
  const K=D.kumbara;
  const p=pencere(`<h2>🐷 Kumbaram</h2>
    <label>Hayalimin adı</label><input id="kAd" value="${kac(K.ad)}" maxlength="40" placeholder="ör. Kapadokya tatili">
    <div class="ikili"><div><label>Hedef (₺)</label><input id="kHedef" type="number" min="0" value="${K.hedef||""}"></div>
    <div><label>Biriken (₺)</label><input id="kBir" type="number" min="0" value="${K.biriken||""}"></div></div>
    <label>Bugün kumbaraya ekle (₺)</label><input id="kEkle" type="number" min="0" placeholder="0">
    <button class="btn tam" style="margin-top:16px" id="kKaydet">Kaydet</button>`);
  p.querySelector("#kKaydet").onclick=()=>{
    K.ad=p.querySelector("#kAd").value.trim()||"Hayalim";K.hedef=+p.querySelector("#kHedef").value||0;
    K.biriken=(+p.querySelector("#kBir").value||0)+(+p.querySelector("#kEkle").value||0);
    kaydet();p.remove();ciz();tost(K.hedef&&K.biriken>=K.hedef?"Hedefe ulaştın! 🎉":"Kumbara güncellendi");
  };
}
function pEtkinlik(){
  const p=pencere(`<h2>Etkinlik ekle</h2>
    <label>Etkinlik adı</label><input id="eAd" maxlength="80" placeholder="ör. Sevgi ve Hırs (oyun)">
    <label>Tür</label><select id="eTur">${ETK_TUR.map(t=>`<option>${t}</option>`).join("")}</select>
    <div class="ikili"><div><label>Tarih</label><input id="eTarih" type="date" value="${bugun()}"></div><div><label>Saat</label><input id="eSaat" type="time"></div></div>
    <label>Yer</label><input id="eYer" maxlength="60" placeholder="ör. AASSM, Konak">
    <label>Kiminle?</label><input id="eKim" maxlength="60" placeholder="ör. Nehir ve Duygu">
    <button class="btn tam" style="margin-top:16px" id="eKaydet">Ajandama ekle</button>`);
  p.querySelector("#eKaydet").onclick=()=>{
    const ad=p.querySelector("#eAd").value.trim();if(!ad)return tost("Etkinlik adını yaz");
    D.etkinlik.push({id:id(),ad,tur:p.querySelector("#eTur").value,tarih:p.querySelector("#eTarih").value||bugun(),saat:p.querySelector("#eSaat").value,
      yer:p.querySelector("#eYer").value.trim(),kiminle:p.querySelector("#eKim").value.trim(),durum:"plan"});
    kaydet();p.remove();ciz();tost("Ajandana eklendi 🎟");
  };
}
function pEtkNot(eid){
  const e=D.etkinlik.find(x=>x.id===eid);if(!e)return;
  const p=pencere(`<h2>${kac(e.ad)}</h2><label>Bende bıraktığı his</label><textarea id="nMetin" maxlength="500">${kac(e.not||"")}</textarea>
    <button class="btn tam" style="margin-top:14px" id="nKaydet">Kaydet</button>`);
  p.querySelector("#nKaydet").onclick=()=>{e.not=p.querySelector("#nMetin").value.trim();kaydet();p.remove();ciz()};
}
function pFoto(tip,fid){
  const k=tip==="ani"?D.anilar.find(a=>a.id===fid):D.etkinlik.find(a=>a.id===fid);if(!k)return;
  const p=pencere(`<img src="${k.foto}" style="width:100%;border-radius:16px;margin-top:20px" alt="">
    <p style="margin-top:10px"><b>${kac(tip==="ani"?k.not:k.ad)}</b></p><p class="kucuk soluk">${trTarih(k.tarih,true)}</p>
    ${tip==="ani"?`<button class="btn ikincil tam" style="margin-top:14px" id="fSil">Bu anıyı sil</button>`:""}`);
  const s=p.querySelector("#fSil");if(s)s.onclick=()=>{if(confirm("Bu fotoğraf silinsin mi?")){D.anilar=D.anilar.filter(a=>a.id!==fid);kaydet();p.remove();ciz()}};
}

/* ============ OLAYLAR ============ */
document.addEventListener("click",e=>{
  if(!hazir)return;
  if(e.target.closest(".mekran"))return;   // mandala ekranı kendi tıklamalarını yönetir
  const t=e.target.closest("button,[data-git],img[data-foto-ac]");if(!t)return;
  const d=t.dataset;
  if(d.mAc!==undefined){mandalaAc();return}
  if(d.mDefter!==undefined){mandalaDefter();return}
  if(d.isim){$("#uygulama").innerHTML=mektup(d.isim);return}
  if(d.basla){D.profil={ad:d.basla,kalori:1800,suHedef:10,baslangic:bugun()};kaydet();ciz();return}
  if(d.sekme){sekme=d.sekme;ciz();scrollTo(0,0);if(sekme==="yol"&&kilitli())kilidiAc(ciz);return}
  if(d.kilitAc!==undefined){kilidiAc(ciz);return}
  if(d.git){sekme=d.git;if(d.defter)defterSekme=d.defter;ciz();scrollTo(0,0);if(sekme==="yol"&&kilitli())kilidiAc(ciz);return}
  if(d.ac){const [n,x]=d.ac.split("|");({ayarlar:pAyarlar,para:pPara,kumbara:pKumbara,etkinlik:pEtkinlik,"etk-not":()=>pEtkNot(x)})[n]();return}
  if(d.su!==undefined){const b=bugun(),i=+d.su,su=D.su[b]||0;D.su[b]=(i<su)?i:i+1;kaydet();ciz();
    if(D.su[b]===suHedef())tost("Bugünün suyu tamam, aferin sana 💧");return}
  if(d.gorevEkle!==undefined){const m=$("#gMetin").value.trim();if(!m)return tost("Önce işi yaz");
    D.gorevler.push({id:id(),tarih:bugun(),saat:$("#gSaat").value,metin:m,bitti:false});kaydet();ciz();hatirlaticiKur();return}
  if(d.gorevTik){const g=D.gorevler.find(x=>x.id===d.gorevTik);g.bitti=!g.bitti;kaydet();ciz();
    const l=D.gorevler.filter(x=>x.tarih===bugun());if(g.bitti&&l.every(x=>x.bitti))tost("Bugünün tüm işleri bitti! 🌟");return}
  if(d.gorevSil){D.gorevler=D.gorevler.filter(x=>x.id!==d.gorevSil);kaydet();ciz();return}
  if(d.paylasSoz!==undefined){paylas("☀️ Günün sözü: “"+gununSozu()+"”\n— "+D.profil.ad);return}
  if(d.ogun){document.querySelectorAll("[data-ogun]").forEach(x=>x.classList.toggle("aktif",x===t));return}
  if(d.yemekEkle){const [ad,k]=d.yemekEkle.split("|");yemekEkle(ad,+k);return}
  if(d.oneriEkle){const [ad,k]=d.oneriEkle.split("|");yemekEkle(ad,+k);return}
  if(d.ozelYemek!==undefined){const ad=$("#ozelAd").value.trim().slice(0,60),kv=$("#ozelKcal").value.trim(),k=Math.round(+kv);
    if(!ad)return tost("Ne yediğini yaz");if(kv===""||!(k>=0&&k<=3000))return tost("Türünü seç ya da kaloriyi yaz");
    if(!Array.isArray(D.benimYemek))D.benimYemek=[];
    const var_=D.benimYemek.find(b=>sade(b.ad)===sade(ad));if(var_)var_.kcal=k;else D.benimYemek.unshift({ad,kcal:k});
    D.benimYemek=D.benimYemek.slice(0,200);yemekEkle(ad,k);return}
  if(d.ozelBoy){document.querySelectorAll("[data-ozel-boy]").forEach(x=>x.classList.toggle("aktif",x===t));tahminKcal();return}
  if(d.benimSil){D.benimYemek.splice(+d.benimSil,1);kaydet();ciz();const o=$("#ozelDetay");if(o)o.open=true;return}
  if(d.tabak){const tb=TABAKLAR[+d.tabak];if(!tb)return;let n=0;
    tb[2].forEach(([ad,a])=>{const b=besinBul(ad);if(b){yemekEkle(b.ad,b.kcal,a,true);n++}});
    kaydet();ciz();tost(`${tb[0]}: ${n} parça eklendi 🍽️ Yemediğini × ile silebilirsin`);return}
  if(d.yemekAdet){const [yid,yon]=d.yemekAdet.split("|");const y=D.yemek.find(v=>v.id===yid);if(!y)return;
    y.adet=Math.min(20,Math.max(0.5,y.adet+(+yon)*0.5));kaydet();ciz();return}
  if(d.yemekSil){D.yemek=D.yemek.filter(y=>y.id!==d.yemekSil);kaydet();ciz();return}
  if(d.yemekGun){const x=new Date(yemekGun+"T00:00");x.setDate(x.getDate()+ +d.yemekGun);const n=bugun(x);if(n<=bugun()){yemekGun=n;ciz()}return}
  if(d.ay){seciliAy=+d.ay;ciz();return}
  if(d.paraAy){const [y,m]=paraAy.split("-").map(Number);paraAy=ayAnahtar(new Date(y,m-1+ +d.paraAy,1));ciz();return}
  if(d.paraSil){if(confirm("Bu kayıt silinsin mi?")){D.para=D.para.filter(p=>p.id!==d.paraSil);kaydet();ciz()}return}
  if(d.ajanda){ajandaSekme=d.ajanda;ciz();return}
  if(d.oneriGonder!==undefined){oneriGonder();return}
  if(d.ikramIc!==undefined){(D.ikram=D.ikram||{})[bugun()]=true;kaydet();ciz();tost(icecek()==="cay"?"Afiyet olsun 🫖":"Afiyet olsun ☕");return}
  if(d.ikramTesekkur!==undefined){const t=icecek();
    waMesaj((t==="cay"?"🫖 Çay için":"☕ Kahve için")+" teşekkürler Özlem! 💛\n— "+D.profil.ad);return}
  if(d.yedekVer!==undefined){yedekVer();return}
  if(d.yedekRehber!==undefined){pYedekRehber();return}
  if(d.yedekErtele!==undefined){D.yedekErtele=bugun();kaydet();ciz();tost("Tamam, iki gün sonra yine hatırlatırım");return}
  if(d.kurulumGizle!==undefined){D.kurulumGizle=true;kaydet();ciz();tost("İstersen Ayarlar'dan yine bakabilirsin");return}
  if(d.kurulum!==undefined){
    if(kurulumIstegi){kurulumIstegi.prompt();kurulumIstegi.userChoice.finally(()=>{kurulumIstegi=null;ciz()});return}
    pKurulum();return}
  if(d.defterSekme){defterSekme=d.defterSekme;ciz();return}
  if(d.gunlukAc){const t=d.gunlukAc,o=d.onDuygu;kilidiAc(()=>{ciz();pGunluk(t,o)});return}
  if(d.gunlukAy){const [y,m]=gunlukAy.split("-").map(Number);const n=ayAnahtar(new Date(y,m-1+ +d.gunlukAy,1));if(n<=ayAnahtar(new Date())){gunlukAy=n;ciz()}return}
  if(d.kosemDuzen!==undefined){kosemDuzen=!kosemDuzen;ciz();return}
  if(d.kisayolYeni!==undefined){pKisayol();return}
  if(d.kisayolSil){D.kisayol=D.kisayol.filter(k=>k.id!==d.kisayolSil);kaydet();ciz();return}
  if(d.ilgi){D.ilgiler=D.ilgiler.includes(d.ilgi)?D.ilgiler.filter(i=>i!==d.ilgi):[...D.ilgiler,d.ilgi];kaydet();ciz();return}
  if(d.ilgiEkle!==undefined){const v=$("#ilgiYeni").value.trim();if(!v)return tost("Bir konu yaz");
    const ad=v.charAt(0).toLocaleUpperCase("tr")+v.slice(1);if(!D.ilgiler.includes(ad))D.ilgiler.push(ad);kaydet();ciz();tost(ad+" eklendi");return}
  if(d.rutinEkle!==undefined){const ad=$("#rutinAd").value.trim();if(!ad)return tost("Rutinin adını yaz");
    const ham=$("#rutinUrl").value.trim(),url=ham?guvenliUrl(ham):"";if(ham&&!url)return tost("Link geçerli görünmüyor");
    D.rutin.push({id:id(),ad,url});kaydet();ciz();return}
  if(d.rutinTik){const b=bugun(),l=D.rutinTik[b]||[];D.rutinTik[b]=l.includes(d.rutinTik)?l.filter(x=>x!==d.rutinTik):[...l,d.rutinTik];kaydet();ciz();return}
  if(d.rutinSil){D.rutin=D.rutin.filter(r=>r.id!==d.rutinSil);kaydet();ciz();return}
  if(d.kitapFiltre){kitapFiltre=d.kitapFiltre;ciz();return}
  if(d.kitapYeni!==undefined){pKitapYeni();return}
  if(d.kitapAc){pKitap(d.kitapAc);return}
  if(d.kitapHedef!==undefined){const v=parseInt(prompt("Bu yıl kaç kitap okumak istersin?",D.kitapHedef||12));if(v>0&&v<500){D.kitapHedef=v;kaydet();ciz()}return}
  if(d.etkGitti){const x=D.etkinlik.find(v=>v.id===d.etkGitti);x.durum="gitti";kaydet();ciz();tost("Ne güzel! Kalplerle puanla, bir not bırak 💛");return}
  if(d.etkSil){if(confirm("Bu etkinlik silinsin mi?")){D.etkinlik=D.etkinlik.filter(v=>v.id!==d.etkSil);kaydet();ciz()}return}
  if(d.etkPaylas){const x=D.etkinlik.find(v=>v.id===d.etkPaylas);paylas(`🎭 ${x.ad}\n📅 ${trTarih(x.tarih,true)}${x.saat?" "+x.saat:""}${x.yer?"\n📍 "+x.yer:""}\nBen gidiyorum, gelen var mı? 💛`);return}
  if(d.puan){const [i,n]=d.puan.split("|");const x=D.etkinlik.find(v=>v.id===i);x.puan=+n;kaydet();ciz();return}
  if(d.fotoAc){const [tp,fid]=d.fotoAc.split("|");pFoto(tp,fid);return}
});
function yemekEkle(ad,kcal,adet=1,sessiz=false){
  const o=document.querySelector("[data-ogun].aktif")?.dataset.ogun||ogunSaat();
  const v=D.yemek.find(y=>y.tarih===yemekGun&&y.ogun===o&&y.ad===ad&&y.kcal===kcal);
  if(v)v.adet=Math.min(20,v.adet+adet);else D.yemek.push({id:id(),tarih:yemekGun,ogun:o,ad,kcal,adet});
  if(sessiz)return;
  kaydet();ciz();tost(ad.split("(")[0].trim()+" eklendi · porsiyonu − / + ile ayarla");
}
document.addEventListener("input",e=>{
  const t=e.target;
  if(t.id==="yemekAra"){
    const q=t.value.trim();const s=$("#yemekSonuc");
    if(sade(q).length<2){s.innerHTML="";return}
    const r=yemekAra(q), gl=glutensizMi();
    s.innerHTML=r.length?`<div class="arama-sonuc">${r.map(b=>`<button data-yemek-ekle="${kac(b.ad)}|${b.kcal}"><span>${b.benim?"⭐ ":""}${kac(b.ad)}${gl&&!b.benim?(b.g?`<span class="gl">glutensiz</span>`:`<span class="gl var">gluten</span>`):""}</span><b class="soluk">${b.kcal}</b></button>`).join("")}</div>`
      :`<p class="kucuk soluk" style="margin-top:6px">Bulamadım. Aşağıdaki "kendin ekle" kısmından ekle; kaloriyi biz tahmin ederiz.</p>`;
    if(!r.length){const o=$("#ozelDetay");if(o){o.open=true;const a=$("#ozelAd");if(a&&(!a.value||a.dataset.oto===a.value)){a.value=q;a.dataset.oto=q}}}
  }
  if(t.dataset.cevap){
    clearTimeout(t._z);t._z=setTimeout(()=>{D.cevaplar[t.dataset.cevap]=t.value;kaydet();
      const k=document.getElementById("k-"+t.dataset.cevap);if(k)k.textContent=t.value?"✓ Kaydedildi":""},600);
  }
});
document.addEventListener("keydown",e=>{if(e.key!=="Enter")return;
  const m={gMetin:"[data-gorev-ekle]",ilgiYeni:"[data-ilgi-ekle]",rutinUrl:"[data-rutin-ekle]"}[e.target.id];
  if(m)document.querySelector(m)?.click()});
document.addEventListener("change",async e=>{
  const t=e.target;
  try{
    if(t.id==="aniFoto"&&t.files[0]){const f=await fotoKucult(t.files[0]);const not=prompt("Bu anıya kısa bir not yazmak ister misin?")||"";
      D.anilar.push({id:id(),foto:f,not,tarih:bugun()});kaydet();ciz();tost("Anı kutuna eklendi 📷")}
    if(t.dataset.etkFoto&&t.files[0]){const f=await fotoKucult(t.files[0]);const x=D.etkinlik.find(v=>v.id===t.dataset.etkFoto);x.foto=f;kaydet();ciz()}
  }catch(_){tost("Fotoğraf yüklenemedi")}
});
document.addEventListener("change",e=>{if(e.target.id==="ozelTur")tahminKcal()});
document.addEventListener("change",e=>{
  if(e.target.id!=="kYedek")return;const f=e.target.files[0];e.target.value="";if(!f||D.profil)return;
  yedekOku(f,v=>{D=veriTemizle(v);kaydet();ciz();hatirlaticiKur();tost(`Tekrar hoş geldin ${D.profil.ad} 💛 Kayıtların geri geldi`)});
});

/* ============ HATIRLATMALAR ============ */
let zamanlayicilar=[];
function bildir(baslik,govde){
  if(!("Notification" in window)||Notification.permission!=="granted")return;
  if(navigator.serviceWorker?.controller)navigator.serviceWorker.ready.then(r=>r.showNotification(baslik,{body:govde,icon:"ikon-192.png",badge:"ikon-192.png"}));
  else new Notification(baslik,{body:govde});
}
function hatirlaticiKur(){
  zamanlayicilar.forEach(clearTimeout);zamanlayicilar=[];
  if(!D.profil)return;
  const simdi=new Date();
  D.gorevler.filter(g=>g.tarih===bugun()&&g.saat&&!g.bitti).forEach(g=>{
    const [s,d]=g.saat.split(":").map(Number);const z=new Date();z.setHours(s,d,0,0);const fark=z-simdi;
    if(fark>0)zamanlayicilar.push(setTimeout(()=>bildir("⏰ "+g.metin,"Zamanı geldi, "+D.profil.ad+". Bitince tiklemeyi unutma!"),fark));
  });
  {const z=new Date();z.setHours(IKRAM_SAAT,0,0,0);const fark=z-simdi;
    if(fark>0)zamanlayicilar.push(setTimeout(()=>{const m=ikramMetni();bildir(m.baslik,m.soz);if(sekme==="bugun")ciz()},fark))}
  if(D.mandalaSaat){const [s,d]=D.mandalaSaat.split(":").map(Number);const z=new Date();z.setHours(s,d,0,0);const fark=z-simdi;
    if(fark>0)zamanlayicilar.push(setTimeout(()=>{if(!D.mandala[bugun()]?.bitti)bildir("🎨 Kendine 10 dakika","Bugünün mandalası ve handpan sesi seni bekliyor, "+D.profil.ad+".")},fark))}
  [11,14,17].forEach(s=>{const z=new Date();z.setHours(s,0,0,0);const fark=z-simdi;
    if(fark>0)zamanlayicilar.push(setTimeout(()=>{if((D.su[bugun()]||0)<suHedef())bildir("💧 Su molası","Bir bardak su içtin mi?")},fark))});
}

/* ============ BAŞLAT ============ */
/* ============ BAŞLAT ============ */
let kurulumIstegi=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();kurulumIstegi=e;if(sekme==="bugun"&&D.profil)ciz()});
window.addEventListener("appinstalled",()=>{kurulumIstegi=null;tost("Günlüğün telefonuna kuruldu 🎉");ciz()});
function kuruluMu(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}
function iphoneMu(){return /iphone|ipad|ipod/i.test(navigator.userAgent)}
async function sabahSelamiKur(){
  try{
    if(!("serviceWorker" in navigator))return;
    const r=await navigator.serviceWorker.ready;
    if(!("periodicSync" in r))return;
    const izin=await navigator.permissions.query({name:"periodic-background-sync"});
    if(izin.state==="granted")await r.periodicSync.register("gunaydin",{minInterval:6*60*60*1000});
  }catch(_){}
}
let hazir=false;
async function baslat(){
  D=veriTemizle(await depoOku());hazir=true;
  ciz();hatirlaticiKur();
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")kaydetHemen()});
  window.addEventListener("pagehide",()=>kaydetHemen());
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol)){
    navigator.serviceWorker.register("sw.js").then(()=>{if("Notification" in window&&Notification.permission==="granted")sabahSelamiKur()}).catch(()=>{});
  }
}
baslat();

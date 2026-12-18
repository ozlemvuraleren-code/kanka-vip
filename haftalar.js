/* Kanka VIP — Haftalık temalar
   12 ay × 5 hafta. Her hafta: ad, kısa bilgi, 7 gün × [güç cümlesi, soru].
   Gün sırası: Pazartesi … Pazar (Pazar = haftanın hasadı).
   Ayda 4 hafta varsa (perşembesi o aya düşen haftalar) 5 haftadan biri atlanır: varsayılan 5., Aralık'ta 4. ("Bırakmak"). */
const HAFTA_ATLA=[4,4,4,4,4,4,4,4,4,4,4,3];
const HAFTALAR=[
/* ===== OCAK · Kendimle Tanışıyorum ===== */
[
{ad:"Merhaba Ben",bilgi:"Yeni bir yıla ve yeni bir yolculuğa başlıyoruz. Psikolojide 'öz farkındalık' denen şey, kendi duygularını, ihtiyaçlarını ve tepkilerini fark edebilmektir; sağlamlığın da ilk tuğlasıdır. Bu hafta kendine yargısız bir merakla bakmayı deneyeceğiz. Amaç kendini değiştirmek değil, önce tanımak.",gun:[
["Kendimi tanımaya bugün yeniden başlıyorum.","Bugün kendini üç kelimeyle anlatsan hangileri olurdu?"],
["Kendime bir yabancı gibi değil, merak ettiğim bir dost gibi bakıyorum.","Seni sen yapan küçük bir alışkanlığın ne?"],
["Neyi sevdiğimi bilmek, kendime giden yolun haritası.","Son zamanlarda seni gerçekten keyiflendiren bir an hangisiydi?"],
["Neyi sevmediğimi bilmek de kendimi tanımaktır.","Artık sana iyi gelmeyen bir şey var mı?"],
["Bedenim, duygularım, düşüncelerim; hepsi bana bir şey anlatıyor.","Şu an bedeninde en çok nereyi hissediyorsun?"],
["Ben sürekli değişen, büyüyen bir hikâyeyim.","Beş yıl önceki senden en çok neyle ayrılıyorsun?"],
["Bu hafta kendime merakla baktım; tanıdıkça daha çok seveceğim.","Bu hafta kendinde fark ettiğin yeni bir şey ne oldu?"]]},
{ad:"Güçlü Yanlarım",bilgi:"Pozitif psikoloji araştırmaları, güçlü yanlarını bilen ve kullanan insanların zorluklarla daha kolay baş ettiğini gösteriyor. Ama çoğumuz eksiklerimizi ezbere sayarken güçlü yanlarımızı söylemekte zorlanırız. Bu hafta kendi güçlerinin listesini çıkarıyoruz. Alçakgönüllülüğü bir haftalığına kenara koyabilirsin.",gun:[
["İçimde, zor günlerde beni taşıyan güçler var.","Zor bir dönemi atlatmana yardım eden özelliğin neydi?"],
["Güçlü yanlarım bazen en sıradan anlarda görünür.","İnsanlar sana en çok hangi konuda danışır?"],
["Kendimi takdir etmek, kendimi büyütmek değil; görmektir.","Kendinde içten içe gurur duyduğun bir özellik ne?"],
["Kırılganlığım da gücümün bir parçası.","Hassas bir yanın sana nasıl güç katıyor?"],
["Güçlerim kullandıkça büyür.","Bugün hangi güçlü yanını kullanabilirsin?"],
["Sevdiklerimin gözünde de bir ışığım var.","En yakın arkadaşın seni üç kelimeyle nasıl anlatırdı?"],
["Bu hafta güçlerimi saydım; listem sandığımdan uzunmuş.","Bu hafta hangi gücünü yeniden hatırladın?"]]},
{ad:"İç Sesim",bilgi:"Hepimizin içinde gün boyu konuşan bir ses var. Bu ses bazen yol gösterir, bazen de çok sert eleştirir. Araştırmalar kendimizle nasıl konuştuğumuzun ruh hâlimizi ve dayanıklılığımızı doğrudan etkilediğini söylüyor. Bu hafta iç sesini yalnızca dinleyip tanıyacağız; onunla tartışmak zorunda değilsin.",gun:[
["İç sesimi duyuyorum ama ona teslim olmak zorunda değilim.","Bugün içinden en sık geçen cümle hangisiydi?"],
["Kendime, sevdiğim birine konuşur gibi konuşmayı seçiyorum.","Bir arkadaşın aynı hatayı yapsa ona ne derdin?"],
["Her eleştirel ses bir korkuyu korumaya çalışır.","İçindeki eleştirmen seni neden korumaya çalışıyor olabilir?"],
["İçimde bilge ve sakin bir ses de var.","İçindeki bilge ses bugün sana ne söylerdi?"],
["Sesimin tonunu değiştirebilirim; söz benim.","Kendine söylediğin sert bir cümleyi nasıl yumuşatırdın?"],
["Kendi sesim, başkalarının seslerinden ayrı ve değerli.","İçindeki seslerden hangisi aslında başkasına ait?"],
["Bu hafta iç sesimi tanıdım; artık onunla daha nazik bir dost olabilirim.","Bu hafta kendine söylediğin en güzel cümle neydi?"]]},
{ad:"Benim Hikâyem",bilgi:"Psikologlar, hayatımızı nasıl anlattığımızın kim olduğumuzu şekillendirdiğini söyler. Aynı olayı 'başıma geldi' diye de, 'bundan şunu öğrendim' diye de anlatabiliriz. Kendi hikâyesinde zorlukları aşan bir kahraman görmek sağlamlığı güçlendirir. Bu hafta hikâyene şefkatli bir yazar gözüyle bakıyoruz.",gun:[
["Hikâyemin hem yazarı hem okuruyum.","Hayat hikâyenin bir başlığı olsaydı ne olurdu?"],
["Zor bölümler de hikâyemi derinleştirdi.","Seni değiştiren zor bir bölümden ne öğrendin?"],
["Hikâyemde beni destekleyen karakterler var.","Hikâyende 'iyi ki var' dediğin biri kim?"],
["Geçmişimi değiştiremem ama ona bakışımı değiştirebilirim.","Geçmişteki kendine bugün ne söylemek isterdin?"],
["Hikâyemin en güzel sayfaları belki daha yazılmadı.","Önümüzdeki yıllarda yazmak istediğin bir sayfa ne?"],
["Benim hikâyem başkasınınkiyle yarışmak zorunda değil.","Kendini en çok kiminle kıyaslıyorsun, buna gerçekten gerek var mı?"],
["Bu hafta hikâyeme şefkatle baktım; kahramanı benim.","Hikâyende bu hafta neyi farklı gördün?"]]},
{ad:"Bugünkü Ben",bilgi:"Ayın sonuna geldik. Bir ay boyunca kendini biraz daha yakından tanıdın. Bu hafta bütün bu keşifleri bir araya getiriyor ve 'şu anki ben'i olduğu gibi kabul etmeyi deniyoruz. Kabul vazgeçmek değildir; değişimin üzerinde yükseldiği sağlam zemindir.",gun:[
["Bugünkü hâlimle buradayım ve bu yeterli.","Şu anki hâlini bir hava durumuyla anlatsan ne olurdu?"],
["Kendimi kabul etmek, büyümeye kapı açar.","Kendinde kabullenmeye çalıştığın bir yan var mı?"],
["Mükemmel olmak zorunda değilim; gerçek olmam yeter.","Bugün kusursuz olmasa da yeterince iyi yaptığın ne?"],
["Kendimle geçirdiğim zaman kıymetli.","Kendinle baş başa kalmayı en çok nerede seviyorsun?"],
["İhtiyaçlarımı duymak kendime saygıdır.","Bu hafta en çok neye ihtiyacın var?"],
["Kendime söz veriyorum: tanımaya devam edeceğim.","Kendinle ilgili hâlâ merak ettiğin bir şey ne?"],
["Bir ay boyunca kendime baktım; yolun başındayım ve bu çok güzel.","Bu ay kendinle ilgili en değerli keşfin ne oldu?"]]}
],
/* ===== ŞUBAT · Duygularımla Dostum ===== */
[
{ad:"Duyguları Tanımak",bilgi:"Duygular iyi ya da kötü değildir; her biri bize bir şey anlatan bir habercidir. Araştırmalar bir duyguya ad vermenin bile ('şu an kırgınım' gibi) onun yoğunluğunu azalttığını gösteriyor. Bu hafta duygularını fark edip adlandırmayı deneyeceğiz.",gun:[
["Duygularım misafirim; gelirler ve giderler.","Şu an içindeki duyguya bir ad verebilir misin?"],
["Hissettiğim her şey insan olmamın parçası.","Bugün aynı anda iki farklı duygu hissettin mi?"],
["Duygumu adlandırdığımda onu taşımak kolaylaşıyor.","Bugün bedenin hangi duyguyu taşıyor?"],
["Her duygunun bir mesajı var.","Son zamanlarda en sık gelen duygu sana ne anlatıyor olabilir?"],
["Duygularım ben değilim; ben onları hisseden kişiyim.","Bir duygun gökyüzünde bir bulut olsaydı nasıl görünürdü?"],
["Duygularımı paylaşmak yükümü hafifletiyor.","Duygularını en rahat kiminle paylaşabiliyorsun?"],
["Bu hafta duygularımı tanıdım; artık yabancı değiller.","Bu hafta hangi duygu seni en çok şaşırttı?"]]},
{ad:"Öfkenin Mesajı",bilgi:"Öfke, özellikle kadınlara çoğu zaman 'yakışmayan' bir duygu olarak öğretilir. Oysa öfke çoğu zaman bir sınırımızın aşıldığını ya da bir ihtiyacımızın karşılanmadığını haber verir. Sorun öfkenin kendisi değil, onu nasıl ifade ettiğimizdir. Bu hafta öfkeyi bastırmadan dinlemeyi deniyoruz.",gun:[
["Öfkem de bana ait ve bir şey söylüyor.","En son ne zaman öfkelendin, altında ne vardı?"],
["Öfkemin altında çoğu zaman kırgınlık ya da yorgunluk var.","Öfkenin altında hangi duygu saklanıyor olabilir?"],
["Öfkemi fark ettiğimde bir nefes alıp duruyorum.","Öfkelendiğinde seni ne sakinleştirir?"],
["Öfkem, bir sınırımın aşıldığını haber verebilir.","Hangi sınırın aşıldığında öfkeleniyorsun?"],
["Öfkemi kırıcı olmadan, açıkça ifade edebilirim.","Bir kırgınlığını sakin bir cümleyle nasıl söylerdin?"],
["Öfkemi bedenimle hareket ederek de bırakabilirim.","Öfkeni dağıtmak için bedeninle ne yapabilirsin?"],
["Bu hafta öfkemi dinledim; o da beni korumaya çalışıyormuş.","Öfkenle ilişkinde bu hafta ne değişti?"]]},
{ad:"Hüzne Yer Açmak",bilgi:"Hüzün; kaybı, özlemi ve değer verdiğimiz şeyleri gösteren derin bir duygudur. Hızla 'iyi olmaya' çalışmak bazen hüznü yalnızca erteler; ona yer açmak ise içinden geçmemizi sağlar. Bu hafta hüzünle acele etmeden oturmayı deneyeceğiz. Tek başına taşıyamadığında destek istemek her zaman mümkün.",gun:[
["Hüzünlenmek zayıflık değil; derin sevmenin işareti.","Son zamanlarda seni ne hüzünlendirdi?"],
["Gözyaşı da bir rahatlama yoludur.","Ağlamaya kendine en son ne zaman izin verdin?"],
["Özlemim, sevdiğim şeylerin izi.","En çok neyi ya da kimi özlüyorsun?"],
["Hüzün geçerken içimde bir şeyleri yumuşatıyor.","Hüzünlendiğinde kendine nasıl bakım verirsin?"],
["Yalnız değilim; hüznümü paylaşabilirim.","Hüzünlü bir gününde yanında olmasını istediğin kim?"],
["Hüzün ve sevinç aynı kalpte yan yana durabilir.","Hüzünlü bir anında seni gülümseten bir şey oldu mu?"],
["Bu hafta hüznüme yer açtım; kalbim biraz hafifledi.","Bu hafta hüzünle ilgili ne öğrendin?"]]},
{ad:"Kaygıyla Nefes",bilgi:"Kaygı, beynimizin bizi olası tehlikelere karşı uyarma biçimidir; ama bazen tehlike yokken de alarm çalar. Nefesi yavaş ve uzun vermek, vücudun sakinleşme sistemini harekete geçirir; mandaladan önceki nefes çalışması bu yüzden kaygıya iyi gelir. Bu hafta kaygıyla savaşmak yerine onunla birlikte nefes almayı deniyoruz.",gun:[
["Kaygım beni korumaya çalışıyor; ona teşekkür edip sakinleşebilirim.","Bu aralar seni en çok ne kaygılandırıyor?"],
["Nefesim, her an yanımda taşıdığım sakinlik.","Kaygılandığında bedeninde ne oluyor?"],
["Endişelerimin çoğu hiç gerçekleşmeyen ihtimaller.","Çok kaygılandığın ama iyi biten bir şey hatırlıyor musun?"],
["Şu an, bu nefeste güvendeyim.","Şu an etrafında gördüğün beş şeyi sayabilir misin?"],
["Elimdeki küçük adıma odaklanıyorum.","Kaygılandığın konuda elinde olan küçük bir adım ne?"],
["Kaygımı dile getirmek onu küçültür.","Kaygını kime anlatmak sana iyi gelir?"],
["Bu hafta kaygımla nefes aldım; dalga geldi ve geçti.","Bu hafta kaygıyla baş etmekte en çok ne işe yaradı?"]]},
{ad:"Sevincin Sesi",bilgi:"Zor duygularla bu kadar uğraşırken sevinci unutmayalım. Araştırmacılar olumlu duyguların zihnimizi genişlettiğini ve zor günler için kaynak biriktirmemizi sağladığını söylüyor. Bu hafta sevince, neşeye ve kahkahaya alan açıyoruz.",gun:[
["Sevinç de en az hüzün kadar bana ait.","Bugün seni gülümseten ilk şey neydi?"],
["Kahkaha, ruhumun nefes alışı.","En son ne zaman kahkahalarla güldün?"],
["Küçük sevinçleri fark etmek onları büyütür.","Bugün fark ettiğin küçük bir güzellik ne?"],
["Sevincimi paylaştıkça çoğalıyor.","Sevincini en çok kiminle paylaşmak istersin?"],
["Neşelenmek için her şeyin yolunda olmasını beklemem gerekmiyor.","Zor bir günde bile seni ne neşelendirir?"],
["İçimdeki çocuk hâlâ oynamayı seviyor.","Çocukken seni en çok ne mutlu ederdi?"],
["Bu ay bütün duygularımla dost oldum; sevincim de aralarında.","Bu ay duygularınla ilgili en değerli keşfin ne?"]]}
],
/* ===== MART · Sınırlarım, Alanım ===== */
[
{ad:"“Hayır” Diyebilmek",bilgi:"Sınırlar, nerede bittiğimizi ve başkalarının nerede başladığını gösteren görünmez çizgilerdir. Sağlıklı sınırlar ilişkileri bozmaz; tersine daha dürüst ve güvenli kılar. Çoğumuza 'hayır' demek bencillik gibi öğretildi. Bu hafta küçük, nazik ve net 'hayır'ların gücünü keşfediyoruz.",gun:[
["'Hayır' demek de kendime 'evet' demektir.","Son zamanlarda 'evet' deyip içinden 'hayır' dediğin bir şey oldu mu?"],
["Herkesi memnun etmek zorunda değilim.","Kimin seni onaylamaması seni en çok zorluyor?"],
["Nazik ama net olabilirim.","Kibarca 'hayır' demenin senin için en kolay yolu ne?"],
["Kendime ayırdığım zaman da bir sorumluluk.","Neye 'hayır' dersen bu hafta kendine zaman açılır?"],
["Suçluluk duymam yanlış yaptığım anlamına gelmez.","'Hayır' dedikten sonra suçluluk hissettiğinde kendine ne söylersin?"],
["Sınırlarıma saygı duyan insanları seviyorum; ben de onlardan biriyim.","Sınırlarına saygı duyan biri kim?"],
["Bu hafta küçük 'hayır'larımla kendime alan açtım.","Bu hafta 'hayır' dediğinde nasıl hissettin?"]]},
{ad:"Enerjimi Korumak",bilgi:"Enerjimiz sınırsız değildir; bir pil gibi dolar ve boşalır. Bazı insanlar, ortamlar ve alışkanlıklar bizi doldururken bazıları tüketir. Bunu fark etmek, kimseyi suçlamadan seçim yapabilmemizi sağlar. Bu hafta enerjini neyin doldurduğuna, neyin boşalttığına bakıyoruz.",gun:[
["Enerjim kıymetli; onu nereye harcayacağımı seçebilirim.","Bugün enerjin yüzde kaç dolu?"],
["Beni dolduranları tanıyorum.","Enerjini en hızlı ne dolduruyor?"],
["Beni tüketenleri fark etmek onları suçlamak değildir.","Seni en çok yoran durum ya da alışkanlık ne?"],
["Dinlenmek de bir güçtür.","Gerçekten dinlendiğini hissettiğin son an neydi?"],
["Herkesin yükünü taşımak zorunda değilim.","Başkasına ait olduğu hâlde taşıdığın bir yük var mı?"],
["Kendimi doldurdukça başkalarına da daha çok verebilirim.","Bu hafta enerjini doldurmak için kendine ne hediye edebilirsin?"],
["Bu hafta enerjimi korudum; pilim biraz daha dolu.","Bu hafta enerjini korumak için ne yaptın?"]]},
{ad:"Zamanım Benim",bilgi:"Günlerimiz çoğu zaman başkalarının ihtiyaçlarıyla dolar ve kendimize sıra gelmez. Oysa kendine ayrılan kısa bir zaman bile duygusal yükü hafifletir. Her gün bu 10 dakikayı ayırmak bile bir sınır koymaktır. Bu hafta zamanının ne kadarının sana ait olduğuna bakıyoruz.",gun:[
["Bu 10 dakika benim; kimseye borçlu değilim.","Bugün kendine ne kadar zaman ayırdın?"],
["Kendime zaman ayırmak bencillik değil, bakımdır.","Kendine zaman ayırırken içinden ne geçiyor?"],
["Yetişemediklerim, yetersiz olduğumu göstermez.","Yapılacaklar listenden bugün çıkarabileceğin bir şey var mı?"],
["Acele etmeden yaşamaya hakkım var.","Gün içinde biraz yavaşlayabileceğin an hangisi?"],
["Zamanımı değerlerime göre düzenleyebilirim.","Zamanını en çok neye harcamak isterdin?"],
["Boş zaman, boşa geçen zaman değildir.","Hiçbir şey yapmadan geçirdiğin bir anı en son ne zaman yaşadın?"],
["Bu hafta zamanımın bir kısmını kendime geri aldım.","Bu hafta kendine ayırdığın en güzel an hangisiydi?"]]},
{ad:"Kendime Alan Açmak",bilgi:"Alan yalnızca fiziksel bir yer değildir; düşüncelerimize, duygularımıza ve hayallerimize ayırdığımız iç mekândır da. Kendine ait bir köşe, ister bir koltuk ister bir yürüyüş yolu olsun, bedene güvende olduğunu hatırlatır. Bu hafta hem evinde hem içinde kendine ait bir alan kuruyoruz.",gun:[
["Kendime ait bir alanım var ve orası kıymetli.","Evinde seni en çok rahatlatan köşe neresi?"],
["İçimde kimsenin giremeyeceği sakin bir oda var.","İçindeki sakin odayı hayal etsen nasıl görünürdü?"],
["Çevremi düzenlemek zihnimi de düzenler.","Bugün sadeleştirebileceğin küçük bir köşe var mı?"],
["Hayallerime de yer açıyorum.","Ertelediğin bir hayalin ne?"],
["Sessizlik de bana ait bir alan.","Bugün birkaç dakika sessiz kalabilir misin?"],
["Kendi alanımda ben neysem oyum.","Kimse görmezken en çok ne yapmayı seviyorsun?"],
["Bu hafta kendime yer açtım; içim biraz daha ferah.","Bu hafta kendine nerede alan açtın?"]]},
{ad:"Sınırlarım ve Sevgim",bilgi:"Sınır koymak sevgisizlik değildir; en yakın ilişkilerimiz, sınırların konuşulabildiği ilişkilerdir. Sınırlarını açıkça söylediğinde karşındakine seni nasıl seveceğini de göstermiş olursun. Bu ayı, sınırlarla sevginin yan yana durabildiğini hatırlayarak kapatıyoruz.",gun:[
["Sınırlarım, sevdiklerime kendimi doğru tanıtır.","Sevdiğin birine söylemek istediğin bir sınır var mı?"],
["Sağlam sınırlar yumuşak bir kalbi korur.","Sınır koyduğun hâlde yakınlığın sürdüğü bir ilişki var mı?"],
["Başkalarının sınırlarına da saygı duyuyorum.","Bir yakınının sınırını fark edip saygı gösterdiğin oldu mu?"],
["Sınırlarım zamanla değişebilir; esneklik de bana ait.","Eskiden gerekli olan ama artık gerekmeyen bir sınırın var mı?"],
["Kendimi korumak ilişkilerimi de korur.","Hangi ilişkin bir sınır sayesinde daha iyi hâle geldi?"],
["Sevgi ve saygı aynı cümlede yan yana durabilir.","Sevgiyle söylenmiş bir 'hayır' duyduğun oldu mu?"],
["Bu ay sınırlarımı tanıdım; alanım artık daha net ve güvenli.","Bu ay sınırlarınla ilgili en önemli fark ettiğin şey ne?"]]}
],
/* ===== NİSAN · Bedenim, Evim ===== */
[
{ad:"Nefesim",bilgi:"Nefes, hem kendiliğinden işleyen hem de isteyerek yönetebildiğimiz nadir beden işlevlerinden biridir; bu yüzden zihinle beden arasında bir köprüdür. Nefes verişini uzatmak kalp atışını yavaşlatır ve sakinleşmeye yardım eder. Bu hafta her gün birkaç kez nefesini fark ediyoruz.",gun:[
["Nefesim beni her an şimdiye geri getirir.","Şu an nefesin nasıl, hızlı mı yavaş mı?"],
["Her nefes verişte biraz daha gevşiyorum.","Gün içinde nefesini tuttuğunu fark ettiğin bir an oldu mu?"],
["Nefesim, yanımda taşıdığım en sadık sakinleştirici.","Hangi durumlarda nefes almayı unutuyorsun?"],
["Derin bir nefes, yeni bir başlangıç.","Üç derin nefes alıp nasıl hissettiğine bakabilir misin?"],
["Bedenim nefesle yumuşar.","Nefes alırken bedeninin neresi genişliyor?"],
["Nefesim, hayatın bana her an verdiği bir hediye.","Temiz hava almayı en sevdiğin yer neresi?"],
["Bu hafta nefesimle dost oldum; o hep yanımdaymış.","Bu hafta nefes sana nasıl yardım etti?"]]},
{ad:"Uyku ve Dinlenme",bilgi:"Uyku, beynin gün boyu biriken duygusal yükü işlediği ve bedenin onarıldığı zamandır. Yetersiz uyku kaygıyı ve öfkeyi artırır, iyi bir uyku duyguları dengeler. Dinlenmek de yalnızca uyumak değildir; zihni boşaltan her an bir dinlenmedir. Bu hafta dinlenmeye izin veriyoruz.",gun:[
["Dinlenmek kazanılması gereken bir ödül değil, bir ihtiyaç.","Dün gece nasıl uyudun?"],
["Bedenim dinlenirken kendini onarıyor.","Uyumadan önce seni ne sakinleştirir?"],
["Yorgunluğumu ciddiye alıyorum.","Bugün yorgunluğunu bedeninde nerede hissediyorsun?"],
["Ekranı kapatıp kendime dönüyorum.","Uyumadan önceki saatini nasıl daha sakin geçirebilirsin?"],
["Kısa bir mola uzun bir günü kurtarabilir.","Gün içinde kendine verebileceğin beş dakikalık mola ne olurdu?"],
["Tembellik etmiyorum, dinleniyorum.","Dinlenirken suçluluk hissediyor musun?"],
["Bu hafta dinlenmeye izin verdim; bedenim teşekkür ediyor.","Bu hafta en iyi nasıl dinlendin?"]]},
{ad:"Hareketin Sevinci",bilgi:"Hareket etmek, kaygı ve çökkün duygular üzerinde etkisi en iyi bilinen doğal yollardan biridir. Bunun için spor salonuna gitmek gerekmez; bir yürüyüş, biraz dans ya da esneme de yeter. Önemli olan hareketi bir ceza değil, bedenle bir sohbet olarak görmek. Bu hafta seni keyiflendiren hareketi arıyoruz.",gun:[
["Bedenim hareket etmeyi seviyor; ona fırsat veriyorum.","Bugün bedenin nasıl hareket etmek istiyor?"],
["Küçük bir yürüyüş, büyük bir ferahlık.","En sevdiğin yürüyüş yolu neresi?"],
["Dans etmek için iyi dans etmem gerekmiyor.","Seni dans ettiren şarkı hangisi?"],
["Esnedikçe bedenim de zihnim de yumuşuyor.","Bugün bedeninin hangi kısmı esnemek istiyor?"],
["Hareket, biriken duyguları dışarı çıkarır.","Bir duyguyu hareketle bıraktığın oldu mu?"],
["Doğada hareket etmek iki kat iyi geliyor.","Bu hafta doğada biraz vakit geçirebilir misin?"],
["Bu hafta bedenimle hareket ettim ve keyif aldım.","Bu hafta en çok hangi hareket iyi geldi?"]]},
{ad:"Bedenime Teşekkür",bilgi:"Çoğumuz bedenimize eleştirel bir gözle bakmaya alıştırıldık. Oysa beden bizi her gün taşıyan, nefes alan, sarılan, iyileşen bir evdir. Bedenimize minnet duymak hem beden algısını hem öz şefkati güçlendirir. Bu hafta bedenine nasıl göründüğü için değil, yaptıkları için teşekkür ediyoruz.",gun:[
["Bedenim beni taşıyan en sadık dostum.","Bedenin bugün senin için ne yaptı?"],
["Ellerim dokunur, sarılır, yaratır.","Ellerinle yapmayı en çok sevdiğin şey ne?"],
["Bedenim yaralarını iyileştirmeyi biliyor.","Bedeninin seni şaşırtan bir iyileşmesini hatırlıyor musun?"],
["Bedenime sevdiğim birine bakar gibi bakıyorum.","Bedeninde sevdiğin bir yer neresi?"],
["Bedenimin ihtiyaçlarını dinliyorum.","Bedenin şu an ne istiyor: su mu, dinlenme mi, hareket mi?"],
["Yaşım, izlerim, çizgilerim; hepsi hikâyemin parçası.","Bedenindeki hangi iz sana bir hikâye anlatıyor?"],
["Bu hafta bedenimi ev bildim; ona minnetle bakıyorum.","Bu hafta bedeninle ilişkinde ne değişti?"]]},
{ad:"Bedenimin Bilgeliği",bilgi:"Beden çoğu zaman zihinden önce bilir. Mideye düşen bir düğüm, omuzlardaki gerginlik ya da göğüsteki bir ferahlık, bize sözcüklerden önce bilgi verir. Bedeni dinlemek sezgilerimizle bağ kurmamıza yardım eder. Bu hafta bedeninin sinyallerine kulak veriyoruz.",gun:[
["Bedenim bana sözcüklerden önce konuşur.","Bugün bedenin sana hangi sinyali verdi?"],
["Omuzlarımı gevşetiyorum; yükümü bir an bırakıyorum.","Gerginliği en çok bedeninin neresinde taşıyorsun?"],
["İçimdeki sezgiye güveniyorum.","Bir şeyin 'içine doğduğu' bir an yaşadın mı?"],
["Bedenimin 'yeter' demesine saygı duyuyorum.","Bedeninin 'dur' dediği bir anı fark ettin mi?"],
["Bedenim ve ben aynı takımdayız.","Bugün bedeninle nasıl iş birliği yapabilirsin?"],
["Rahatlayan beden, rahatlayan zihin.","Seni en hızlı ne gevşetir?"],
["Bu ay bedenimin bilgeliğini dinledim; evim bana iyi bakıyor.","Bu ay bedenin sana ne öğretti?"]]}
],
/* ===== MAYIS · Düşüncelerimi Tartıyorum ===== */
[
{ad:"Düşünce Bir Bulut",bilgi:"Bilişsel terapinin temel fikirlerinden biri şudur: Bizi üzen çoğu zaman olayların kendisi değil, onlar hakkındaki düşüncelerimizdir. Düşünceler gerçek değildir; zihnin ürettiği tahminler ve yorumlardır. Bu hafta düşüncelerini gökyüzünden geçen bulutlar gibi izlemeyi deniyoruz.",gun:[
["Düşüncelerim bulut, ben gökyüzüyüm.","Bugün aklından en çok geçen düşünce ne?"],
["Her düşünceme inanmak zorunda değilim.","Gerçek sandığın ama yalnızca bir düşünce olan bir şey var mı?"],
["Düşünceyi fark etmek ondan bir adım uzaklaşmaktır.","Bir düşünceni '… diye düşünüyorum' diye söylesen ne değişir?"],
["Zihnim bazen abartır; ben sakin kalabilirim.","Zihninin en sık abarttığı konu ne?"],
["Düşünceler geçer; ben kalırım.","Bir zamanlar seni çok meşgul eden ama artık geçmiş bir düşünce var mı?"],
["Zihnime nazik bir gözlemci gibi bakıyorum.","Düşüncelerini izlerken nasıl hissediyorsun?"],
["Bu hafta düşüncelerimi izledim; gökyüzü hep oradaymış.","Bu hafta hangi düşünceyi bırakabildin?"]]},
{ad:"İç Eleştirmenim",bilgi:"İçimizdeki eleştirmen çoğu zaman bizi reddedilmekten ya da hata yapmaktan korumaya çalışır. Ama sesi fazla yükseldiğinde mükemmeliyetçiliğe, utanca ve tükenmeye yol açar. Araştırmalar bizi gerçekten harekete geçirenin öz eleştiri değil öz şefkat olduğunu gösteriyor. Bu hafta iç eleştirmenimizi tanıyıp sesini biraz kısıyoruz.",gun:[
["İç eleştirmenim konuşabilir ama son söz benim.","İç eleştirmenin bugün sana ne dedi?"],
["Hata yapmak öğrenmenin bir yolu.","Son yaptığın bir hatadan ne öğrendin?"],
["Kendimi başkalarıyla değil, dünkü hâlimle karşılaştırıyorum.","Dünden bugüne ne kadar yol aldın?"],
["İç eleştirmenime bir ad verip ona gülümseyebilirim.","İç eleştirmenin bir karakter olsaydı kim olurdu?"],
["Mükemmel değil, yeterince iyi.","'Yeterince iyi' olan bir şeyi bugün kabul edebilir misin?"],
["Kendime yapıcı ve nazik geri bildirim verebilirim.","Bir hatanı nazik bir öğretmen gibi nasıl değerlendirirdin?"],
["Bu hafta iç eleştirmenimin sesini kıstım; kendi sesimi duydum.","Bu hafta kendine nasıl daha nazik davrandın?"]]},
{ad:"Başka Bir Bakış",bilgi:"Aynı olaya farklı açılardan bakabilmek psikolojide 'bilişsel esneklik' olarak bilinir ve sağlamlığın en önemli parçalarından biridir. 'Bu başka nasıl açıklanabilir?' sorusu, sıkıştığımız düşünce kalıplarından çıkmamıza yardım eder. Bu hafta olaylara farklı pencerelerden bakmayı deniyoruz.",gun:[
["Bakış açımı değiştirdiğimde manzara da değişir.","Seni üzen bir olay başka nasıl açıklanabilir?"],
["Her durumun birden fazla anlamı olabilir.","Bugün yaşadığın bir şeye sevdiğin biri nasıl bakardı?"],
["Bir yıl sonra bu ne kadar önemli olacak?","Şu an seni zorlayan şey bir yıl sonra ne ifade edecek?"],
["Zorluğun içinde de bir fırsat saklı olabilir.","Zor bir durumun sana kattığı bir şey var mı?"],
["Başkalarının davranışları her zaman benimle ilgili değil.","Üzerine alındığın ama aslında seninle ilgili olmayan bir şey oldu mu?"],
["Mizah bakış açımı genişletir.","Zor bir durumun komik bir yanını bulabilir misin?"],
["Bu hafta farklı açılardan baktım; dünyam genişledi.","Bu hafta hangi bakış açın değişti?"]]},
{ad:"Şimdiye Dönmek",bilgi:"Zihin gün boyu geçmişle gelecek arasında gidip gelir; geçmişte pişmanlık, gelecekte endişe bulur. Farkındalık çalışmaları, dikkatimizi nazikçe şimdiye getirmenin stresi azalttığını gösteriyor; mandala boyamak da bunun güzel bir yoludur. Bu hafta her gün birkaç kez 'şu an buradayım' diyoruz.",gun:[
["Şu an buradayım ve bu an yeterli.","Şu an duyduğun üç ses ne?"],
["Geçmiş bitti, gelecek henüz gelmedi; ben şimdideyim.","Zihnin bugün daha çok geçmişte mi, gelecekte mi geziniyor?"],
["Bir fincan çayı gerçekten tadarak içiyorum.","Bugün bir şeyi bütün duyularınla yaşadın mı?"],
["Dikkatim dağıldığında nazikçe geri dönüyorum.","Dikkatini şimdiye ne geri getiriyor?"],
["Bu renk, bu çizgi, bu nefes; hepsi şimdi.","Boyarken zihnin nerelere gitti?"],
["Şimdiki an, değiştirebileceğim tek an.","Şu an atabileceğin küçük, iyi bir adım ne?"],
["Bu hafta şimdide kalmayı denedim; hayat burada akıyor.","Bu hafta en çok 'tam oradaydım' dediğin an hangisiydi?"]]},
{ad:"Merakla Düşünmek",bilgi:"Merak, yargının panzehiridir. Kendimize ve başkalarına 'neden böyle?' yerine 'ne oluyor, merak ediyorum' diye yaklaştığımızda savunmaya geçmek yerine öğrenmeye açılırız. Merak aynı zamanda kaygıyı yumuşatan ve ilişkileri güçlendiren bir tutumdur. Bu ayı merakla kapatıyoruz.",gun:[
["Kendime yargıyla değil, merakla bakıyorum.","Bugün kendinde neyi merak ettin?"],
["Bilmediğim şeyler beni zenginleştirir.","Son zamanlarda öğrendiğin yeni bir şey ne?"],
["Başkalarını anlamaya çalışmak kalbimi açar.","Anlamakta zorlandığın birini merak etsen ona ne sorardın?"],
["Soru sormak bazen cevabı bilmekten değerlidir.","Hayata dair hâlâ cevabını aradığın bir soru ne?"],
["Her gün küçük bir keşif.","Bugün ilk kez fark ettiğin bir şey oldu mu?"],
["Merakın yaşı yoktur.","Hangi yeni şeyi denemek istiyorsun?"],
["Bu ay düşüncelerimi tarttım; zihnim artık daha hafif ve meraklı.","Bu ay düşüncelerinle ilgili en değerli keşfin ne?"]]}
],
/* ===== HAZİRAN · Belirsizlikle Yürümek ===== */
[
{ad:"Bilmemekle Barışmak",bilgi:"İnsan beyni belirsizlikten hoşlanmaz; bilinmeyeni çoğu zaman tehlike gibi algılar. Oysa hayatın büyük kısmı belirsizdir ve bunu kabul edebilmek kaygıyı belirgin biçimde azaltır. Bu hafta her şeyi bilmek zorunda olmadığımızı hatırlıyoruz.",gun:[
["Her şeyi bilmek zorunda değilim.","Şu an hayatında belirsiz olan ne?"],
["Bilmemek, yeni olasılıkların kapısıdır.","Bilinmezlikten güzel bir şey çıktığı bir an hatırlıyor musun?"],
["Belirsizlik rahatsız edici olabilir ama tehlikeli değildir.","Belirsizlik bedeninde nasıl hissettiriyor?"],
["Cevaplar zamanla gelir; acele etmem gerekmiyor.","Hangi konuda zamanın cevap vermesini bekleyebilirsin?"],
["Belirsizliğin içinde de güvende olabilirim.","Belirsiz zamanlarda seni ne güvende hissettirir?"],
["Hayat sürprizlerle dolu; hepsi kötü değil.","Hayatının en güzel sürprizi neydi?"],
["Bu hafta bilmemekle biraz daha barıştım.","Bu hafta belirsizlikle ilgili ne fark ettin?"]]},
{ad:"Kontrol Edebildiklerim",bilgi:"Eski filozoflardan bugünkü terapilere uzanan bir bilgelik var: Kontrol edebildiklerimizle edemediklerimizi ayırmak. Enerjimizi değiştiremeyeceğimiz şeylere harcadığımızda tükeniriz; elimizdekine odaklandığımızda güçleniriz. Bu hafta iki liste yapıyoruz: elimde olanlar ve olmayanlar.",gun:[
["Kontrol edebildiklerime odaklanıyorum.","Seni kaygılandıran konuda elinde olan ne?"],
["Değiştiremediğimi kabul etmek yenilgi değil, bir dinlenme.","Değiştiremediğin hâlde uğraştığın bir şey var mı?"],
["Tepkilerim benim elimde.","Bugün bir duruma nasıl tepki vermeyi seçtin?"],
["Başkalarını değil, kendi davranışlarımı yönetebilirim.","Değiştirmeye çalıştığın biri var mı?"],
["Elimdeki küçük şeyler bile fark yaratır.","Bugün elinde olan küçük bir iyilik ne?"],
["Bırakmak da bir güçtür.","Bugün bırakabileceğin bir kontrol çabası var mı?"],
["Bu hafta enerjimi elimdekilere verdim; yüküm hafifledi.","Bu hafta neyi bırakabildin?"]]},
{ad:"Küçük Adımlar",bilgi:"Büyük belirsizlikler karşısında donup kalmak çok insani bir tepkidir. Bu donmayı çözmenin en etkili yolu küçük ve yapılabilir bir adım atmaktır. Küçük başarılar beyne 'yapabiliyorum' mesajı verir ve bir sonraki adımı kolaylaştırır. Bu hafta yolun tamamını değil, yalnızca bir sonraki adımı düşünüyoruz.",gun:[
["Bir sonraki adımı bilmem yeterli.","Bugün atabileceğin en küçük adım ne?"],
["Yavaş da olsa ilerliyorum.","Yavaş ama emin adımlarla ilerlediğin bir konu var mı?"],
["Her küçük adım kutlanmayı hak ediyor.","Bu hafta kutlayabileceğin küçük bir adım ne?"],
["Kusursuz planı beklemeden başlayabilirim.","Ertelediğin bir şeyin ilk adımı ne olurdu?"],
["Durup dinlenmek de yolun parçası.","Yolculuğunda dinlenmeye ihtiyaç duyduğun bir yer var mı?"],
["Adımlarımı attıkça arkamdaki yol uzuyor.","Bir yıl önceki hâline göre nerelerden geçtin?"],
["Bu hafta küçük adımlar attım; yol yürüdükçe açılıyor.","Bu hafta attığın en anlamlı küçük adım neydi?"]]},
{ad:"Cesaret",bilgi:"Cesaret korkusuzluk değildir; korkuya rağmen değer verdiğimiz bir şey için adım atmaktır. Bazen cesaret büyük kararlarda değil, 'yardıma ihtiyacım var' demekte ya da bir duyguyu ilk kez paylaşmakta saklıdır. Bu hafta gündelik hayatın küçük cesaretlerini fark ediyoruz.",gun:[
["Korkuyorum ama yine de adım atabilirim.","Seni korkutan ama yapmak istediğin bir şey ne?"],
["Cesaret bazen sadece 'bugün de kalktım' demektir.","Bugün gösterdiğin sessiz bir cesaret ne?"],
["Kırılgan olabilmek cesaret ister.","Kalbini açmanın cesaret gerektirdiği bir an oldu mu?"],
["Geçmişte de korkularıma rağmen yürüdüm.","Korkmana rağmen yaptığın ve 'iyi ki' dediğin bir şey ne?"],
["Cesaretim büyüdükçe dünyam da büyüyor.","Biraz daha cesur olsan neyi denerdin?"],
["Kadınların cesareti birbirine bulaşır.","Hangi kadın sana cesaret veriyor?"],
["Bu hafta küçük cesaretlerimi gördüm; sandığımdan cesurum.","Bu hafta kendinde hangi cesareti gördün?"]]},
{ad:"Güvende Hissetmek",bilgi:"Belirsizliğin ortasında bile içimizde ve çevremizde güvenli limanlar bulabiliriz. Sevilen bir insan, tanıdık bir alışkanlık, bir koku ya da bir anı, bedene 'güvendesin' mesajı verir. Bu limanları tanımak, zor zamanlarda onlara dönebilmemizi sağlar. Bu ayı kendi limanlarımızı keşfederek kapatıyoruz.",gun:[
["Fırtınada bile sığınabileceğim limanlarım var.","Kendini en güvende hissettiğin yer neresi?"],
["İçimde sakin ve güvenli bir yer taşıyorum.","Gözlerini kapatınca seni güvende hissettiren görüntü ne?"],
["Küçük alışkanlıklarım bana güven veriyor.","Seni rahatlatan gündelik bir alışkanlığın ne?"],
["Güvendiğim insanlar var ve onlara dönebilirim.","Zor bir günde ilk aradığın kim?"],
["Kokular, sesler, tatlar bana evimi hatırlatır.","Sana güven veren bir koku ya da tat ne?"],
["Kendime de güvenli bir liman olabilirim.","Kendini nasıl sakinleştirirsin?"],
["Bu ay belirsizlikle yürüdüm; limanlarım hep yanımdaymış.","Bu ay belirsizlikle ilgili en değerli öğrendiğin ne?"]]}
],
/* ===== TEMMUZ · Bağlarım, Köklerim ===== */
[
{ad:"Köklerim",bilgi:"Nereden geldiğimiz kim olduğumuzu şekillendirir. Ailemizden, kültürümüzden ve geçmişimizden aldığımız değerler, zor zamanlarda bizi ayakta tutan köklerdir. Köklerimizi seçerek de sahiplenebiliriz: iyi geleni alır, işe yaramayanı nazikçe bırakırız. Bu hafta köklerine bakıyoruz.",gun:[
["Köklerim derinde, dallarım güneşe uzanıyor.","Ailenden aldığın en değerli şey ne?"],
["Büyüklerimin dayanıklılığı bende de var.","Ailende dayanıklılığıyla örnek aldığın kim?"],
["Köklerimden iyi geleni alıp gerisini bırakabilirim.","Ailenden gelen ama artık taşımak istemediğin bir şey var mı?"],
["Büyüdüğüm yerler bende yaşıyor.","Çocukluğundan en çok özlediğin yer neresi?"],
["Kendi köklerimi ben de atıyorum.","Kendi hayatında hangi gelenekleri başlattın?"],
["Bana yaşamayı öğretenlere minnet duyuyorum.","Sana hayat dersi veren biri kim?"],
["Bu hafta köklerimi hissettim; sağlam bir toprağa basıyorum.","Bu hafta köklerinle ilgili ne fark ettin?"]]},
{ad:"Kız Kıza Güç",bilgi:"Araştırmalar sosyal desteğin psikolojik sağlamlığın en güçlü kaynaklarından biri olduğunu defalarca gösteriyor. Kadın dostlukları da paylaşma, dinleme ve birlikte gülme yoluyla stresi hafifletir. Bu günlük de böyle bir dostluğun eseri. Bu hafta kız kıza gücümüzü kutluyoruz.",gun:[
["Kız kıza bir araya gelince yükler hafifliyor.","Arkadaşlarınla en son ne zaman doyasıya güldün?"],
["Anlaşıldığımı hissetmek beni iyileştiriyor.","Seni en iyi anlayan arkadaşın kim?"],
["Dostlarım, kendime seçtiğim ailem.","Bir arkadaşının hayatına kattığı en güzel şey ne?"],
["Birbirimizin sevincini de acısını da taşıyabiliriz.","Bir arkadaşının sana destek olduğu bir anı hatırlıyor musun?"],
["Ben de bir arkadaşımın gücüyüm.","Bu hafta bir arkadaşına nasıl iyi gelebilirsin?"],
["Bir araya geldiğimizde neşemiz çoğalıyor.","Arkadaşlarınla yapmayı en çok sevdiğin şey ne?"],
["Bu hafta dostluğumuzun gücünü hissettim; iyi ki varız.","Bu hafta dostluklarınla ilgili ne hissettin?"]]},
{ad:"Yardım İstemek",bilgi:"Çoğumuz güçlü olmayı her şeyi tek başına yapmakla karıştırırız. Oysa yardım istemek, ihtiyaçlarını bilen ve onlara değer veren birinin cesur bir adımıdır. İnsanlar genellikle yardım etmekten mutlu olur; biz bunu çoğu zaman olduğundan zor sanırız. Bu hafta yardım istemenin gücüne bakıyoruz.",gun:[
["Yardım istemek de güçlü olmaktır.","En son ne zaman yardım istedin?"],
["Her şeyi tek başıma taşımak zorunda değilim.","Şu an tek başına taşıdığın bir yük var mı?"],
["Destek almak bana yük değil, nefes alanı verir.","Kimden yardım istemek sana kolay geliyor?"],
["İhtiyacımı açıkça söyleyebilirim.","Şu an neye ihtiyacın olduğunu tek cümleyle söyleyebilir misin?"],
["Bir uzmandan destek almak da kendime bakmanın bir yolu.","Bir uzmanla konuşmanın iyi gelebileceği bir konu var mı?"],
["Başkaları da bana yardım etmekten mutlu olabilir.","Birine yardım ettiğinde ne hissediyorsun?"],
["Bu hafta yükümü paylaşmayı öğrendim; daha hafif yürüyorum.","Bu hafta yardım almakla ilgili ne fark ettin?"]]},
{ad:"İyi ki Varsın",bilgi:"Sevdiklerimize onları neden değerli bulduğumuzu söylemek hem onların hem bizim mutluluğumuzu artırır. Araştırmalar bir teşekkür mektubu yazmanın iyi oluş üzerinde haftalarca süren etkiler bırakabildiğini gösteriyor. Bu hafta hayatımızdaki insanlara 'iyi ki varsın' diyoruz.",gun:[
["Hayatımdaki güzel insanlara minnet duyuyorum.","Bugün kime 'iyi ki varsın' demek istersin?"],
["Sevgimi göstermek için özel bir gün beklemem gerekmiyor.","Sevdiğin birine bugün küçük bir mesaj gönderebilir misin?"],
["Hayatıma dokunan herkes bende bir iz bıraktı.","Hayatına dokunup giden biri kim?"],
["Sevdiklerimin küçük iyiliklerini fark ediyorum.","Bu hafta biri sana nasıl bir iyilik yaptı?"],
["Ben de birinin hayatında 'iyi ki' olabilirim.","Birinin hayatında iyi ki var olduğunu hissettiğin bir an oldu mu?"],
["Bağlarım beni taşıyan bir ağ gibi.","Seni destekleyen insanları saysan kaç kişi olurdu?"],
["Bu hafta sevdiklerimi kutladım; yalnız değilim.","Bu hafta ilişkilerinle ilgili en değerli fark ettiğin ne?"]]},
{ad:"Yeni Bağlar",bilgi:"Bağ kurmanın yaşı ya da zamanı yoktur. Hayatın her evresinde yeni insanlar, yeni topluluklar ve yeni dostluklar mümkündür; komşuyla bir sohbet ya da bir kursta tanışmak bile aidiyet duygusunu besler. Bu ayı yeni bağlara kapımızı aralayarak kapatıyoruz.",gun:[
["Kalbim yeni dostluklara açık.","Son zamanlarda tanıştığın ve sana iyi gelen biri var mı?"],
["Küçük bir selam bile bir bağın başlangıcı olabilir.","Bugün birine içten bir selam verdin mi?"],
["Ait olduğum topluluklar beni besliyor.","Kendini ait hissettiğin bir grup hangisi?"],
["Farklı insanlar dünyamı genişletiyor.","Senden çok farklı olup sana bir şey öğreten biri kim?"],
["Bağ kurmak cesaret, sürdürmek emek ister.","Yeniden canlandırmak istediğin eski bir dostluk var mı?"],
["Ben de birine yeni bir dost olabilirim.","Yeni birinin kendini rahat hissetmesine nasıl yardım edebilirsin?"],
["Bu ay bağlarımı ve köklerimi kutladım; ağım genişliyor.","Bu ay ilişkilerinle ilgili en değerli fark ettiğin ne?"]]}
],
/* ===== AĞUSTOS · Kendime Şefkat ===== */
[
{ad:"Kendime Arkadaşım",bilgi:"Öz şefkat, zor bir an yaşadığımızda kendimize iyi bir arkadaşa davranır gibi davranmaktır. Psikolog Kristin Neff'in araştırmalarına göre öz şefkatin üç parçası var: kendine nezaket, 'bunu yaşayan yalnızca ben değilim' bilinci ve farkındalık. Bu hafta kendimize en iyi arkadaşımız gibi davranıyoruz.",gun:[
["Kendime en iyi arkadaşıma davrandığım gibi davranıyorum.","Zor bir günde en iyi arkadaşına ne söylerdin?"],
["Zorlandığımda yalnız değilim; bunu başkaları da yaşıyor.","Şu an yaşadığın zorluğu başka kimler yaşıyor olabilir?"],
["Elimi kalbime koyup kendime sıcaklık verebilirim.","Elini kalbine koyduğunda ne hissediyorsun?"],
["Kendime nazik davranmayı seçiyorum.","Bugün kendine nasıl bir nezaket gösterebilirsin?"],
["Acımı görmezden gelmeden ona şefkatle bakıyorum.","Kalbinin neresi şu an biraz şefkat istiyor?"],
["Kendimle dostluğum, bütün dostluklarımın temeli.","Kendinle dostluğunu bir cümleyle nasıl anlatırdın?"],
["Bu hafta kendime arkadaş oldum; yanımda biri var: ben.","Bu hafta kendine en çok nasıl destek oldun?"]]},
{ad:"Hatalarım da Benim",bilgi:"Hata yapmak insan olmanın kaçınılmaz bir parçasıdır. Ama çoğumuz hatalarımızla yüzleşmek yerine ya kendimizi acımasızca suçlarız ya da görmezden geliriz. Öz şefkat, hatanın sorumluluğunu alırken kendimizi ezmememizi sağlar. Bu hafta hatalarımıza öğrenmeye açık, yumuşak bir gözle bakıyoruz.",gun:[
["Hatalarım da beni ben yapan yolun parçası.","Hâlâ kendini affedemediğin bir hata var mı?"],
["Hata yapmak değersiz olduğumu göstermez.","Bir hatadan sonra kendine ne söylüyorsun?"],
["Sorumluluk alırken kendimi ezmek zorunda değilim.","Bir hatanın sorumluluğunu nazikçe nasıl alabilirsin?"],
["O zaman bildiğim kadarıyla elimden geleni yaptım.","Geçmişteki kendine o günkü koşullarıyla nasıl bakardın?"],
["Her hata bir öğretmen olabilir.","Bir hatanın sana öğrettiği en değerli şey ne?"],
["Kendimi affetmek, yeniden başlamama izin vermektir.","Bugün kendini neden affetmek istersin?"],
["Bu hafta hatalarıma şefkatle baktım; yüküm hafifledi.","Bu hafta hatalarınla ilişkinde ne değişti?"]]},
{ad:"Yeterince İyi",bilgi:"Mükemmeliyetçilik dışarıdan bir erdem gibi görünse de çoğu zaman kaygıyı, ertelemeyi ve tükenmişliği besler. Çocuk psikiyatrı Winnicott'un 'yeterince iyi anne' kavramı, kusursuzluğun değil yeterli özenin önemli olduğunu hatırlatır. Bu hafta 'yeterince iyi' olmanın rahatlığını deniyoruz.",gun:[
["Mükemmel değil, gerçek olmam yeterli.","Mükemmel olmaya çalıştığın bir alan var mı?"],
["Yeterince iyi, gerçekten yeterince iyidir.","Bugün yeterince iyi yaptığın bir şey ne?"],
["Kusurlarımla da sevilmeye değerim.","Sevdiklerinin hangi kusurlarını seviyorsun?"],
["Yorulduğumda bırakmak da bir seçenek.","Bugün yarım bırakmanın sorun olmadığı bir şey var mı?"],
["Kendimden beklediklerimi biraz yumuşatabilirim.","Kendinden beklentilerinden hangisi biraz fazla?"],
["Değerim yaptıklarıma bağlı değil.","Hiçbir şey başarmasan da değerli olduğunu hissedebiliyor musun?"],
["Bu hafta yeterince iyi oldum; bu aslında çok iyi.","Bu hafta mükemmeliyetçilikten nasıl uzaklaştın?"]]},
{ad:"Kalbimi Dinlendirmek",bilgi:"Başkalarına bakım veren, onların derdini dinleyen insanlar zamanla 'şefkat yorgunluğu' yaşayabilir. Sevdiklerimize iyi bakabilmek için kendi kalbimizi de dinlendirmemiz gerekir. Kendine bakım bir lüks değil, uzun soluklu bir sevginin şartıdır. Bu hafta kalbimizi dinlendiriyoruz.",gun:[
["Kalbime iyi bakıyorum.","Kalbin bugün ne kadar yorgun?"],
["Herkese yetişmek zorunda değilim.","Kimin derdini taşımaktan yoruldun?"],
["Kendime bakmam sevdiklerime de yarar.","Bu hafta kendine nasıl bir bakım verebilirsin?"],
["Kalbimi neşeyle doldurmayı unutmuyorum.","Kalbini en çok ne dolduruyor?"],
["Bazen 'şu an veremiyorum' diyebilirim.","Bu hafta neyi 'şu an veremem' diyerek erteleyebilirsin?"],
["Kalbim dinlenince sevgim tazelenir.","Dinlendikten sonra sevdiklerine nasıl yaklaşıyorsun?"],
["Bu hafta kalbimi dinlendirdim; sevgim tazelendi.","Bu hafta kalbine nasıl iyi baktın?"]]},
{ad:"Şefkatle Konuşmak",bilgi:"Kendimize ve başkalarına kullandığımız kelimeler duygularımızı derinden etkiler. 'Yapamıyorum' ile 'henüz yapamıyorum' arasında küçük ama güçlü bir fark vardır; psikolojide buna 'gelişim zihniyeti' denir. Bu ayı kendimize ve başkalarına daha şefkatli kelimeler seçerek kapatıyoruz.",gun:[
["Kelimelerim kalbimi şekillendirir; onları özenle seçiyorum.","Kendine en sık söylediğin cümle hangisi?"],
["'Yapamıyorum' yerine 'henüz yapamıyorum' diyorum.","Henüz yapamadığın ama öğrenebileceğin bir şey ne?"],
["'Yapmalıyım' yerine 'yapmayı seçiyorum' diyebilirim.","Bugün 'yapmalıyım' dediğin bir şey var mı?"],
["Şefkatli bir ses tonu bana da yakışıyor.","Kendine sevgiyle seslendiğin bir ad var mı?"],
["Başkalarına şefkatle konuşmak beni de iyileştirir.","Bugün birine nazik bir söz söyledin mi?"],
["Sessizlik de bazen en şefkatli cevaptır.","Konuşmak yerine yalnızca dinlemenin iyi geldiği bir an oldu mu?"],
["Bu ay kendime şefkat gösterdim; kalbim yumuşadı ve güçlendi.","Bu ay öz şefkatle ilgili en önemli fark ettiğin ne?"]]}
],
/* ===== EYLÜL · Anlam ve Değerlerim ===== */
[
{ad:"Değerlerim",bilgi:"Değerler, hayatta neye önem verdiğimizi gösteren iç pusulamızdır: dürüstlük, sevgi, özgürlük, adalet, yaratıcılık gibi. Kabul ve Kararlılık Terapisi, değerlerine uygun yaşamanın zor duygular varken bile anlamlı bir hayat kurmayı mümkün kıldığını söyler. Bu hafta senin için gerçekten önemli olanı keşfediyoruz.",gun:[
["Neye önem verdiğimi biliyorum.","Hayatta en önemli bulduğun üç değer ne?"],
["Değerlerim zor kararlarda bana yol gösterir.","Bir kararında değerlerin sana nasıl yardım etti?"],
["Değerlerime uygun yaşadığımda içim huzurlu.","Bugün hangi değerine uygun davrandın?"],
["Benim değerlerim başkalarının beklentilerinden farklı olabilir.","Sana öğretilen ama senin olmayan bir değer var mı?"],
["Küçük davranışlarım da değerlerimi yansıtır.","Değerlerini gündelik hayatına nasıl taşıyorsun?"],
["Değerlerim zamanla derinleşir.","Gençliğinden bu yana hangi değerin daha da önemli hâle geldi?"],
["Bu hafta değerlerimi tanıdım; pusulam elimde.","Bu hafta değerlerinle ilgili ne fark ettin?"]]},
{ad:"Beni Ne Besler",bilgi:"Psikolog Mihaly Csikszentmihalyi, bir işe tamamen dalıp zamanın nasıl geçtiğini unuttuğumuz hâli 'akış' olarak tanımlar. Akış anları hayatımıza anlam ve enerji katar. Bu anlar bazen bir kitap, bazen yemek yapmak, bazen de mandala boyamak olabilir. Bu hafta seni gerçekten besleyen şeyleri arıyoruz.",gun:[
["Beni besleyen şeylere zaman ayırıyorum.","Zamanın nasıl geçtiğini unuttuğun son an neydi?"],
["Ruhumun da açlığı var; onu doyurmayı biliyorum.","Ruhunu en çok ne doyuruyor?"],
["Bir şey yaratmak bana kendimi hatırlatır.","Elinden çıkan bir şeyle en son ne zaman gurur duydun?"],
["Okumak, düşünmek, paylaşmak beni büyütüyor.","Son okuduğun kitaptan aklında kalan bir cümle ne?"],
["Beni besleyenler bazen çok basit şeylerdir.","Seni mutlu eden en basit şey ne?"],
["İçimi dolduran şeyleri çoğaltabilirim.","Seni besleyen bir şeye bu hafta nasıl daha çok yer açarsın?"],
["Bu hafta beni besleyenleri fark ettim; ruhum doydu.","Bu hafta seni en çok ne besledi?"]]},
{ad:"Küçük Anlamlar",bilgi:"Anlam her zaman büyük amaçlarda saklı değildir. Bir dostu dinlemek, bir çiçeği sulamak ya da birine gülümsemek de hayatı anlamlı kılar. Psikiyatrist Viktor Frankl, insanın en zor koşullarda bile anlam bulabileceğini anlatmıştır. Bu hafta gündelik hayatın küçük anlamlarını fark ediyoruz.",gun:[
["Yaptığım küçük şeyler de anlam taşır.","Bugün yaptığın hangi küçük şey anlamlıydı?"],
["Birine dokunmak için büyük bir şey yapmam gerekmiyor.","Birinin gününü güzelleştirdiğin bir an oldu mu?"],
["Zorluklar da hayatıma anlam katabilir.","Zor bir deneyimin sana kattığı anlam ne?"],
["Gündelik işlerim de sevgimin ifadesi olabilir.","Sevgiyle yaptığın gündelik bir iş ne?"],
["Anlam, yaptığım işe kattığım kalptedir.","Bugün hangi işe kalbini kattın?"],
["Hayatım başkalarının hayatına değiyor.","Hayatın kimlerin hayatına dokunuyor?"],
["Bu hafta küçük anlamları topladım; hayatım ne kadar zengin.","Bu hafta en anlamlı küçük an hangisiydi?"]]},
{ad:"İç Pusulam",bilgi:"Hayatta yolumuzu kaybettiğimizi hissettiğimiz zamanlar olur. O anlarda dışarıda cevap aramak yerine içimize dönüp 'Neyi önemsiyorum, nasıl bir insan olmak istiyorum?' diye sormak yönümüzü yeniden bulmamızı sağlar. Bu hafta iç pusulamızla yön buluyoruz.",gun:[
["Pusulam içimde.","Şu an hayatında yön arayan bir alan var mı?"],
["Kaybolduğumda değerlerim beni yeniden bulur.","Kaybolmuş hissettiğinde seni ne toparlıyor?"],
["Nasıl bir insan olmak istediğimi biliyorum.","Seni anlatan bir cümle yazılsa ne yazmasını isterdin?"],
["Başkalarının haritası benim yolum olmak zorunda değil.","Başkalarının beklentisiyle seçtiğin bir yol var mı?"],
["Sezgilerim de pusulamın bir parçası.","Sezgine güvenip 'iyi ki' dediğin bir karar ne?"],
["Yönümü değiştirebilirim; pusula hâlâ bende.","Değiştirmek istediğin bir yön var mı?"],
["Bu hafta iç pusulamı dinledim; yolum aydınlık.","Bu hafta pusulan sana neyi gösterdi?"]]},
{ad:"İz Bırakmak",bilgi:"Hepimiz bu dünyada bir iz bırakırız: sevdiğimiz insanlarda, büyüttüğümüz çocuklarda, dokunduğumuz hayatlarda. Psikolog Erik Erikson, gelecek kuşaklara bir şey bırakma isteğinin yetişkinlikte anlam bulmanın en güçlü yollarından biri olduğunu söyler. Bu ayı bırakmak istediğimiz ize bakarak kapatıyoruz.",gun:[
["Bıraktığım iz, sevgimin izidir.","Arkanda nasıl bir iz bırakmak istersin?"],
["Bildiklerimi paylaşmak beni değerli kılar.","Başkalarına öğretebileceğin bir şey ne?"],
["Bir çocuğun, bir dostun hayatında güzel bir iz olabilirim.","Hayatında iz bırakan biri sana ne kattı?"],
["Küçük iyiliklerim de dalga dalga yayılır.","Bir iyiliğinin yayıldığını gördüğün oldu mu?"],
["Hikâyemi anlatmak da bir mirastır.","Sevdiklerine anlatmak istediğin bir hikâyen var mı?"],
["İzim, ben olduğum için değerli.","Yalnızca senin verebileceğin bir şey ne?"],
["Bu ay anlamımı ve değerlerimi buldum; dünyaya dokunuyorum.","Bu ay hayatının anlamıyla ilgili ne keşfettin?"]]}
],
/* ===== EKİM · Değişimle Esnemek ===== */
[
{ad:"Esneyebilmek",bilgi:"Rüzgârda eğilip devrilmeyen söğüt gibi, sağlam insanlar da katı değil esnektir. Psikolojik esneklik; değişen koşullara uyum sağlayabilmek, planlar bozulduğunda yeni bir yol bulabilmek demektir. Bu hafta katılığımızı biraz yumuşatıp esnemeyi deniyoruz.",gun:[
["Eğiliyorum ama kırılmıyorum.","Son zamanlarda planlarının değiştiği bir an oldu mu?"],
["Rüzgâra göre yelkenimi ayarlıyorum.","Değiştiremediğin bir duruma nasıl uyum sağladın?"],
["Her şey planladığım gibi gitmek zorunda değil.","Plan dışı gelişip güzel biten bir şey hatırlıyor musun?"],
["Esnemek kendimden vazgeçmek değil.","Esnerken bile korumak istediğin şey ne?"],
["Bugün farklı bir yolu denemeye açığım.","Bugün alışkanlığının dışına çıkabileceğin küçük bir şey ne?"],
["Katılaştığımı fark ettiğimde bir nefes alıyorum.","En çok hangi konuda katılaşıyorsun?"],
["Bu hafta esnemeyi denedim; ne kadar güçlü olduğumu gördüm.","Bu hafta nerede esneyebildin?"]]},
{ad:"Vedalar ve Başlangıçlar",bilgi:"Her değişim bir vedayı da içinde taşır: bir dönemle, bir alışkanlıkla, bir insanla ya da eski bir hâlimizle. Vedaların yasını tutmak yeni başlangıçlara yer açar. Bu hafta hem bitenleri onurlandırıyor hem de başlayanlara kapı açıyoruz.",gun:[
["Her son, yeni bir başlangıcın tohumu.","Hayatında yakın zamanda biten bir şey var mı?"],
["Bitenlere teşekkür edip onları uğurlayabilirim.","Veda ettiğin bir döneme ne söylemek isterdin?"],
["Yas tutmak sevgimin bir ifadesi.","Kaybettiğin bir şey için kendine yas izni verdin mi?"],
["Yeni başlangıçlar heyecanla korkuyu birlikte getirir.","Şu an başlamak üzere olduğun yeni bir şey ne?"],
["Eski hâlime teşekkür ediyorum, yenisine merhaba diyorum.","Eski hâlinin hangi yanına veda ediyorsun?"],
["Kapanan kapının ardında açılan pencereler var.","Bir kapı kapandığında açılan bir pencere hatırlıyor musun?"],
["Bu hafta vedalarımı onurlandırdım; yeni başlangıçlara hazırım.","Bu hafta neye veda edip neye merhaba dedin?"]]},
{ad:"Kozadaki Zaman",bilgi:"Tırtıl kelebeğe dönüşmeden önce kozada uzun süre bekler; dışarıdan hiçbir şey olmuyor gibi görünür ama içeride büyük bir dönüşüm yaşanır. Hayatımızda da durgun, belirsiz, 'arada kalmış' dönemler olur ve bu dönemler boşuna değildir. Bu hafta kozadaki zamana sabırla bakıyoruz.",gun:[
["Koza da yolculuğun parçası.","Hayatında 'arada kalmış' hissettiğin bir alan var mı?"],
["Görünmeyen değişimler de değişimdir.","İçinde fark edilmeden değişen bir şey var mı?"],
["Dönüşüm zaman ister; kendime acele ettirmiyorum.","Hangi konuda kendine biraz daha zaman tanıyabilirsin?"],
["Durgunluk, dinlenip güç toplamaktır.","Durgun bir dönemin sonunda güçlendiğin oldu mu?"],
["İçimde bir kelebek büyüyor.","Kozadan çıktığında nasıl bir 'sen' olmak istersin?"],
["Sabır, kendime duyduğum güvenin adı.","Sabretmenin karşılığını aldığın bir şey var mı?"],
["Bu hafta kozama saygı duydum; kanatlarım hazırlanıyor.","Bu hafta sabırla ilgili ne fark ettin?"]]},
{ad:"Yeniden Ayağa Kalkmak",bilgi:"Sağlamlık hiç düşmemek değil, düştükten sonra yeniden kalkabilmektir. Araştırmalar bazı insanların zorlu deneyimlerden sonra daha derin ilişkiler, yeni bir güç ve farklı bir hayat anlayışı geliştirdiğini gösteriyor; buna 'travma sonrası büyüme' denir. Bu hafta geçmişte nasıl ayağa kalktığımızı hatırlıyoruz.",gun:[
["Düştüm ama her seferinde kalktım.","Hayatında yeniden ayağa kalktığın bir an hangisi?"],
["Yaralarım, iyileştiğim yerler.","İyileşmiş bir yaran sana ne öğretti?"],
["Zorluklar beni değiştirdi ama yok etmedi.","Zor bir dönem seni hangi yönde güçlendirdi?"],
["Kalkarken birinin elini tutmak da güzel.","Ayağa kalkarken elini tutan kim oldu?"],
["İçimde hiç sönmeyen bir ateş var.","En karanlık günlerinde seni ne ayakta tuttu?"],
["Her yeni gün yeniden başlamak için bir fırsat.","Yarın yeniden başlamak istediğin bir şey var mı?"],
["Bu hafta ayağa kalkışlarımı hatırladım; ben yeniden doğabilen biriyim.","Bu hafta kendi gücünle ilgili ne fark ettin?"]]},
{ad:"Değişimin Hediyesi",bilgi:"Değişim çoğu zaman önce bir kayıp gibi görünür; hediyesini genellikle geriye dönüp baktığımızda görürüz. Hayatımızdaki önemli değişimlerin bize neler kattığını fark etmek, gelecekteki değişimlere daha güvenle bakmamızı sağlar. Bu ayı değişimin getirdiği hediyeleri sayarak kapatıyoruz.",gun:[
["Değişim, büyümenin başka bir adı.","Hayatındaki büyük bir değişimin sana hediyesi ne oldu?"],
["Değiştikçe kendimi daha iyi tanıyorum.","Bir değişim sırasında kendinle ilgili ne öğrendin?"],
["Mevsimler değişir; ben de değişebilirim.","En sevdiğin mevsim hangisi, neden?"],
["Yeni olan beni de yeniler.","Son zamanlarda denediğin yeni bir şey ne?"],
["Değişime güvenmeyi öğreniyorum.","Gelecekte olmasını umduğun bir değişim ne?"],
["Ben dönüştükçe hayatım da dönüşüyor.","Senin değişimin sevdiklerini nasıl etkiledi?"],
["Bu ay değişimle esnedim; geleceğe güvenle bakıyorum.","Bu ay değişimle ilgili en değerli öğrendiğin ne?"]]}
],
/* ===== KASIM · Şükran ve Küçük Sevinçler ===== */
[
{ad:"Fark Etmek",bilgi:"Beynimiz tanıdık güzellikleri zamanla görmemeye başlar; buna 'alışma' denir. Şükran, bu alışmanın tersine bir egzersizdir: elimizde olanı yeniden fark etmek. Araştırmalar her gün birkaç şeye şükretmenin ruh hâlini iyileştirebildiğini gösteriyor. Bu hafta yeniden görmeye başlıyoruz.",gun:[
["Elimdekileri görmek kalbimi dolduruyor.","Bugün fark ettiğin üç güzel şey ne?"],
["Sıradan bir gün de aslında bir hediye.","Sıradan bir gününde seni mutlu eden ne?"],
["Alıştığım güzellikleri yeniden görüyorum.","Artık fark etmediğin ama çok kıymetli bir şey ne?"],
["Bedenim, evim, sevdiklerim; hepsi bir nimet.","Bugün neye teşekkür etmek istersin?"],
["Zor bir günde bile şükredecek bir şey bulabilirim.","Zor bir günde bile iyi giden bir şey neydi?"],
["Fark ettikçe hayat renkleniyor.","Bugün bir şeye ilk kez görür gibi bakabildin mi?"],
["Bu hafta güzellikleri yeniden fark ettim; hayatım dolu.","Bu hafta fark ettiğin en güzel şey neydi?"]]},
{ad:"Küçük Sevinçler",bilgi:"Mutluluk çoğu zaman büyük olaylardan değil, güne serpiştirilmiş küçük sevinçlerden oluşur: sıcak bir çay, bir kuş sesi, bir mesaj. Bu küçük anlara birkaç saniye daha fazla dikkat vermek etkilerini artırır; buna 'tadını çıkarmak' denir. Bu hafta küçük sevinçleri biriktiriyoruz.",gun:[
["Küçük sevinçler hayatımın çiçekleri.","Bugün seni gülümseten küçük şey neydi?"],
["Bir anın tadını birkaç saniye daha uzatıyorum.","Bugün hangi anın tadını çıkardın?"],
["Sevinç küçük paketlerle gelir.","Bu hafta seni şaşırtan küçük bir sevinç ne oldu?"],
["Kendime küçük sevinçler hazırlayabilirim.","Bugün kendine hangi küçük sevinci hediye edebilirsin?"],
["Sevincimi paylaştıkça büyüyor.","Bugün küçük bir sevincini kiminle paylaştın?"],
["Her günde en az bir güzel an var.","Bugünün en güzel anı neydi?"],
["Bu hafta küçük sevinçlerimi topladım; sepetim dolu.","Bu haftanın en sevdiğin küçük sevinci neydi?"]]},
{ad:"Teşekkür Etmek",bilgi:"Teşekkür etmek yalnızca nezaket değildir; hem söyleyeni hem duyanı iyileştiren bir bağ kurma biçimidir. Kalpten bir teşekkür ilişkileri güçlendirir ve kendimizi daha bağlı hissettirir. Bu hafta hem başkalarına hem kendimize teşekkür ediyoruz.",gun:[
["Teşekkür etmek kalbimi açıyor.","Bugün kime teşekkür etmek istersin?"],
["Bana iyilik yapanları hatırlıyorum.","Hayatında sana en büyük iyiliği yapan kim?"],
["Teşekkürümü söze dökmek sevgimi görünür kılar.","Teşekkür etmeyi unuttuğun biri var mı?"],
["Kendime de teşekkür ediyorum.","Bugün kendine ne için teşekkür edersin?"],
["Bedenime, nefesime, günüme teşekkür ediyorum.","Bugün hayatın sana verdiği bir hediye ne?"],
["Minnet kalbimi yumuşatan bir güç.","Minnet duyduğunda nasıl hissediyorsun?"],
["Bu hafta teşekkür ettim; hem veren hem alan oldum.","Bu hafta en içten teşekkürün kime oldu?"]]},
{ad:"Elimdekiler",bilgi:"Çoğu zaman eksik olana odaklanırız: olmayanlara, gidenlere, henüz gelmeyenlere. Elimizdekine bakmak kıtlık duygusundan bolluk duygusuna geçmemizi sağlar. Bu, zorlukları görmezden gelmek değil; onların yanında var olan güzellikleri de görmektir. Bu hafta elimizdekileri sayıyoruz.",gun:[
["Bugün de teşekkür edecek çok şeyim var.","Elindeki en değerli üç şey ne?"],
["Eksiklerimi değil, sahip olduklarımı sayıyorum.","Bugün eksik değil, tam hissettiğin bir an oldu mu?"],
["Bir narın taneleri gibi, içimde sayısız güzellik var.","İçindeki hangi güzellik seni zenginleştiriyor?"],
["Zorluğu da güzelliği de aynı anda görebilirim.","Zor bir durumun yanında duran bir güzellik ne?"],
["Sahip olduklarım, onlara sevgiyle baktıkça değerleniyor.","Elindekini bugün nasıl daha çok kıymetlendirebilirsin?"],
["Bolluk kalbimin bir hâli.","Kendini en bolluk içinde hissettiğin an ne zamandı?"],
["Bu hafta elimdekileri saydım; sandığımdan çok daha zenginim.","Bu hafta elindekilerle ilgili ne fark ettin?"]]},
{ad:"Paylaştıkça Çoğalan",bilgi:"Araştırmalar başkaları için bir şey yapmanın, kendimiz için yapmaktan daha çok mutluluk verebildiğini gösteriyor. Paylaşmak için çok şeye sahip olmak gerekmez; bir gülümseme, dinlemek, bir sofra da paylaşımdır. Bu ayı paylaştıkça çoğalan şeyleri keşfederek kapatıyoruz.",gun:[
["Paylaştıkça çoğalıyorum.","Bugün neyini paylaşabilirsin?"],
["Zamanımı paylaşmak en değerli hediyem.","Birine zamanını hediye ettiğin son an neydi?"],
["Bir sofrayı paylaşmak kalbi paylaşmaktır.","En sevdiğin ortak sofra anın ne?"],
["Deneyimimi paylaşmak birine yol açabilir.","Deneyimin kimin işine yarayabilir?"],
["Küçük bir iyilik, büyük bir sevinç.","Bu hafta kime küçük bir iyilik yapabilirsin?"],
["Verirken aldığımı fark ediyorum.","Birine bir şey verirken ne hissediyorsun?"],
["Bu ay şükranla baktım; hayatım paylaştıkça çoğalıyor.","Bu ay şükranla ilgili en değerli fark ettiğin şey ne?"]]}
],
/* ===== ARALIK · Yolun Hasadı ===== */
[
{ad:"Geriye Bakmak",bilgi:"Yılın son ayına geldik. Hasat zamanı, ekilenin toplandığı ve emeğin görüldüğü zamandır. Bu hafta geçen yıla dönüp bakıyoruz; yargılamak için değil, anlamak ve onurlandırmak için. Geçmişe şefkatle bakabilmek geleceğe güvenle yürümeyi kolaylaştırır.",gun:[
["Geldiğim yola gururla bakıyorum.","Bu yılı tek kelimeyle anlatsan hangisi olurdu?"],
["Bu yıl yaşadığım her şey beni bugüne getirdi.","Bu yılın en unutulmaz anı hangisiydi?"],
["Zor zamanlarımı da onurlandırıyorum.","Bu yıl seni en çok ne zorladı, nasıl geçtin?"],
["Yolda yanımda olanlara minnet duyuyorum.","Bu yıl yanında olan insanlar kimlerdi?"],
["Bir yıl önceki ben, bugünkü beni görse gurur duyardı.","Bir yıl önceki kendine neyi anlatmak isterdin?"],
["Geçmişime şefkatle bakıyorum; o da benim.","Bu yılın hangi anına şefkatle bakmak istiyorsun?"],
["Bu hafta yoluma baktım; ne çok şey yaşamışım.","Geriye bakınca en çok neyi fark ettin?"]]},
{ad:"Öğrendiklerim",bilgi:"Her yıl okulda öğretilmeyen dersler bırakır: insanlara, kendimize ve hayata dair. Deneyimlerden öğrendiklerimizi fark etmek onları bilgeliğe dönüştürür. Bu hafta yılın sana öğrettiklerini topluyoruz. Bazı dersler acı verici olsa da her biri artık sana ait.",gun:[
["Öğrendiğim her şey artık bana ait.","Bu yıl kendinle ilgili ne öğrendin?"],
["Hayat bana iyi bir öğretmen oldu.","Bu yıl hayatın sana verdiği en önemli ders ne?"],
["İnsanlardan da çok şey öğrendim.","Bu yıl birinden öğrendiğin değerli bir şey ne?"],
["Hatalarım da öğretmenim oldu.","Bu yıl bir hatadan ne öğrendin?"],
["Bilgeliğim yaşadıklarımla büyüyor.","Bugün bir gence vereceğin en önemli öğüt ne olurdu?"],
["Öğrendiklerimi yanımda taşıyorum.","Yeni yıla hangi dersi yanında götürmek istersin?"],
["Bu hafta öğrendiklerimi topladım; daha bilge biriyim.","Bu yılın sana en değerli dersi hangisiydi?"]]},
{ad:"Kendimi Kutlamak",bilgi:"Zihnimiz zorlukları, başardıklarımızdan çok daha kolay hatırlar; buna 'olumsuzluk yanlılığı' denir. Bu hafta bilinçli olarak tersini deniyoruz: yıl boyunca dayandığın, başardığın, büyüdüğün anları fark edip kutluyoruz. Kutlamak kibir değil; kendine 'seni gördüm' demektir.",gun:[
["Bu yıl dayandığım her gün sessiz bir zaferdi.","Bu yıl seni zorlayan ama atlattığın bir an hangisi?"],
["Küçük adımlarım da beni yol aldırdı.","Kimsenin fark etmediği hangi küçük adımı attın?"],
["Zor anlarda bile kendime sahip çıktım.","Kendini en iyi nasıl koruduğunu hatırlıyor musun?"],
["Bu yıl büyüdüm; bunu görmeye hakkım var.","Bu yıl kendinde en çok neyin büyüdüğünü fark ettin?"],
["Bana iyi geleni tanıyor, ona yer açıyorum.","Bu yıl sana en çok ne iyi geldi?"],
["Sevdiklerimle büyüdüm, onlar da benimle.","Bu yıl kim seninle birlikte büyüdü?"],
["Bu hafta kendimi gördüm ve kutladım. Bunu hak ediyorum.","Kendine bir teşekkür cümlesi yazsan ne olurdu?"]]},
{ad:"Bırakmak",bilgi:"Yeni bir yıla girmeden önce taşımak istemediğimiz şeyleri bırakmak yükümüzü hafifletir: kırgınlıklar, işe yaramayan alışkanlıklar, ağır gelen beklentiler. Bırakmak unutmak ya da onaylamak değildir; artık bizi yormasına izin vermemektir. Bu hafta neleri yanımıza almayacağımızı seçiyoruz.",gun:[
["Bana ağır gelenleri bırakmayı seçiyorum.","Yeni yıla taşımak istemediğin bir şey ne?"],
["Bırakmak, kendime yer açmaktır.","Neyi bırakırsan içinde yer açılır?"],
["Affetmek önce beni özgürleştirir.","Bırakmak istediğin bir kırgınlık var mı?"],
["Eski alışkanlıklarıma teşekkür edip onları uğurluyorum.","Artık sana iyi gelmeyen bir alışkanlık ne?"],
["Kontrol edemediklerimi yavaşça bırakıyorum.","Bırakmakta en çok neyle zorlanıyorsun?"],
["Ellerim boşaldıkça yeniye uzanabiliyor.","Ellerin boşalınca neye uzanmak istersin?"],
["Bu hafta bıraktım; daha hafif yürüyorum.","Bu hafta neyi bırakabildin?"]]},
{ad:"Yeni Yola Niyet",bilgi:"Yeni yıl kararları çoğu zaman birkaç hafta içinde unutulur, çünkü genellikle katı hedeflerdir. Niyet ise daha yumuşak ve daha derindir: 'Nasıl bir insan olmak istiyorum, hangi değerle yürümek istiyorum?' Bu hafta yeni yola bir hedef değil, bir niyet koyuyoruz. Yeni sayfa açılıyor; kalem yine sende.",gun:[
["Yeni sayfa açılıyor; kalem yine bende.","Yeni yıl için tek kelimelik niyetin ne?"],
["Hedeflerimi değil, değerlerimi yanıma alıyorum.","Yeni yılda hangi değerle yürümek istiyorsun?"],
["Kendime nazik bir yol arkadaşı olacağım.","Yeni yılda kendine nasıl davranmak istersin?"],
["Küçük adımlarla uzun yollar yürünür.","Yeni yılda atmak istediğin ilk küçük adım ne?"],
["Sevdiklerimle yeni anılar biriktireceğim.","Yeni yılda sevdiklerinle ne yaşamak istersin?"],
["Hayallerime yer açıyorum.","Yeni yılda gerçekleşmesini en çok istediğin hayal ne?"],
["Bu yıl da büyüdüm, hem de çok; yeni yola hazırım.","Yeni yıla kendine bir mesaj bıraksan ne yazardın?"]]}
]
];
const GUN_ADLARI=["Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi","Pazar"];

/* Bir tarihin (YYYY-AA-GG) haftasını bulur.
   Hafta pazartesi başlar; hafta, perşembesinin düştüğü aya aittir (ay sınırında bölünmez). */
function haftaBul(tarih){
  const [y,a,g]=tarih.split("-").map(Number),d=new Date(y,a-1,g);
  const gunNo=(d.getDay()+6)%7, pzt=new Date(y,a-1,g-gunNo), per=new Date(pzt.getFullYear(),pzt.getMonth(),pzt.getDate()+3);
  const ay=per.getMonth(), sira=Math.floor((per.getDate()-1)/7);
  const ayinPersembeleri=Math.floor((new Date(per.getFullYear(),ay+1,0).getDate()-((per.getDate()-1)%7)-1)/7)+1;
  let idx=sira;
  if(ayinPersembeleri===4&&sira>=HAFTA_ATLA[ay])idx=sira+1;   // 4 haftalı ayda bir hafta atlanır
  const h=HAFTALAR[ay][idx];
  const p=n=>String(n).padStart(2,"0");
  return {ay,idx,hafta:h,gunNo,gunAd:GUN_ADLARI[gunNo],guc:h.gun[gunNo][0],soru:h.gun[gunNo][1],
    pazartesi:`${pzt.getFullYear()}-${p(pzt.getMonth()+1)}-${p(pzt.getDate())}`,anahtar:`${per.getFullYear()}-${ay}-${idx}`};
}

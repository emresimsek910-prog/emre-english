
(()=>{"use strict";
const booksData=[
 [
  "A1",
  "a1-morning-bench",
  "The Morning Bench",
  "Sabah Bankı",
  "Ece, parktaki boş bankı küçük bir buluşma yerine çevirir.",
  [
   [
    "the-note",
    "The Little Note",
    "Küçük Not",
    [
     [
      "[1:Ece] [2:goes to the park] [3:every morning].",
      "[1:Ece] [3:her sabah] [2:parka gider]."
     ],
     [
      "[1:On Monday], [2:she sees] [3:a note] [4:on a bench].",
      "[1:Pazartesi günü] [4:bir bankın üzerinde] [3:bir not] [2:görür]."
     ],
     [
      "[1:The note] [2:says], [3:“Do you like music?”]",
      "[1:Notta] [3:“Müzik sever misin?”] [2:yazıyordur]."
     ],
     [
      "[1:Ece likes music], [2:but she does not know] [3:the writer].",
      "[1:Ece müziği sever] [2:ama] [3:notu yazan kişiyi] [2:tanımaz]."
     ],
     [
      "[1:She writes] [2:“Yes”] [3:on a small piece of paper].",
      "[3:Küçük bir kâğıda] [2:“Evet”] [1:yazar]."
     ],
     [
      "[1:She puts] [2:her paper] [3:next to the note] [4:and goes home].",
      "[2:Kâğıdını] [3:notun yanına] [1:koyar] [4:ve eve gider]."
     ]
    ],
    "Where is the note?",
    "On a bench.",
    "In Ece's bag.",
    "At school.",
    "Not bankın üzerinde: on a bench."
   ],
   [
    "two-notes",
    "Two Notes",
    "İki Not",
    [
     [
      "[1:On Tuesday], [2:Ece returns] [3:to the park].",
      "[1:Salı günü] [3:parka] [2:geri döner]."
     ],
     [
      "[1:There are] [2:two notes] [3:on the bench].",
      "[3:Bankın üzerinde] [2:iki not] [1:vardır]."
     ],
     [
      "[1:A new note] [2:says], [3:“I am Murat. I play the guitar.”]",
      "[1:Yeni notta] [3:“Ben Murat. Gitar çalıyorum.”] [2:yazıyordur]."
     ],
     [
      "[1:Ece brings] [2:her blue book] [3:and sits down].",
      "[2:Mavi kitabını] [1:getirir] [3:ve oturur]."
     ],
     [
      "[1:A boy] [2:with a guitar] [3:stops by the bench].",
      "[2:Elinde gitar olan] [1:bir çocuk] [3:bankın yanında durur]."
     ],
     [
      "[1:“Are you ready?”] [2:he asks].",
      "[1:“Hazır mısın?”] [2:diye sorar]."
     ],
     [
      "[1:“I am ready,”] [2:Ece says].",
      "[1:“Hazırım,”] [2:der Ece]."
     ]
    ],
    "What does Murat play?",
    "The guitar.",
    "The piano.",
    "The violin.",
    "Murat notunda gitar çaldığını söyler: I play the guitar."
   ],
   [
    "one-song",
    "One Song",
    "Bir Şarkı",
    [
     [
      "[1:Murat plays] [2:a short song].",
      "[2:Kısa bir şarkı] [1:çalar Murat]."
     ],
     [
      "[1:Ece listens], [2:then opens] [3:the blue book].",
      "[1:Ece dinler], [2:sonra] [3:mavi kitabı] [2:açar]."
     ],
     [
      "[1:There is] [2:a simple song] [3:in the book], [4:too].",
      "[3:Kitapta] [4:da] [2:basit bir şarkı] [1:vardır]."
     ],
     [
      "[1:They sing] [2:it] [3:together].",
      "[2:Şarkıyı] [3:birlikte] [1:söylerler]."
     ],
     [
      "[1:An old woman nearby] [2:smiles] [3:and claps].",
      "[1:Yakındaki yaşlı bir kadın] [2:gülümser] [3:ve alkışlar]."
     ],
     [
      "[1:Ece and Murat] [2:come back] [3:on Friday] [4:with one more song].",
      "[1:Ece ile Murat] [3:cuma günü] [4:bir şarkı daha getirerek] [2:geri gelir]."
     ]
    ],
    "What do Ece and Murat do together?",
    "They sing a song.",
    "They write a book.",
    "They buy a guitar.",
    "They sing it together ifadesi birlikte şarkıyı söylediklerini anlatır."
   ]
  ]
 ],
 [
  "A2",
  "a2-postcard-next-stop",
  "A Postcard to the Next Stop",
  "Bir Sonraki Durağa Kartpostal",
  "Ali, yanlış otobüse bindiğinde bir kartpostal sayesinde şehrin yeni bir köşesini tanır.",
  [
   [
    "wrong-bus",
    "The Wrong Bus",
    "Yanlış Otobüs",
    [
     [
      "[1:Ali wanted to visit his aunt] [2:after lunch], [3:so he ran to the bus stop].",
      "[2:Öğle yemeğinden sonra] [1:teyzesini ziyaret etmek isteyen Ali] [3:otobüs durağına koştu]."
     ],
     [
      "[1:He read the number too quickly] [2:and got on the wrong bus].",
      "[1:Numarayı aceleyle okudu] [2:ve yanlış otobüse bindi]."
     ],
     [
      "[1:After ten minutes], [2:the shops outside the window] [3:looked unfamiliar].",
      "[1:On dakika sonra] [2:camın dışındaki dükkânlar] [3:ona yabancı gelmeye başladı]."
     ],
     [
      "[1:He asked the driver] [2:where to get off].",
      "[2:Nerede inmesi gerektiğini] [1:şoföre sordu]."
     ],
     [
      "[1:The driver said], [2:“Get off at the next stop] [3:and cross the road.”]",
      "[1:Şoför] [2:“Bir sonraki durakta in] [3:ve karşıya geç,” dedi]."
     ]
    ],
    "Why did Ali get on the wrong bus?",
    "He read the number too quickly.",
    "The bus stop was closed.",
    "His aunt told him to take it.",
    "Numarayı aceleyle okuduğu için yanlış otobüse bindi."
   ],
   [
    "market",
    "A Stop at the Market",
    "Pazarda Bir Durak",
    [
     [
      "[1:Ali got off] [2:near an outdoor market].",
      "[1:Ali] [2:açık hava pazarının yakınında] [1:indi]."
     ],
     [
      "[1:He could smell fresh bread] [2:and hear people calling to one another].",
      "[1:Taze ekmek kokusunu alabiliyor] [2:ve insanların birbirine seslendiğini duyabiliyordu]."
     ],
     [
      "[1:While he was waiting], [2:he saw a postcard] [3:with a picture of the market].",
      "[1:Beklerken] [3:pazarın resminin olduğu] [2:bir kartpostal gördü]."
     ],
     [
      "[1:His aunt collected postcards], [2:so he decided to buy it for her].",
      "[1:Teyzesi kartpostal biriktirdiği için] [2:kartı ona almaya karar verdi]."
     ],
     [
      "[1:The seller wrapped it in brown paper] [2:and showed Ali the right bus stop].",
      "[1:Satıcı kartı kahverengi kâğıda sardı] [2:ve Ali'ye doğru otobüs durağını gösterdi]."
     ]
    ],
    "What did Ali buy?",
    "A postcard.",
    "A loaf of bread.",
    "A bus pass.",
    "Ali, teyzesinin koleksiyonu için pazarın resmini taşıyan bir kartpostal aldı."
   ],
   [
    "home",
    "An Unexpected Gift",
    "Beklenmedik Hediye",
    [
     [
      "[1:Ali arrived at his aunt’s flat] [2:half an hour late].",
      "[1:Ali teyzesinin evine] [2:yarım saat geç vardı]."
     ],
     [
      "[1:He told her about the wrong bus] [2:and gave her the postcard].",
      "[1:Yanlış otobüse nasıl bindiğini anlattı] [2:ve kartpostalı ona verdi]."
     ],
     [
      "[1:She looked at the picture] [2:for a long time].",
      "[1:Kadın resme] [2:uzun süre baktı]."
     ],
     [
      "[1:“My first job was at that market,”] [2:she said].",
      "[1:“İlk işim o pazardaydı,”] [2:dedi]."
     ],
     [
      "[1:Next Saturday, they planned to go back together] [2:and find the bread stall she remembered].",
      "[1:Sonraki cumartesi birlikte pazara dönüp] [2:teyzesinin hatırladığı ekmek tezgâhını bulmayı planladılar]."
     ]
    ],
    "Why was the picture special to Ali's aunt?",
    "Her first job was at that market.",
    "It showed her own flat.",
    "She drew the picture herself.",
    "Teyzesinin ilk işi resimde görülen pazardaydı."
   ]
  ]
 ],
 [
  "B1",
  "b1-the-shared-table",
  "The Shared Table",
  "Ortak Masa",
  "Bir mahalle tamir buluşması, kırık eşyalarla birlikte eski bir anlaşmazlığı da onarır.",
  [
   [
    "before-opening",
    "Before the Doors Open",
    "Kapılar Açılmadan Önce",
    [
     [
      "[1:On the morning of the repair café], Elif found three chairs outside the library and no sign of the volunteer who had promised to bring tools.",
      "[1:Tamir buluşmasının yapılacağı sabah] Elif kütüphanenin önünde üç sandalye gördü, ama alet getirme sözü veren gönüllüden eser yoktu."
     ],
     [
      "Her brother Cem said [1:they could postpone the event], but Elif had already invited people who did not use the neighbourhood’s group chat.",
      "Erkek kardeşi Cem [1:etkinliği erteleyebileceklerini] söyledi, ama Elif mahalle sohbet grubunu kullanmayan insanları çoktan davet etmişti."
     ],
     [
      "[1:Instead of sending everyone home], she put a sheet of paper on the door: [2:“Bring what you can. We’ll find a way.”]",
      "[1:Herkesi eve göndermek yerine] kapıya bir kâğıt astı: [2:“Elinizden ne geliyorsa getirin. Bir yolunu buluruz.”]"
     ],
     [
      "The first visitor was their neighbour Nermin, who carried [1:a broken desk lamp] and a toolbox that looked as old as the lamp.",
      "İlk gelen komşuları Nermin oldu. Elinde [1:bozuk bir masa lambası] ve lamba kadar eski görünen bir alet çantası vardı."
     ],
     [
      "[1:“I can lend these,”] she said, [2:“if somebody can show me how to use them.”]",
      "[1:“Bunları ödünç verebilirim,”] dedi, [2:“yeter ki biri bana nasıl kullanacağımı göstersin.”]"
     ]
    ],
    "Why didn't Elif simply cancel?",
    "Some invited neighbours could not see the group chat.",
    "The library had already bought new tools.",
    "Nermin had fixed the chairs the night before.",
    "Herkes mesaj grubunu kullanmadığı için iptal haberi bütün davetlilere ulaşmayabilirdi."
   ],
   [
    "which-problem",
    "Which Problem Comes First?",
    "Önce Hangi Sorun?",
    [
     [
      "[1:Cem and Nermin] had not spoken much since an argument about noise the previous winter.",
      "[1:Cem ile Nermin] önceki kış gürültü yüzünden tartıştıklarından beri pek konuşmamışlardı."
     ],
     [
      "Now she held the lamp steady while he looked at the loose switch, and each of them asked [1:the other’s permission] before touching anything.",
      "Şimdi Cem gevşek düğmeye bakarken Nermin lambayı sabit tutuyordu. Bir şeye dokunmadan önce ikisi de [1:birbirinden izin] istiyordu."
     ],
     [
      "At another table, a teenager showed two older visitors [1:how to find a missing manual online], while Elif wrote a list of repairs that were too risky to try.",
      "Başka bir masada bir genç, iki yaşlı konuğa [1:kayıp bir kullanım kılavuzunu internette nasıl bulacaklarını] gösterirken Elif denemesi fazla riskli tamirleri listeledi."
     ],
     [
      "They set the lamp aside when they noticed damage to its electrical cord; [1:making it safe mattered more] than finishing it that day.",
      "Kablonun hasarlı olduğunu görünce lambayı kenara ayırdılar; [1:güvenli olması] o gün işi bitirmekten [1:daha önemliydi]."
     ],
     [
      "At the end of the morning Nermin said, [1:“Would you help me find a repair shop?”] Cem wrote down two addresses and offered to go with her.",
      "Sabahın sonunda Nermin, [1:“Bir tamirci bulmama yardım eder misin?”] diye sordu. Cem iki adres yazdı ve ona eşlik etmeyi teklif etti."
     ]
    ],
    "Why did they set the lamp aside?",
    "It had a damaged electrical cord and needed safer handling.",
    "Its owner no longer wanted it.",
    "The tools had already been taken away.",
    "Tamiri bitirmekten önce güvenlik geldi; hasarlı kablo nedeniyle lambayı kendileri onarmaya çalışmadılar."
   ],
   [
    "next-month",
    "Next Month's Table",
    "Gelecek Ayın Masası",
    [
     [
      "The library counted [1:only six completed repairs], although more than twenty objects had arrived.",
      "Kütüphane [1:yalnızca altı tamamlanmış tamir] saydı, oysa yirmiden fazla eşya gelmişti."
     ],
     [
      "Elif was disappointed until she read the visitors’ notes: somebody had learned to sew a button, and somebody else had found a neighbour who could repair bikes.",
      "Elif başta hayal kırıklığına uğradı, ta ki ziyaretçi notlarını okuyana kadar: biri düğme dikmeyi öğrenmiş, bir başkası bisiklet tamir edebilen bir komşu bulmuştu."
     ],
     [
      "[1:Instead of using only the repair total], she added a second line to the report: [2:“Skills shared and next steps agreed.”]",
      "[1:Yalnızca tamir sayısını kullanmak yerine] rapora ikinci bir satır ekledi: [2:“Paylaşılan beceriler ve kararlaştırılan sonraki adımlar.”]"
     ],
     [
      "A week later Cem and Nermin carried the lamp back into the library. It had been fixed by a professional, but [1:they had made the lampshade together].",
      "Bir hafta sonra Cem ile Nermin lambayı kütüphaneye getirdi. Bir usta lambayı tamir etmişti ama [1:abajur başlığını birlikte yapmışlardı]."
     ],
     [
      "They put it on the longest table, ready for the next month’s visitors, and nobody needed to ask anymore [1:whose place it was].",
      "Gelecek ayın ziyaretçileri için lambayı en uzun masaya koydular; artık kimsenin [1:buranın kime ait olduğunu] sormasına gerek yoktu."
     ]
    ],
    "Why did Elif change the report?",
    "Completed repairs alone missed the skills and connections people gained.",
    "The library wanted her to hide the broken items.",
    "No visitor had written a note.",
    "Tamir sayısı, öğrenilen becerileri ve komşuların kurduğu bağlantıları göstermeye yetmiyordu."
   ]
  ]
 ],
 [
  "B2",
  "b2-the-quiet-route",
  "The Quiet Route",
  "Sessiz Güzergâh",
  "Bir kent, yolculuk süresi verisiyle insanların gerçekte kullandığı yollar arasındaki farkı keşfeder.",
  [
   [
    "clean-map",
    "A Clean Map",
    "Sade Bir Harita",
    [
     [
      "When the city announced a new route planner, [1:the map looked remarkably simple]: blue lines for buses, green lines for walking, and time estimates precise to the minute.",
      "Kent yönetimi yeni bir yol planlayıcısı duyurduğunda [1:harita son derece sade görünüyordu]: otobüsler için mavi, yürüyüş için yeşil çizgiler ve dakikasına kadar hesaplanmış süreler."
     ],
     [
      "For the launch demonstration, planner Selin chose a trip from the station to the clinic. The shortest route went along a wide road and across two busy junctions.",
      "Tanıtım gösterimi için planlamacı Selin istasyondan sağlık merkezine bir yolculuk seçti. En kısa yol geniş bir cadde boyunca uzanıyor ve iki işlek kavşaktan geçiyordu."
     ],
     [
      "A resident named Orhan pointed out that his father walked to the same clinic every week, but [1:never took that route].",
      "Orhan adlı bir mahalleli, babasının her hafta aynı sağlık merkezine yürüdüğünü ama [1:bu güzergâhı hiç kullanmadığını] belirtti."
     ],
     [
      "“Is it slower the other way?” Selin asked. “Yes,” Orhan said, “but [1:being able to cross without rushing] saves him something your map does not measure.”",
      "“Diğer yol daha mı yavaş?” diye sordu Selin. “Evet,” dedi Orhan, “ama [1:acele etmeden karşıya geçebilmek], haritanızın ölçmediği bir kolaylık sağlıyor.”"
     ],
     [
      "The team made [1:a note rather than a promise]. They had never collected data about crossings, and publishing an unsupported safety score would mislead people.",
      "Ekip [1:söz vermek yerine not aldı]. Geçitlerle ilgili hiç veri toplamamışlardı; kanıtsız bir güvenlik puanı yayımlamak insanları yanıltabilirdi."
     ]
    ],
    "What did the planner fail to account for?",
    "Whether a route let some people cross comfortably.",
    "Whether the clinic opened before the station.",
    "How many kilometres all bus routes covered.",
    "Sistem yürüyüş süresini ölçüyordu; karşıya acele etmeden geçmenin değerini ölçmüyordu."
   ],
   [
    "listen-first",
    "What the Reports Missed",
    "Raporların Göstermediği",
    [
     [
      "Over the following month, Selin’s team [1:walked the routes] with residents instead of asking them to rank anonymous lines on a screen.",
      "Sonraki ay boyunca Selin'in ekibi insanlardan ekrandaki isimsiz çizgileri sıralamalarını istemek yerine mahallelilerle [1:güzergâhları yürüdü]."
     ],
     [
      "The slowest route on the map included benches, a sheltered passage beside a market and a crossing with a longer green signal.",
      "Haritadaki en yavaş yolun üzerinde banklar, pazarın yanında üstü kapalı bir geçit ve yeşil ışığı daha uzun yanan bir yaya geçidi vardı."
     ],
     [
      "However, after heavy rain the sheltered passage collected water; [1:one traveller’s advantage] became another traveller’s obstacle.",
      "Ancak yoğun yağmurda üstü kapalı geçitte su birikiyordu; [1:bir yolcunun avantajı] başka bir yolcunun engeline dönüşüyordu."
     ],
     [
      "Rather than classify each route as good or bad, the team decided to [1:describe the relevant features] and include dates for their observations.",
      "Ekip her rotayı iyi ya da kötü diye sınıflandırmak yerine [1:önemli özellikleri tarif etmeye] ve gözlem tarihlerini eklemeye karar verdi."
     ],
     [
      "They created separate settings for fewer busy crossings and more rest points, but [1:kept the original fastest option] for people who still wanted it.",
      "Daha az yoğun geçit ve daha çok dinlenme noktası için ayrı seçenekler eklediler, ama isteyenler için [1:ilk hızlı güzergâh seçeneğini korudular]."
     ]
    ],
    "Why did the team describe route features rather than give a single score?",
    "A feature could help or hinder different travellers in different conditions.",
    "The team could not estimate time at all.",
    "Every resident wanted a single shortest route.",
    "Aynı özellik, yağmur veya hareket kısıtlılığı gibi koşullara göre farklı kişiler için farklı sonuç doğurabiliyordu."
   ],
   [
    "two-minutes",
    "Two More Minutes",
    "İki Dakika Daha",
    [
     [
      "A month after the update, the software reported that most commuters still selected the fastest route, so [1:the new settings looked unnecessary at first glance].",
      "Güncellemeden bir ay sonra yazılım, işe gidip gelenlerin çoğunun hâlâ en hızlı rotayı seçtiğini gösterdi; [1:yeni ayarlar ilk bakışta gereksiz görünüyordu]."
     ],
     [
      "Selin asked the team [1:to disaggregate the figures] before deciding which settings to remove.",
      "Selin, hangi ayarların kaldırılacağına karar vermeden önce ekipten [1:verileri gruplara ayırmasını] istedi."
     ],
     [
      "Regular travellers with little schedule flexibility valued the fastest route, while trips to clinics and public offices used the other settings much more often.",
      "Zamanı kısıtlı düzenli yolcular en hızlı rotayı önemsiyordu; sağlık merkezlerine ve kamu kurumlarına gidenler diğer ayarları çok daha sık kullanıyordu."
     ],
     [
      "Orhan’s father did not call his route safer; he said that now, [1:with two extra minutes], he could stop and watch the market open.",
      "Orhan'ın babası rotasının daha güvenli olduğunu söylemedi. Artık [1:iki dakika fazladan ayırarak] durup pazarın açılışını izleyebildiğini söyledi."
     ],
     [
      "The team kept the time estimate alongside the features. [1:Speed was useful information]; it no longer pretended to answer the whole question.",
      "Ekip süre tahminini özelliklerin yanında bıraktı. [1:Hız yararlı bir bilgiydi]; artık tek başına bütün soruyu yanıtlıyormuş gibi sunulmuyordu."
     ]
    ],
    "What showed that the additional settings were useful?",
    "Trips to clinics and public offices selected them more often.",
    "Every commuter abandoned the fastest setting.",
    "Orhan's father demanded that all time estimates disappear.",
    "Toplam kullanım oranı, sağlık ve kamu kurumu yolculuklarındaki ayrı ihtiyacı saklıyordu."
   ]
  ]
 ],
 [
  "C1",
  "c1-what-the-record-kept",
  "What the Record Kept",
  "Kaydın Sakladıkları",
  "Bir arşivci, kamu kayıtlarındaki eksikliği doldurmadan görünür kılmanın yolunu arar.",
  [
   [
    "gap",
    "A Gap with Neat Edges",
    "Düzgün Kenarlı Bir Boşluk",
    [
     [
      "The archive’s new timeline was intended [1:to make a contested period legible] to visitors who had neither the time nor the training to consult dozens of boxes.",
      "Arşivin yeni zaman çizelgesi, onlarca kutuyu inceleyecek zamanı veya eğitimi olmayan ziyaretçiler için [1:tartışmalı bir dönemi anlaşılır kılmayı] amaçlıyordu."
     ],
     [
      "Derya noticed that the records were unusually complete until a committee stopped meeting. For nine months there were no minutes, though regular payments to the building caretaker continued.",
      "Derya, komite toplantıları sona erene dek kayıtların alışılmadık ölçüde eksiksiz olduğunu fark etti. Dokuz ay boyunca tutanak yoktu ama bina görevlisine düzenli ödeme sürüyordu."
     ],
     [
      "The designer suggested [1:rounding the gap into a transition]: a short sentence saying that public activity had slowed.",
      "Tasarımcı [1:boşluğu pürüzsüz bir geçişe dönüştürmeyi] önerdi: Kamusal etkinliklerin yavaşladığını söyleyen kısa bir cümle."
     ],
     [
      "That seemed plausible, but Derya could not tell whether the minutes were lost, meetings had moved elsewhere, or decisions were being made without anyone keeping a formal record.",
      "Bu akla yatkındı fakat Derya tutanakların kaybolup kaybolmadığını, toplantıların başka yere taşınıp taşınmadığını ya da kararların resmî kayıt tutulmadan alınıp alınmadığını bilmiyordu."
     ],
     [
      "[1:An empty span is evidence of missing evidence], she wrote in her notes; it does not establish which of those explanations is true.",
      "Derya notlarına şöyle yazdı: [1:Boşluk, kanıtın eksik olduğunun göstergesidir]; olası açıklamalardan hangisinin doğru olduğunu kanıtlamaz."
     ]
    ],
    "What did Derya reject in the proposed transition?",
    "Treating one plausible explanation as an established fact.",
    "Showing any dates from the committee's records.",
    "Displaying evidence that funds continued to be paid.",
    "Eksik tutanaklar bir boşluk olduğunu gösteriyordu, fakat kamusal etkinliğin azaldığını kanıtlamıyordu."
   ],
   [
    "perspectives",
    "The Shape of a Recollection",
    "Hatıranın Biçimi",
    [
     [
      "A former secretary remembered a crowded meeting behind a bakery. Another resident remembered that the committee discussed very little after the rent dispute.",
      "Eski bir sekreter, bir fırının arkasında yapılan kalabalık bir toplantıyı hatırlıyordu. Başka biri ise kira anlaşmazlığından sonra komitenin pek az konuyu ele aldığını anımsıyordu."
     ],
     [
      "The two recollections were not necessarily incompatible, but [1:each attached weight to a different event]. One person remembered attendance; the other remembered results.",
      "Bu iki anı zorunlu olarak birbiriyle çelişmiyordu ama [1:her biri farklı bir olaya ağırlık veriyordu]. Biri katılımı, diğeri sonuçları hatırlıyordu."
     ],
     [
      "Derya wrote an interview summary and returned it to both contributors, asking them to correct anything that [1:confused their words with her interpretation].",
      "Derya bir görüşme özeti yazıp iki katılımcıya da geri gönderdi; [1:kendi sözleriyle Derya’nın yorumunu birbirine karıştıran] yerleri düzeltmelerini istedi."
     ],
     [
      "The secretary added that she remembered the bakery because the room smelled of yeast, not because she was certain it hosted an official meeting.",
      "Sekreter, fırını hatırlamasının nedeninin odanın maya kokması olduğunu ekledi; orada resmî toplantı yapıldığından emin değildi."
     ],
     [
      "That clarification did not make her memory worthless. It [1:narrowed the claim the archive could responsibly make] while preserving the detail that had prompted the question.",
      "Bu açıklama anıyı değersiz kılmadı. Soruyu doğuran ayrıntıyı korurken [1:arşivin sorumlulukla ileri sürebileceği iddianın kapsamını daralttı]."
     ]
    ],
    "What did returning the interview summary help establish?",
    "Which details belonged to memory and which claims were interpretation.",
    "That both residents had attended exactly the same meeting.",
    "That sensory memories cannot be used in an archive.",
    "Özetin iadesi, anıdaki duyusal ayrıntının resmî bir toplantıya ilişkin kesin kanıt sayılamayacağını açığa çıkardı."
   ],
   [
    "visible-gap",
    "Leaving the Gap Visible",
    "Boşluğu Görünür Bırakmak",
    [
     [
      "The timeline eventually used three kinds of labels: documented, remembered, and not yet established. The nine-month space remained, rather than being dressed up as a period of inactivity.",
      "Son çizelgede üç tür etiket kullanıldı: belgelenmiş, hatırlanan ve henüz doğrulanmamış. Dokuz aylık boşluk, faaliyetsizlik dönemi gibi sunulmadan yerinde durdu."
     ],
     [
      "The designer worried that [1:too many qualifications] would make the exhibit hard to follow. Derya agreed and put a single accessible explanation beside the gap, with fuller sources available on request.",
      "Tasarımcı [1:fazla sayıda nitelemenin] sergiyi izlemeyi zorlaştıracağından endişeliydi. Derya bunu haklı buldu ve boşluğun yanına sade bir açıklama koydu; isteyenler ayrıntılı kaynaklara ulaşabiliyordu."
     ],
     [
      "Months later a visitor brought a photograph of the bakery meeting with a precise date pencilled on the back. That established when people had gathered, not what they had decided.",
      "Aylar sonra bir ziyaretçi fırın toplantısının arkasına kesin bir tarih kurşun kalemle yazılmış fotoğrafını getirdi. Bu, insanların ne zaman toplandığını gösteriyordu, neye karar verdiklerini değil."
     ],
     [
      "Derya moved one label on the wall. She kept the others where they were and noted that [1:the new evidence was a refinement, not a resolution].",
      "Derya duvardaki etiketlerden birini taşıdı. Diğerlerini yerinde bıraktı ve [1:yeni kanıtın nihai bir çözüm değil, daha kesin bir ayrıntı olduğunu] belirtti."
     ],
     [
      "A visitor said that the empty part no longer looked like a mistake. It looked like [1:a question someone had bothered to mark].",
      "Bir ziyaretçi boş bölümün artık bir hata gibi görünmediğini söyledi. [1:Birinin işaretlemeye değer bulduğu bir soruya] benziyordu."
     ]
    ],
    "Why did the photograph not close the entire gap?",
    "It dated a gathering without establishing what was decided.",
    "It proved the secretary had never visited the bakery.",
    "It had no date or identifiable setting.",
    "Fotoğraf toplanma zamanına dair bilgi veriyor, fakat alınan kararların içeriğini göstermiyordu."
   ]
  ]
 ],
 [
  "C2",
  "c2-light-in-reserve",
  "Light in Reserve",
  "Yedekteki Işık",
  "Bir optik atölyesindeki başarısız sipariş, kusur, belirsizlik ve kusursuzluk arasındaki ayrımları ortaya çıkarır.",
  [
   [
    "order",
    "The Commission",
    "Sipariş",
    [
     [
      "The glassmaker was commissioned to restore the station’s old lamp to its original appearance, a phrase whose [1:apparent precision concealed] the fact that no one could say which of its several restorations counted as original.",
      "Cam ustasından istasyonun eski lambasını ilk görünümüne döndürmesi istendi. Bu ifadenin [1:görünürdeki kesinliği] lambanın çeşitli onarımlarından hangisinin ilk hâl sayılacağını kimsenin bilmediği gerçeğini [1:gizliyordu]."
     ],
     [
      "The committee produced an undated photograph and a newly printed specification, then treated the two documents as mutually corroborating, although the specification had been drawn up from that very photograph.",
      "Kurul tarihsiz bir fotoğraf ve yeni basılmış bir şartname sundu, sonra bunları birbirini doğrulayan iki belge saydı; oysa şartname tam da o fotoğrafa dayanılarak hazırlanmıştı."
     ],
     [
      "Eren did not challenge the commission on that ground. He asked instead whether the objective was to [1:imitate an appearance] or [2:reinstate a use], a distinction they initially regarded as an unnecessary complication.",
      "Eren siparişe bu gerekçeyle itiraz etmedi. Amacın [1:bir görünümü taklit etmek] mi yoksa [2:bir işlevi geri kazandırmak] mı olduğunu sordu. Kurul başta bu ayrımı gereksiz bir zorluk olarak gördü."
     ],
     [
      "A clear pane would resemble the photograph; a rippled one would spread light over the steps. The difference would be almost invisible until nightfall, when the people who used the steps would cease to be the people assessing the contract.",
      "Saydam bir cam fotoğrafa daha çok benzeyecekti; dalgalı cam ışığı basamaklara yayacaktı. Fark, basamakları kullananların sözleşmeyi değerlendirenlerle aynı kişiler olmaktan çıkacağı geceye dek neredeyse görülmeyecekti."
     ],
     [
      "The committee asked for a flawless replica. Eren put the word flawless in his notebook, [1:leaving a conspicuous margin beside it].",
      "Kurul kusursuz bir kopya istedi. Eren, kusursuz sözcüğünü defterine yazdı ve [1:yanında dikkat çekecek kadar geniş bir boşluk bıraktı]."
     ]
    ],
    "What makes the apparent agreement between the two documents weak?",
    "They rest on the same source rather than independent evidence.",
    "The photograph plainly shows a different station.",
    "The specification was drawn up before the lamp existed.",
    "Şartname aynı fotoğraftan üretildiği için iki ayrı belgenin varlığı bağımsız doğrulama sağlamaz."
   ],
   [
    "trial",
    "Trial of the Two Panes",
    "İki Camın Denemesi",
    [
     [
      "Eren made two panes, resisting the temptation to label either as the authentic one. He installed them on consecutive evenings, asking observers to describe what changed [1:before inviting them to express a preference].",
      "Eren iki cam üretti ve ikisinden birini asıl örnek olarak etiketleme isteğine direndi. Camları art arda iki akşam taktı; gözlemcilerden [1:tercih belirtmelerini istemeden önce] neyin değiştiğini anlatmalarını istedi."
     ],
     [
      "The photographs of the trial were inconclusive, partly because the camera adjusted its exposure so that both flights of steps appeared equally visible. A camera designed to compensate for darkness had [1:effaced the very contrast] the trial was meant to expose.",
      "Deneme fotoğrafları kesin bir sonuç vermedi; bunun bir nedeni kameranın pozlamayı iki merdiven de eşit ölçüde görünür olacak biçimde ayarlamasıydı. Karanlığı telafi etmek için tasarlanan kamera, denemenin ortaya çıkarmayı amaçladığı [1:farkın ta kendisini silmişti]."
     ],
     [
      "One observer described the rippled pane as imprecise. A cleaner offered a more practical account: with the margins lit, she could see where rain collected and start with that section.",
      "Bir gözlemci dalgalı camı kusurlu buldu. Bir temizlik görevlisi daha pratik bir açıklama yaptı: Kenarlar aydınlandığında yağmur suyunun nerede biriktiğini görebiliyor ve işe oradan başlayabiliyordu."
     ],
     [
      "Eren did not dispute the first observer’s impression. He did, however, [1:restate the report’s question]: imprecise with respect to which outcome?",
      "Eren ilk gözlemcinin izlenimine karşı çıkmadı. Ama [1:raporun sorusunu başka türlü ifade etti]: Hangi sonuç bakımından kusurlu?"
     ],
     [
      "Neither pane was universally superior. The uncomfortable finding was not that the committee should lower its standards, but that [1:it had been applying several standards under one name].",
      "Hiçbir cam her bakımdan üstün değildi. Rahatsız edici bulgu, kurulun standartlarını düşürmesi gerektiği değil, [1:tek bir ad altında birkaç farklı standart uygulamış olduğuydu]."
     ]
    ],
    "Why were the trial photographs inconclusive?",
    "Automatic exposure compensated for the lighting difference being assessed.",
    "The photos had been taken before either pane was installed.",
    "The photographers could only capture the shape of the committee room.",
    "Kameranın otomatik pozlaması parlaklık farkını örttü; bu fark denemenin asıl ölçmek istediği şeydi."
   ],
   [
    "reserve",
    "The Pane Held in Reserve",
    "Yedekte Tutulan Cam",
    [
     [
      "The rippled pane was ultimately installed, and the clear one kept in the workshop, not as an apology for the decision but as [1:a material record of the alternative].",
      "Sonuçta dalgalı cam takıldı, saydam olan ise karardan dolayı özür gibi değil, [1:alternatifin somut bir kaydı] olarak atölyede tutuldu."
     ],
     [
      "A new plaque omitted the word original. It gave the date, the two aims and the reason for choosing one of them where the aims diverged. This brevity was achieved not by removing uncertainty but by [1:specifying where it mattered].",
      "Yeni levhada asıl sözcüğü kullanılmadı. Tarih, iki amaç ve bunlar ayrıştığında neden birinin seçildiği belirtildi. Bu kısalık, belirsizliği kaldırarak değil, [1:nerede önemli olduğunu belirterek] sağlandı."
     ],
     [
      "A committee member objected that preserving the rejected pane might encourage successors to revisit the decision. Eren replied that they would revisit it anyway if the station changed; the pane would let them do so with more than a vague account of what had been possible.",
      "Bir kurul üyesi reddedilen camın saklanmasının halefleri kararı yeniden açmaya teşvik edebileceğini söyledi. Eren, istasyon değişirse zaten bunu yapacaklarını; cam sayesinde o zamanki seçenekler hakkında belirsiz bir anlatıdan fazlasına sahip olacaklarını belirtti."
     ],
     [
      "In the following winter a fault in the wiring briefly darkened the station. In his notebook, beside flawless, he wrote [1:repairable]. It was not a synonym.",
      "Sonraki kış elektrik tesisatındaki bir arıza istasyonu kısa süreliğine kararttı. Eren defterindeki kusursuz sözcüğünün yanına [1:onarılabilir] yazdı. Eş anlamlı değildi."
     ],
     [
      "For a moment he considered crossing out the first word. Instead, he passed his pencil down the wide margin and [1:joined neither word to the other].",
      "Bir an ilk sözcüğün üstünü çizmeyi düşündü. Onun yerine kalemini geniş boşlukta aşağı indirdi ve [1:iki sözcüğü birbirine bağlamadı]."
     ]
    ],
    "What does keeping the clear pane make possible?",
    "A future review can consider a tangible alternative without denying today's choice.",
    "Successors can present the rejected pane as the only genuine original.",
    "The committee can avoid documenting why it made its decision.",
    "Reddedilen cam, gelecekte koşullar değişirse önceki alternatifi somut biçimde incelemeyi mümkün kılıyor."
   ]
  ]
 ]
];
const shortData=[
 [
  "A1",
  "a1-blue-cup",
  "The Blue Cup",
  "Mavi Fincan",
  [
   [
    "[1:This is] [2:my blue cup].",
    "[1:Bu] [2:benim mavi fincanım]."
   ],
   [
    "[1:I put] [2:the cup] [3:on the table].",
    "[2:Fincanı] [3:masanın üzerine] [1:koyarım]."
   ],
   [
    "[1:My sister] [2:has a cup], [3:too].",
    "[1:Kız kardeşimin] [3:de] [2:bir fincanı var]."
   ],
   [
    "[1:Her cup] [2:is yellow].",
    "[1:Onun fincanı] [2:sarı]."
   ],
   [
    "[1:I drink water] [2:from the blue cup], [3:not the yellow cup].",
    "[2:Mavi fincandan] [1:su içerim], [3:sarı fincandan değil]."
   ]
  ]
 ],
 [
  "A1",
  "a1-shop-opens",
  "The Shop Opens",
  "Dükkân Açılıyor",
  [
   [
    "[1:The shop] [2:opens] [3:at nine].",
    "[1:Dükkân] [3:saat dokuzda] [2:açılır]."
   ],
   [
    "[1:It sells] [2:bread and milk].",
    "[2:Ekmek ve süt] [1:satar]."
   ],
   [
    "[1:Today] [2:I need] [3:milk].",
    "[1:Bugün] [3:süte] [2:ihtiyacım var]."
   ],
   [
    "[1:“How much is the milk?”] [2:I ask].",
    "[1:“Süt ne kadar?”] [2:diye sorarım]."
   ],
   [
    "[1:I pay] [2:and take] [3:the milk] [4:home].",
    "[1:Öderim] [2:ve] [3:sütü] [4:eve] [2:götürürüm]."
   ]
  ]
 ],
 [
  "A2",
  "a2-audio-note",
  "A Voice Note",
  "Bir Sesli Not",
  [
   [
    "Can was on the bus when he sent his sister [1:a voice note] about dinner.",
    "Can akşam yemeğiyle ilgili kız kardeşine [1:sesli not] gönderdiğinde otobüsteydi."
   ],
   [
    "The bus was noisy, and she heard “seven” although he had said “eight.”",
    "Otobüs gürültülüydü; Can “sekiz” dediği hâlde kız kardeşi “yedi” diye duydu."
   ],
   [
    "[1:Instead of guessing], she sent a short text: “Do you mean eight o’clock?”",
    "[1:Tahmin etmek yerine] “Saat sekizi mi kastediyorsun?” diye kısa bir mesaj yazdı."
   ],
   [
    "Can replied with a time and an address, both [1:written in numbers].",
    "Can saati ve adresi yazdı; ikisini de [1:rakamla yazmıştı]."
   ],
   [
    "They agreed to use voice for the story and text for details that [1:had to be exact].",
    "Hikâyeyi sesli anlatmaya, [1:kesin olması gereken] ayrıntıları yazmaya karar verdiler."
   ]
  ]
 ],
 [
  "A2",
  "a2-lost-ticket",
  "The Lost Ticket",
  "Kayıp Bilet",
  [
   [
    "Dilan reached the cinema early, but she could not find [1:the ticket in her bag].",
    "Dilan sinemaya erken geldi ama [1:çantasındaki bileti] bulamadı."
   ],
   [
    "She checked her coat twice and then remembered that she had paid online.",
    "Montunu iki kez kontrol etti, sonra internetten ödeme yaptığını hatırladı."
   ],
   [
    "The person at the desk asked for [1:her email address] and found the booking.",
    "Gişedeki görevli [1:e-posta adresini] istedi ve rezervasyonu buldu."
   ],
   [
    "Dilan wrote the seat number in her notebook [1:before putting her phone away].",
    "Dilan [1:telefonunu kaldırmadan önce] koltuk numarasını defterine yazdı."
   ],
   [
    "The film had not started when she sat down, so next time she decided not to leave home [1:quite so early].",
    "Oturduğunda film başlamamıştı; bir dahaki sefer evden [1:o kadar erken] çıkmamaya karar verdi."
   ]
  ]
 ],
 [
  "B1",
  "b1-two-week-test",
  "A Two-Week Test",
  "İki Haftalık Deneme",
  [
   [
    "When the football team moved its practice to Tuesday, three players could no longer get there [1:after their evening shifts].",
    "Futbol takımı antrenmanı salıya alınca üç oyuncu [1:akşam vardiyalarından sonra] artık yetişemiyordu."
   ],
   [
    "Rather than decide which schedule was fair by voting once, the coach proposed [1:a two-week trial] with a second, shorter session on Saturday.",
    "Antrenör tek bir oylamayla hangi programın adil olduğuna karar vermek yerine cumartesi daha kısa bir ikinci çalışma içeren [1:iki haftalık bir deneme] önerdi."
   ],
   [
    "Saturday attendance was low, but it included people who had been unable to attend at all.",
    "Cumartesi katılımı düşüktü ama gelenler arasında daha önce hiç antrenmana katılamayanlar vardı."
   ],
   [
    "The group kept a short Saturday session. It was not the most popular option, but it [1:solved a different problem].",
    "Grup kısa cumartesi antrenmanını korudu. En popüler seçenek değildi ama [1:farklı bir sorunu çözüyordu]."
   ]
  ]
 ],
 [
  "B1",
  "b1-kitchen-list",
  "The Kitchen List",
  "Mutfak Listesi",
  [
   [
    "When Leyla’s cousins visited, everybody offered to cook, but nobody knew which food was already in the fridge.",
    "Leyla'nın kuzenleri ziyarete geldiğinde herkes yemek yapmayı teklif etti, ama buzdolabında ne olduğunu kimse bilmiyordu."
   ],
   [
    "Leyla wrote [1:two short lists] on a sheet of paper: what they had, and what still needed to be bought.",
    "Leyla bir kâğıda [1:iki kısa liste] yazdı: Olanlar ve henüz alınması gerekenler."
   ],
   [
    "A cousin crossed out tomatoes because he had brought some, then added that two of the guests [1:did not eat meat].",
    "Bir kuzen, domates getirdiği için üstünü çizdi, sonra iki konuğun [1:et yemediğini] ekledi."
   ],
   [
    "The list did not tell anyone how to cook; it helped them make decisions before [1:wasting food or money].",
    "Liste kimseye nasıl yemek yapacağını söylemiyordu; [1:yiyecek veya para harcamadan önce] karar vermelerine yardımcı oluyordu."
   ]
  ]
 ],
 [
  "B2",
  "b2-two-counters",
  "Two Different Counters",
  "İki Ayrı Sayaç",
  [
   [
    "A public library counted visits with an electronic sensor at the entrance. A second counter recorded how many people stayed for more than ten minutes.",
    "Bir kütüphane ziyaretleri girişteki elektronik sensörle sayıyordu. İkinci bir sayaç on dakikadan fazla kalan kişileri kaydediyordu."
   ],
   [
    "When a parcel collection point opened in the lobby, [1:door traffic doubled] but the number of longer visits barely changed.",
    "Girişte paket teslim noktası açıldığında [1:kapıdan geçen kişi sayısı ikiye katlandı] ama uzun ziyaretlerin sayısı neredeyse değişmedi."
   ],
   [
    "Neither figure was false; each answered a different question. Using the first to claim that reading had increased would confuse an increase in [1:traffic with an increase in use of the library itself].",
    "İki sayı da yanlış değildi; her biri farklı soruyu yanıtlıyordu. Birinci sayıyla okumanın arttığını ileri sürmek, [1:giriş çıkış artışıyla kütüphanenin kullanımındaki artışı] karıştırmak olurdu."
   ],
   [
    "The report therefore kept both figures and put the definitions next to them, [1:not in a footnote].",
    "Bu yüzden raporda iki sayı da kaldı ve tanımları [1:dipnotta değil], hemen yanlarına yazıldı."
   ]
  ]
 ],
 [
  "B2",
  "b2-shade-trial",
  "Testing Shade",
  "Gölge Denemesi",
  [
   [
    "A school considered covering its courtyard with a fixed roof to reduce summer heat. The proposal was popular until pupils pointed out that the same courtyard was their brightest play area in winter.",
    "Bir okul, yaz sıcağını azaltmak için avlusunu sabit bir çatıyla örtmeyi düşündü. Öğrenciler avlunun kışın en aydınlık oyun alanları olduğunu söyleyene kadar öneri popülerdi."
   ],
   [
    "A teacher proposed [1:a reversible experiment]: put up fabric panels for one month and record where students actually gathered.",
    "Bir öğretmen [1:geri alınabilir bir deneme] önerdi: Bir aylığına kumaş paneller asmak ve öğrencilerin gerçekten nerede toplandığını kaydetmek."
   ],
   [
    "The panels were moved twice as the pupils found that [1:shade at noon] did not necessarily mean shade at the end of the school day.",
    "Öğrenciler [1:öğle gölgesinin] okul çıkışında mutlaka gölge anlamına gelmediğini fark edince paneller iki kez taşındı."
   ],
   [
    "The experiment did not produce one perfect position, but it revealed why [1:an adjustable design] was more useful than a permanent answer.",
    "Deneme kusursuz bir konum bulmadı ama [1:ayarlanabilir bir tasarımın] kalıcı bir çözümden neden daha yararlı olduğunu gösterdi."
   ]
  ]
 ],
 [
  "C1",
  "c1-numbers-footnote",
  "The Missing Footnote",
  "Eksik Dipnot",
  [
   [
    "A survey found that residents supported longer clinic hours. The summary circulated widely before anyone noticed that most forms had been collected in the afternoon.",
    "Bir ankette mahallelilerin sağlık merkezinin daha uzun süre açık kalmasını desteklediği görüldü. Formların çoğunun öğleden sonra toplandığı fark edilmeden özet geniş biçimde dolaşıma girdi."
   ],
   [
    "The result was not invalidated outright, but it [1:could not substantiate] a claim about people working shifts that kept them away at those hours.",
    "Sonuç doğrudan geçersiz hâle gelmedi; fakat o saatlerde oraya gelemeyen vardiyalı çalışanlar hakkındaki bir iddiayı [1:kanıtlayamazdı]."
   ],
   [
    "Some colleagues wanted to issue a retraction; others argued that a correction should distinguish the limited finding from the [1:overextended conclusion].",
    "Bazı meslektaşlar sonuçları geri çekmek istedi; diğerleri ise düzeltmenin sınırlı bulguyla [1:gereğinden geniş yorumu] birbirinden ayırması gerektiğini savundu."
   ],
   [
    "The eventual correction quoted the original question, disclosed when forms were collected, and said what [1:further evidence] would be needed.",
    "Son düzeltme asıl soruya yer verdi, formların ne zaman toplandığını açıkladı ve hangi [1:ek kanıtın] gerekeceğini belirtti."
   ]
  ]
 ],
 [
  "C1",
  "c1-quiet-review",
  "A Quiet Review",
  "Sessiz Değerlendirme",
  [
   [
    "The reviewer read a series of successful grant applications and noticed how often their authors described an outcome as inevitable.",
    "Değerlendirici bir dizi başarılı hibe başvurusunu okudu ve yazarların bir sonucu kaçınılmaz diye ne kadar sık nitelediğini fark etti."
   ],
   [
    "That rhetoric made proposals sound confident, but it sometimes obscured [1:the contingency on which the work depended].",
    "Bu anlatım önerilere güvenli bir ton veriyor, fakat zaman zaman [1:çalışmanın bağlı olduğu belirsiz koşulu] gizliyordu."
   ],
   [
    "She proposed giving credit to applicants who made dependencies explicit, not as a substitute for ambition but [1:as evidence of practical judgment].",
    "Bağımlılıkları açıkça yazan başvuru sahiplerine bunun iddialı hedeflerin yerini tutacak bir unsur olarak değil, [1:pratik muhakemenin göstergesi olarak] puan kazandırmasını önerdi."
   ],
   [
    "The criteria did not become less demanding. They became harder [1:to satisfy by style alone].",
    "Ölçütler gevşemedi. [1:Yalnızca üslupla karşılanmaları] daha zor hâle geldi."
   ]
  ]
 ],
 [
  "C2",
  "c2-glossary-absence",
  "A Glossary of Absence",
  "Yokluğun Sözlüğü",
  [
   [
    "A catalogue once labelled a collection of unsigned letters “anonymous.” The description was technically plausible, but it elided the distinction between letters intended to bear no name and letters whose signatures had been cut away.",
    "Bir katalog imzasız mektuplardan oluşan bir koleksiyonu bir zamanlar “anonim” diye etiketlemişti. Açıklama teknik olarak makuldü, fakat imzasız yazılması amaçlanmış mektuplarla imzaları kesilip alınmış mektuplar arasındaki farkı silikleştiriyordu."
   ],
   [
    "The new archivist preferred the cumbersome phrase “signature not present,” which [1:asserted less and consequently disclosed more] about the limits of the record.",
    "Yeni arşivci “imza mevcut değil” gibi hantal bir ifadeyi yeğledi. Bu ifade kayıt sınırları hakkında [1:daha az iddiada bulunuyor, bu sayede daha çok şey açıklıyordu]."
   ],
   [
    "A visitor complained that it sounded evasive. The archivist agreed that it was less conclusive, while wondering whether [1:the impression of evasion came from losing a certainty] the catalogue had never earned.",
    "Bir ziyaretçi ifadenin kaçamak geldiğini söyledi. Arşivci ifadenin daha az kesin olduğunu kabul etti, ama [1:kaçamaklık hissinin, kataloğun zaten hak etmediği bir kesinliği kaybetmekten kaynaklanıp kaynaklanmadığını] düşündü."
   ],
   [
    "The change did not solve the letters. It made the wording [1:answerable to what could actually be seen].",
    "Değişiklik mektupların sırrını çözmedi. Kullanılan ifadeyi [1:gerçekte görülebilene karşı sorumlu hâle getirdi]."
   ]
  ]
 ],
 [
  "C2",
  "c2-the-second-margin",
  "The Second Margin",
  "İkinci Kenar Boşluğu",
  [
   [
    "Nehir inherited her mother’s annotated cookbook and found that the notes in the margins sometimes contradicted one another. She first assumed that each later remark corrected an earlier mistake.",
    "Nehir annesinin notlu yemek kitabını devraldı ve kenar notlarının bazen birbiriyle çeliştiğini gördü. Önce her yeni notun önceki bir hatayı düzelttiğini varsaydı."
   ],
   [
    "The year written beside one recipe, however, was the summer when relatives had arrived unexpectedly and the household had [1:fed twice its usual number].",
    "Ancak bir tarifin yanına yazılan yıl, akrabaların ansızın geldiği ve evdekilerin [1:alışılandan iki kat fazla kişiyi doyurduğu] yıldı."
   ],
   [
    "The additions were not a steady march towards perfection. They were accommodations, certain only of the circumstances that had called them forth.",
    "Eklemeler kusursuzluğa doğru düzenli bir ilerleyiş değildi. Bunlar uyarlamaydı ve geçerlilikleri yalnızca onları gerektiren koşullarla sınırlıydı."
   ],
   [
    "Nehir began leaving a second margin for her own notes, careful never to [1:mistake a different occasion for a correction].",
    "Nehir kendi notları için ikinci bir kenar boşluğu bırakmaya başladı; [1:farklı bir durumu önceki notun düzeltmesi sanmamaya] özen gösterdi."
   ]
  ]
 ]
];
const legacyShorts={
 "A1": [
  [
   "[1:I wake up early] [2:every morning].",
   "[2:Her sabah] [1:erken uyanırım]."
  ],
  [
   "[1:I open the window] [2:and look outside].",
   "[1:Pencereyi açar] [2:ve dışarı bakarım]."
  ],
  [
   "[1:The sun] [2:is shining].",
   "[1:Güneş] [2:parlıyor]."
  ],
  [
   "[1:I make breakfast] [2:and drink a cup of tea].",
   "[1:Kahvaltı hazırlar] [2:ve bir fincan çay içerim]."
  ],
  [
   "[1:Then] [2:I start my day].",
   "[1:Sonra] [2:günüme başlarım]."
  ]
 ],
 "A2": [
  [
   "[1:Last weekend], [2:I travelled to a small town] [3:with my family].",
   "[1:Geçen hafta sonu] [3:ailemle] [2:küçük bir kasabaya seyahat ettim]."
  ],
  [
   "We [1:visited a museum] and [2:walked through the old streets].",
   "[1:Bir müzeyi ziyaret ettik] ve [2:eski sokaklarda yürüdük]."
  ],
  [
   "The weather was [1:pleasant], so we stayed outside [2:until sunset].",
   "Hava [1:hoştu], bu yüzden [2:gün batımına kadar] dışarıda kaldık."
  ]
 ],
 "B1": [
  [
   "[1:Learning a new language] can change [2:the way we see the world].",
   "[1:Yeni bir dil öğrenmek] [2:dünyayı görme biçimimizi] değiştirebilir."
  ],
  [
   "[1:At first], [2:progress may seem slow].",
   "[1:Başta] [2:ilerleme yavaş görünebilir]."
  ],
  [
   "However, [1:regular practice] builds confidence and makes communication easier.",
   "Ancak [1:düzenli pratik] özgüveni geliştirir ve iletişimi kolaylaştırır."
  ]
 ],
 "B2": [
  [
   "Modern technology has [1:transformed the way communities share information].",
   "Modern teknoloji, [1:toplulukların bilgi paylaşma şeklini dönüştürdü]."
  ],
  [
   "Although [1:access to knowledge] has increased, evaluating sources carefully remains an important responsibility.",
   "[1:Bilgiye erişim] artsa da kaynakları dikkatle değerlendirmek önemli bir sorumluluk olmaya devam ediyor."
  ]
 ],
 "C1": [
  [
   "A [1:meaningful discussion] rarely depends on a single viewpoint.",
   "[1:Anlamlı bir tartışma] nadiren tek bir bakış açısına dayanır."
  ],
  [
   "By examining evidence from different perspectives, people can develop a [1:more balanced understanding] of complex issues.",
   "İnsanlar kanıtları farklı açılardan inceleyerek karmaşık konulara dair [1:daha dengeli bir anlayış] geliştirebilir."
  ]
 ],
 "C2": [
  [
   "A sophisticated interpretation acknowledges that [1:apparent contradictions] may reflect deeper complexities.",
   "Nüanslı bir yorum, [1:görünürdeki çelişkilerin] daha derin karmaşıklıkları yansıtabileceğini kabul eder."
  ],
  [
   "Rather than settling for an immediate conclusion, careful thinkers [1:examine assumptions] and consider alternative explanations.",
   "Dikkatli düşünenler hemen bir sonuca razı olmak yerine [1:varsayımları inceler] ve alternatif açıklamaları değerlendirir."
  ]
 ]
};
const legacyTitles={"A1":"Yeni Bir Gün","A2":"Hafta Sonu Gezisi","B1":"Yeni Bir Şey Öğrenmek","B2":"Değişen Dünya","C1":"Bakış Açısının Değeri","C2":"İlk İzlenimlerin Ötesinde"};
const legacyBookWords={"station":[[["the train station","tren istasyonunda"],["at ten","saat onda"],["near the door","kapının yakınındaki"]],[["a small blue bag","küçük mavi bir çanta"],["under the bench","Bankın altında"],["red bags","kırmızı çantaları"]],[["in a green jacket","Yeşil ceketli"],["Excuse me.","Affedersiniz."],["information desk","danışmaya"]],[["the clock","saate"],["She has time.","Zamanı var."],["the desk","danışmaya"]]],"desk":[[["the information desk","danışma masasının"],["this bag","Bu çantayı"],["It is not mine.","Benim değil."]],[["a yellow star","sarı bir yıldız"],["in a notebook","bir deftere"],["leave it here","burada bırakabilirsiniz"]],[["her father","babası"],["a blue bag","Mavi bir çanta"],["A yellow star","Sarı bir yıldız"]],[["one more question","bir soru daha"],["the door","kapıyı"],["Ali smiles","Ali gülümsüyor"]]],"train":[[["my bag","benim çantam"],["an orange","bir portakal"],["a book about birds","kuşlarla ilgili bir kitap"]],[["five to ten","ona beş var"],["platform two","ikinci perona"],["still open","hâlâ açık"]],[["by the window","cam kenarına"],["waves","el sallıyor"],["the blue bag","mavi çantayı"]],[["at ten","saat onda"],["her own bag","kendi çantasını"],["about birds, too","da kuşlarla ilgili"]]]};
// Explicit matches in the legacy blue-door chapters; the story stays plain for audio and fallback.
legacyBookWords["chapter-41"]=[
 [["On Monday morning","Pazartesi sabahı"],["at eleven","saat on birde"]],
 [["on the first Saturday in June","haziranın ilk cumartesi günü"],["at noon","öğle vakti"]]
];
legacyBookWords["chapter-42"]=[
 [["on a long table","uzun masanın üzerine"],["near the entrance","girişin yakınındaki"]],
 [["a green envelope","yeşil bir zarf"],["in the cupboard","dolapta"]]
];
legacyBookWords["chapter-43"]=[[["as usual","her zamanki gibi"],["the wrong time","yanlış saat"]],[["at the moment","şu anda"],["by the blue door","mavi kapının yanına"]]];
legacyBookWords["chapter-44"]=[[["six children","altı çocuk"],["four empty boxes","dört boş kutu"]],[["six labels","altı etiket"],["a small paper bookmark","küçük bir kâğıt kitap ayracı"]]];
legacyBookWords["chapter-45"]=[[["a small cash box","küçük bir para kutusu"],["enough change","yeterince bozuk parası"]],[["a small purse","küçük bir cüzdanı"],["the correct change","doğru para üstünü"]]];
legacyBookWords["chapter-46"]=[[["after dinner","akşam yemeğinden sonra"],["a short story with pictures","resimli kısa bir hikâye"]],[["once a month","ayda bir kez"],["with his own money","kendi parasıyla"]]];
legacyBookWords["chapter-47"]=[[["a flat box","yassı bir kutuyla"],["the empty wall","boş duvara"]],[["two cards","iki kartı"],["a clean drawer","temiz bir çekmeceye"]]];
legacyBookWords["chapter-48"]=[[["A small envelope","Küçük bir zarf"],["the old maps","eski haritalara"]],[["last month","geçen ay"],["a separate folder","ayrı bir dosyaya"]]];
legacyBookWords["chapter-49"]=[[["the maps and the envelope","haritalardan ve zarftan"],["after lunch","Öğle yemeğinden sonra"]],[["the large map of the river","Nehrin büyük haritasına"],["both hands","iki eliyle"]]];
legacyBookWords["chapter-50"]=[[["by the window","pencerenin yanında"],["a white hat","beyaz bir şapkası"]],[["a new card","yeni bir kart"],["next week","gelecek hafta"]]];
legacyBookWords["chapter-51"]=[[["a small camera","küçük bir fotoğraf makinesi"],["a loaf of bread","bir somun ekmek"]],[["a row of trees","bir sıra ağacın"],["the same place","aynı yerden"]]];
legacyBookWords["chapter-52"]=[[["a few ducks","birkaç ördek"],["a few small cards","birkaç küçük kart"]],[["a little space","biraz boşluk"],["a little glue","biraz yapıştırıcısı"]]];
legacyBookWords["chapter-53"]=[[["too high for her to read","onun okuyamayacağı kadar yüksektir"],["too narrow","fazla dardır"]],[["wide enough","yeterince geniştir"],["enough room","yeterli yer"]]];
legacyBookWords["chapter-54"]=[[["I love drawing","Resim yapmayı çok severim"],["three activity cards","üç etkinlik kartı"]],[["enjoy drawing","resim yapmaktan hoşlanır"],["wants to read a story","hikâye okumak ister"]]];
legacyBookWords["chapter-55"]=[[["curly hair","kıvırcık saçlı"],["a letter every month","her ay bir mektup"]],[["a long beard","uzun sakallı"],["an empty page","boş bir sayfa"]]];
legacyBookWords["chapter-56"]=[[["a small wooden box","küçük bir ahşap kutu"],["a square base","kare bir tabanı"]],[["a metal button","metal bir düğme"],["another label","bir etiket daha"]]];
legacyBookWords["chapter-57"]=[[["a small paper bag","küçük bir kâğıt torba"],["speaks more slowly","daha yavaş konuşur"]],[["a blank card","boş bir kart"],["in the right order","doğru sırada"]]];
legacyBookWords["chapter-58"]=[[["rain begins to fall","yağmur yağmaya başlar"],["a larger bag","daha büyük bir torba"]],[["across the street","caddenin karşısındaki"],["two dry towels","iki kuru havlu"]]];
legacyBookWords["chapter-59"]=[[["a dark corner","karanlık bir köşe"],["a receipt from her coat pocket","paltosunun cebinden bir alışveriş fişi"]],[["another one from a shelf","raftan bir tane daha"],["a warm light","sıcak bir ışık"]]];
legacyBookWords["chapter-60"]=[[["a blue scarf","mavi bir atkı"],["a little tag","küçük bir etiket"]],[["a tiny red mark","küçücük kırmızı bir işareti"],["by the blue door","mavi kapının yanına"]]];
legacyBookWords["chapter-61"]=[[["a short story","kısa bir hikâye"],["a small table","küçük bir masa"]],[["a glass of water","bir bardak suyla"],["A few minutes later","Birkaç dakika sonra"]]];
const RX=/\[(\d{1,2}):([^\]\r\n]+)\]/g;
const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const decode=s=>String(s).replace(RX,(_,id,txt)=>txt);
function tokens(text){
 const list=[]; let pos=0;
 for(const m of text.matchAll(RX)){
  if(m.index>pos)list.push({text:text.slice(pos,m.index)});
  list.push({id:m[1],text:m[2]});pos=m.index+m[0].length;
 }
 if(pos<text.length)list.push({text:text.slice(pos)});
 return list;
}
function analyze(pair){
 const [en,tr]=pair.map(tokens);
 const groups=new Map();
 for(const lang of [{side:"en",items:en},{side:"tr",items:tr}]){
  for(const t of lang.items){
   if(!t.id)continue;
   if(!groups.has(t.id))groups.set(t.id,{en:[],tr:[],tone:groups.size%6});
   groups.get(t.id)[lang.side].push(t.text);
  }
 }
 for(const [key,g] of groups){if(!g.en.length||!g.tr.length)groups.delete(key)}
 return {en,tr,groups};
}
function renderPairs(pairs){
 const rows=pairs.map((pair,i)=>{
  const row=analyze(pair);
  const bits=(lang)=>row[lang].map(t=>{
   const g=row.groups.get(t.id);
   if(!g)return escape(t.text);
   return '<button type="button" class="ee-phrase" data-ee-pair="'+t.id+'" data-ee-tone="'+g.tone+'" aria-pressed="false">'+escape(t.text)+'</button>';
  }).join("");
  return '<div class="ee-aligned-row" data-ee-row="'+i+'"><div class="ee-aligned-en" lang="en">'+bits("en")+'</div><button class="ee-row-translation secondary" type="button" data-ee-fallback aria-expanded="false">Bu kısmın Türkçesi</button><div class="ee-aligned-tr" lang="tr" data-ee-tr hidden>'+bits("tr")+'</div></div>';
 }).join("");
 return '<div class="ee-aligned"><p class="small">Aynı renkteki altı çizili ifadeler birbirinin karşılığıdır. Bir ifadeye dokun veya klavyeyle seç. Ayrı eşleşme yoksa tüm cümlenin çevirisini aç.</p><button type="button" class="secondary" data-ee-all aria-expanded="false">Türkçe çeviriyi göster</button><p class="ee-pair-status muted" role="status" data-ee-status></p>'+rows+'</div>';
}
function bindPairs(root,pairs){
 if(!root)return;
 const status=root.querySelector("[data-ee-status]"),global=root.querySelector("[data-ee-all]");
 const rows=Array.from(root.querySelectorAll("[data-ee-row]"));
 let active=null;
 const show=(row,open)=>{
  row.querySelector("[data-ee-tr]").hidden=!open;
  row.querySelector("[data-ee-fallback]").setAttribute("aria-expanded",String(open));
 };
 const updateGlobal=()=>{
  const open=rows.length>0&&rows.every(row=>!row.querySelector("[data-ee-tr]").hidden);
  global.textContent=open?"Türkçe çeviriyi gizle":"Türkçe çeviriyi göster";
  global.setAttribute("aria-expanded",String(open));
 };
 const clear=()=>{
  if(!active)return;
  for(const button of active.querySelectorAll('[aria-pressed="true"]'))button.setAttribute("aria-pressed","false");
  active=null;
 };
 root.addEventListener("click",event=>{
  const button=event.target.closest("button");if(!button||!root.contains(button))return;
  if(button===global){
   const open=global.getAttribute("aria-expanded")!=="true";
   rows.forEach(row=>show(row,open));if(!open){clear();status.textContent=""}updateGlobal();return;
  }
  const row=button.closest("[data-ee-row]");if(!row)return;
  const index=Number(row.dataset.eeRow);
  if(button.hasAttribute("data-ee-fallback")){
   const open=row.querySelector("[data-ee-tr]").hidden;
   if(!open&&active===row){clear();status.textContent=""}
   show(row,open);
   if(open){clear();status.textContent="Tam çeviri: "+decode(pairs[index][1]);}
   updateGlobal();return;
  }
  if(!button.hasAttribute("data-ee-pair"))return;
  const pairId=button.dataset.eePair,g=analyze(pairs[index]).groups.get(pairId);if(!g)return;
  clear();active=row;show(row,true);
  for(const item of row.querySelectorAll("[data-ee-pair]"))item.setAttribute("aria-pressed",String(item.dataset.eePair===pairId));
  status.textContent=g.en.join(" ")+" = "+g.tr.join(" ");
  updateGlobal();
 });
}
function legacyBookPairs(chapter){
 if(!legacyBookWords[chapter.id])return chapter.paragraphs;
 return chapter.paragraphs.map((row,i)=>{
  const hints=legacyBookWords[chapter.id][i]??[];
  const starts=[new Set(),new Set()];
  const found=[[],[]];
  for(const [j,[en,tr]] of hints.entries()){
   const strings=[en,tr];
   const at=row.map((txt,k)=>txt.indexOf(strings[k]));
   if(at.some((x,k)=>x<0||Array.from(starts[k]).some(p=>x<p[1]&&p[0]<x+strings[k].length)))continue;
   at.forEach((x,k)=>{
    const span=[x,x+strings[k].length];starts[k].add(span);
    found[k].push({from:span[0],to:span[1],label:j+1});
   });
  }
  return row.map((txt,k)=>found[k].sort((a,b)=>b.from-a.from).reduce((out,item)=>out.slice(0,item.from)+"["+item.label+":"+out.slice(item.from,item.to)+"]"+out.slice(item.to),txt));
 });
}
function pairWords(rows){
 const result=[], seen=new Set();
 for(const row of rows){
  for(const g of analyze(row).groups.values()){
   const en=g.en.join(" "),tr=g.tr.join(" ");
   const key=en.toLocaleLowerCase("en");
   if(seen.has(key))continue;
   seen.add(key);result.push([en,tr]);
   if(result.length>=4)return result;
  }
 }
 return result;
}
function renderShortsPage(root,level,legacy,speak,selectedId,focus=false){
 const choices=[{id:"legacy-"+level,title:legacy.title,titleTr:legacyTitles[level],pairs:legacyShorts[level]},...shorts.filter(x=>x.level===level)];
 const current=choices.find(x=>x.id===selectedId)||choices[0];
 root.innerHTML='<section class="panel"><h2>'+escape(level)+' Kısa Okumalar</h2><label for="shortReadingSelect">Metin seç</label><select id="shortReadingSelect">'+choices.map(x=>'<option value="'+escape(x.id)+'"'+(x===current?' selected':'')+'>'+escape(x.title+' · '+x.titleTr)+'</option>').join("")+'</select></section><section class="panel book-reader"><h2 id="shortReadingTitle" tabindex="-1" lang="en">'+escape(current.title)+'</h2><p>'+escape(current.titleTr)+'</p><button type="button" class="secondary" id="readAloud">▶ İngilizce metni dinle</button>'+renderPairs(current.pairs)+'</section>';
 root.querySelector("#shortReadingSelect").addEventListener("change",event=>renderShortsPage(root,level,legacy,speak,event.currentTarget.value,true));
 root.querySelector("#readAloud").addEventListener("click",()=>speak(current.pairs.map(([en])=>decode(en)).join(" ")));
 bindPairs(root.querySelector(".ee-aligned"),current.pairs);
 if(focus)root.querySelector("#shortReadingTitle").focus();
}
const styles='.ee-aligned{margin:1rem 0}.ee-aligned-row{margin:.8rem 0;padding:.6rem .15rem;border-bottom:1px solid var(--line);line-height:1.75;overflow-wrap:anywhere}.ee-aligned-en,.ee-aligned-tr{max-width:74ch}.ee-aligned-tr{margin:.5rem 0 .1rem;border-inline-start:2px solid var(--line);padding-inline-start:.55rem}.ee-aligned [hidden]{display:none!important}.ee-pair-status:empty{margin:0}.ee-phrase{display:inline;padding:.12em .16em;min-height:36px;border:0;border-radius:5px;background:transparent;color:var(--pair-color);font:inherit;font-weight:650;text-decoration:underline;text-underline-offset:.18em;white-space:normal;text-align:start}.ee-phrase[aria-pressed=true]{background:var(--pair-color);color:#101827;text-decoration:underline double}.ee-phrase:focus-visible,.ee-aligned button:focus-visible{outline:3px solid #fff;outline-offset:2px}.ee-phrase[data-ee-tone="0"]{--pair-color:#9bd2ff}.ee-phrase[data-ee-tone="1"]{--pair-color:#ffc3d8}.ee-phrase[data-ee-tone="2"]{--pair-color:#bdeca5}.ee-phrase[data-ee-tone="3"]{--pair-color:#ffd998}.ee-phrase[data-ee-tone="4"]{--pair-color:#d8c3ff}.ee-phrase[data-ee-tone="5"]{--pair-color:#91eee3}.ee-row-translation{font-size:.83rem;margin-top:.24em}.ee-aligned select{font-size:16px}';
const chapterPacked=(id,title,titleTr,paragraphs,prompt,right,a,b,why,i)=>{
 const options=[right,a,b];for(let k=0;k<i%3;k++)options.unshift(options.pop());
 return {id,title,titleTr,paragraphs,words:pairWords(paragraphs),question:{prompt,options,answer:options.indexOf(right),why}};
};
const books=booksData.map(([level,id,title,titleTr,summary,chapters],i)=>({
 level,id,title,titleTr,summary,chapters:chapters.map(([cid,en,tr,pairs,prompt,right,a,b,why],j)=>chapterPacked(cid,en,tr,pairs,prompt,right,a,b,why,i+j))
}));
const shorts=shortData.map(([level,id,title,titleTr,pairs])=>({level,id,title,titleTr,pairs}));
if(typeof document!=="undefined"&&document.head&&typeof document.createElement==="function"){
 const sheet=document.createElement("style");sheet.textContent=styles;document.head.append(sheet);
}
globalThis.EEReader=Object.freeze({books,shorts,legacyShorts,decode,analyze,renderPairs,bindPairs,legacyBookPairs,renderShortsPage,styles});
})();


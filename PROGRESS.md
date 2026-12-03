# EMRE ENGLISH — PROGRESS
Son kaynak denetimi: 2026-12-03
Durum: **DEVAM EDİYOR — TAMAMLANMADI**

## Doğrulanmış içerik envanteri (bu dal, 2026-12-03)
| Seviye | Gerçek ders | Hedef ders | Gerçek özgün kitap | Hedef kitap | Gerçek kitap bölümü | Hedef bölüm | Bağımsız kısa okuma |
|---|---:|---:|---:|---:|---:|---:|---:|
| A1 | 5 | 100 | 1 | 20 | 3 | 2000 | 1 |
| A2 | 5 | 100 | 0 | 20 | 0 | 2000 | 1 |
| B1 | 5 | 100 | 0 | 20 | 0 | 2000 | 1 |
| B2 | 5 | 100 | 0 | 20 | 0 | 2000 | 1 |
| C1 | 5 | 100 | 0 | 20 | 0 | 2000 | 1 |
| C2 | 5 | 100 | 0 | 20 | 0 | 2000 | 1 |
| **TOPLAM** | **30** | **600** | **1** | **120** | **3** | **12.000** | **6** |

> Bağımsız kısa okuma metinleri kitap/bölüm sayılarına dahil değildir. Kaynakta 6 seviyede toplam 18 kısa gramer maddesi ve 6 genel sınav sorusu bulunmaktadır. Gerçek içerik yerine otomatik üretilen tekrarlar, boş şablonlar, sahte bölüm numaraları sayılmaz.

## Bu geliştirme dalında eklenenler
- [x] A1/0 Selamlaşma: elle yazılmış ayrıntılı anlatım, dil bilgisi, 5 satırlık Türkçe çevirili özgün diyalog, 5 açıklamalı kelime ve cevap açıklamalı alıştırma (30 dersin 1'i genişletildi; ek ders sayısı **0**).
- [x] Seviye bazında gerçek ilerleme yüzdesi; sınav başına doğru sayacı ve sonuç ekranı; yanıt kontrolü.
- [x] Okuma seslendirmesi, erişilebilir dokunulabilir kelimeler; kişisel kelime silme/tekrar engeli.
- [x] Kaynak ve içerik bütünlüğü için Node.js testleri, GitHub Actions otomatik kontroller.

## A1 ikinci paket
- A1-1 Kendini tanıtma, A1-2 Günlük hayat, A1-3 Aile, A1-4 Yiyecekler: özgün iki dilli diyaloglar, gramer, örnek kelimeler ve açıklamalı alıştırmalar eklendi.
- Ayrıntılı ders: A1 5/100; diğer seviyeler 0/100; toplam 5/600. Mevcut 30 dersin 25'i henüz kısa.
- Yeni ders, kitap ve bölüm sayısı bu pakette sıfırdır.
- Mobil yakınlaştırma kısıtı kaldırıldı; gerçek cihaz testi bekliyor.

## A1 kitaplık paketi
- **The Blue Bag / Mavi Çanta:** 3 bölümlük, tamamlanmış özgün mini kitap; 369 İngilizce kelime, Türkçe karşılıklar, 12 kelime veya ifade ve 3 açıklamalı okuma sorusu.
- Kitaplık seçilen seviyeye göre filtrelenir. Bölüm seçimi, İngilizce seslendirme ve cihazda saklanan bölüm ilerlemesi vardır. Eski 6 bağımsız kısa metin Okuma menüsünde kalır.
- İçerik, [Avrupa Konseyi CEFR tanımlayıcılarındaki](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search) kısa, tanıdık gündelik metinler hedefi gözetilerek yazıldı. Resmî bir seviye onayı değildir.

## iPhone sözlük ve sınav düzeltmeleri
- Arama sırasında sözlük alanı artık yeniden oluşturulmaz; klavye odağı korunur. Türkçe karakterli veya karaktersiz arama, seviye filtresi ve cihazın İngilizce sesini kullanan telaffuz düğmesi eklendi.
- Yeni sözlük girdileri Türkçe karşılık ve IPA taşır; ağırlık ev, okul, saatler, ulaşım, otel, alışveriş ve günlük konuşmadadır. [İngilizce telaffuz ve IPA başvuru kaynağı](https://dictionary.cambridge.org/us/pronunciation/). Ses dosyası kopyalanmadı; düğmeler cihazın mevcut sesini kullanır. Eski yaklaşık okunuşlar IPA olarak etiketlenmez; kelime sayısı arayüzde gerçek, benzersiz veri üzerinden hesaplanır.
- A1–C2 için üçer farklı, açıklamalı soru. Tamamlanan sınavlar seviyeye göre saklanır; yarım denemeler sayılmaz. Önceki seviyesiz toplam korunur ve ayrı gösterilir.

- Tarayıcı doğrulaması: `python tests/mobile-smoke.py` (Playwright ve WebKit gerekir). Bu test iPhone 13 görünümünü, klavye odağını, sözlük, sınav, okuma ve çevrim dışı açılışı sınar. Cihaz sesi yerine ses komutunun doğru parametrelerini denetler.

## Sözlük büyütme ve hızlı kayıt
- Sözlük 426’dan 903 benzersiz maddeye çıktı (bu aşamada 703 IPA, 200 yaklaşık okunuş). A2 günlük hayat, yemek, alışveriş ve cihazlar; B1 eylem kalıpları ve bağlantı ifadeleri; B2–C2 seyahat, iş iletişimi, analiz ve ileri anlatım. Yeni 477 madde özgün Türkçe karşılık ve IPA taşır.
- Arama artık tam eşleşmeleri öne çıkarır ve noktalama/aksan farklarını tolere eder. Sözlükten kişisel arşive tek dokunuşla kelime kaydedilebilir; var olan kayıt değişmez.
- Bu uygulama kelime seçkisi bağımsız hazırlanmıştır; seviyeler öğretim düzeni içindir ve tek tek resmî CEFR onayı değildir.

## Sözlük telaffuz denetimi
- Kalan 200 eski yaklaşık okunuş, kelimeler ve Türkçe karşılıklar değiştirilmeden Amerikan İngilizcesi için IPA ile değiştirildi. 903 maddenin tamamı artık IPA gösteriyor.
- 200 sözcük [CMUdict](https://github.com/cmusphinx/cmudict/tree/74790861f652b15e4ac49015a90074ad62a27690) ses dizileri üzerinden denetlendi. Birleştirmeler ve sözcük türüne bağlı vurgu elle gözden geçirildi. “Undertake” ve “juxtapose” için [Cambridge telaffuzları](https://dictionary.cambridge.org/us/pronunciation/) ek kontrol olarak kullanıldı.
- Hiçbir ses kaydı eklenmedi; cihazın İngilizce sesi kullanılır ve aksan/çevrim dışı uygunluk değişebilir. Yerel ilerleme cihazlar arasında eşitlenmez. CMUdict lisansı uygulamanın Hakkında bölümünde.

## Cihazlar arasında ilerleme yedeği
- İlerleme → Yedeği indir. Diğer tarayıcıda veya iPhone Ana Ekran uygulamasında İlerleme → Yedek JSON dosyası seç → dosya incelemesinden sonra Yedeği birleştir.
- Dosya cihazda okunur. Dersler, kişisel kelimeler, kitap bölümleri ve sınav sonuçları birleşir; mevcut bir kelimenin Türkçe anlamı değiştirilmez.
- Sınavlarda yeni denemeler kimlikle ayrılır. Eski tarih ve kimlik bilgisi olmayan özdeş sonuçlar iki kez sayılmasın diye her sonuç için görülen daha yüksek tekrar sayısı korunur.

## A1 başlangıç: “are” kartı
- Kendini tanıtma dersine I am / You are / Are you karşılaştırması, üç kısa İngilizce cümle, Türkçe anlam ve IPA eklendi. Her örnek ayrı yavaş seslendirilebilir; sözlük ses hızı değişmedi.
- Soru sırasını ölçen kısa alıştırma gerekçeli geri bildirim verir. Tanışma örneğindeki “I'm Ben” çevirisi düzeltildi.

## iPhone kurulumu (dağıtım sonrası)
- Uygulamanın HTTPS adresini Safari’de aç. Paylaş → Ana Ekrana Ekle → Ekle. iOS gösterirse “Web Uygulaması Olarak Aç” seçili kalsın.
- İlk açılışta internet gerekir. Uygulama dosyaları kaydedildikten sonra kitap ve dersler çevrim dışı açılabilir. Seslendirme, cihazdaki İngilizce sese bağlıdır.
- Bu dalda dağıtım yapılmadı; fiziksel iPhone testi ayrı bir adımdır.

## Mevcut teknik yetenekler
- [x] Altı seviye seçimi
- [x] Mevcut 30 kısa ders ve kelime listeleri
- [x] Kısa okuma metinleri ve kelime anlamı
- [x] Tarayıcı ses senteziyle İngilizce seslendirme (cihaz desteğine bağlı)
- [x] Yerel ilerleme kaydı (yalnızca aynı tarayıcı/cihaz; hesap senkronizasyonu yok)
- [x] Temel sınav görünümü
- [ ] 600 ayrıntılı, pedagojik olarak incelenmiş ders
- [ ] 120 özgün, tam uzunluklu kitap
- [ ] 12.000 özgün kitap bölümü
- [ ] Her seviyeye özgü kapsamlı gramer açıklamaları, ölçme-değerlendirme
- [ ] Cihazlar arası senkronizasyon / kullanıcı hesabı
- [ ] iPhone, iPad, masaüstünde gerçek cihaz testi
- [ ] Kapsamlı otomatik uçtan uca test

## Geliştirme ilkeleri
1. Var olan içerikler silinmeden ve mevcut kayıt anahtarları korunarak ilerlenir.
2. Gerçek sayılar sadece veriler denetlendikten sonra artırılır.
3. Her yeni kitap özgün başlık, olay örgüsü ve gerçek metin bölümleriyle eklenir.
4. Git işlemleri küçük, izlenebilir commit'ler halinde yapılır.
5. Uygulama **tamamlandı** ancak bütün hedefler testlerden geçtiğinde denir.

## Devam noktası
- A1-5 ile başlayarak 95 yeni A1 dersi ekle; mevcut kimlikleri koru.
- A1 kitaplığını özgün mini kitaplarla genişlet; tamamlanmamış kitapları ayrı say.
- A1 tamamlanmadan A2 içerik üretimine geçme.

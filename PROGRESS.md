# EMRE ENGLISH — PROGRESS
Son kaynak denetimi: 2026-12-04
Durum: **DEVAM EDİYOR — TAMAMLANMADI**

## Doğrulanmış içerik envanteri (bu dal, 2026-12-04)
| Seviye | Gerçek ders | Hedef ders | Gerçek özgün kitap | Hedef kitap | Gerçek kitap bölümü | Hedef bölüm | Bağımsız kısa okuma |
|---|---:|---:|---:|---:|---:|---:|---:|
| A1 | 10 | 100 | 0 | 20 | 4 | 2000 | 1 |
| A2 | 5 | 100 | 0 | 20 | 0 | 2000 | 1 |
| B1 | 5 | 100 | 0 | 20 | 0 | 2000 | 1 |
| B2 | 5 | 100 | 0 | 20 | 0 | 2000 | 1 |
| C1 | 5 | 100 | 0 | 20 | 0 | 2000 | 1 |
| C2 | 5 | 100 | 0 | 20 | 0 | 2000 | 1 |
| **TOPLAM** | **35** | **600** | **0** | **120** | **4** | **12.000** | **6** |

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

## A1 üçüncü paket — 2026-12-04
- Beş yeni ayrıntılı ders (A1-5…A1-9): sayılar/fiyatlar, saatler, giyim mağazası, yönler, ev. Önceki beş ders ve kimlikleri korundu.
- Yeni derslerde 30 diyalog satırı, 30 örnekli IPA kelime kaydı, 15 açıklamalı çoktan seçmeli alıştırma ve 5 yazma/konuşma görevi.
- İlk özgün A1 kitabı **The Library with the Blue Door**: 4/100 gerçek bölüm (tamamlanmış kitap sayısı 0). 379 İngilizce kelime, tam Türkçe çeviriler, 20 kelime kaydı ve 8 açıklamalı okuduğunu anlama sorusu. Kitaplar ekranından okunabilir; ses sentezi, çeviri açma, sonraki bölüm ve yerel bölüm ilerleme kaydı eklendi.
- Ayrıntılı ders: **10/600** (A1 10/100); kısa ders: 25; toplam gerçek ders: 35. Kitap taslağı: 1; gerçek bölüm: 4/12.000.
- Dokunma hedefleri en az 44 CSS piksel ve klavye odak görünürlüğü. Eski kayıt anahtarları korundu; yeni anahtar ee_completed_chapters.
- Yeni içerik ve sözdizimi kontrolü genişletildi. Gerçek cihaz, ses kalitesi, uçtan uca tarayıcı testi ve pedagojik uzman incelemesi henüz yapılmadı.

## Mevcut teknik yetenekler
- [x] Altı seviye seçimi
- [x] 35 ders (10 ayrıntılı, 25 kısa) ve kelime listeleri
- [x] Özgün kitap veri modeli, bölüm okuma ve cihaz içi bölüm ilerleme kaydı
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
- PR #2 korunuyor; üçüncü paket onay bekleyen ayrı dalda. Kullanıcı onayı olmadan main dalına birleştirme.
- A1-10 ile devam et; sayısal hedefler kalite için üst sınır değildir. Boş şablon ve tekrar üretme.
- Mavi Kapılı Kütüphane kitabının 5. bölümünden devam et; yalnızca gerçekten yazılmış bölümleri say.
- İçeriği modüler dosyalara ayır, seviye bazlı sınavlar ve PWA çevrim dışı desteği geliştir; cihazda doğrula.

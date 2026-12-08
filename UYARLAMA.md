# Uyarlama Notları — neurarium (Türkçe ve ÇRS Sürümü)

## Künye ve Lisans

- **Özgün çalışma:** [thiswillbeyourgithub/neurarium](https://github.com/thiswillbeyourgithub/neurarium) — Olivier Cornelis ([olicorne.org](https://olicorne.org))
- **Uyarlayan:** Doç. Dr. Miraç Barış Usta (Ondokuz Mayıs Üniversitesi Tıp Fakültesi, Çocuk ve Ergen Ruh Sağlığı ve Hastalıkları Anabilim Dalı, 2026)
- **Not:** Özgün yazar bu Türkçe uyarlamayı incelemiş ya da onaylamış değildir.
- **Lisans:** `AGPL-3.0` (özgün [`LICENSE`](LICENSE) dosyası korunmuştur).
- **Canlı yayın:** [hypothermia15.github.io/neurarium](https://hypothermia15.github.io/neurarium/) ve [DrugsMap](https://hypothermia15.github.io/neurarium/drugs-map.html)

> **Klinik uyarı:** Bu araç eğitim ve keşif amaçlıdır; birincil klinik başvuru ya da karar destek aracı değildir. Anatomi ve psikofarmakoloji verilerinin büyük bölümü otomatik yöntemlerle derlenmiştir; hasta bakımına ilişkin kararlar yalnızca bu araca dayandırılmamalıdır.

## Yapılan Değişiklikler

### 1. Türkçe Arayüz ve Dil Seçimi
- [`public/js/i18n/tr.js`](public/js/i18n/tr.js) dosyası eklendi; tüm 3B görüntüleyici ve DrugsMap arayüz metinleri Türkçeye çevrildi.
- [`public/js/i18n.js`](public/js/i18n.js) içinde desteklenen diller `["tr", "en", "fr"]` olarak genişletildi; varsayılan açılış dili Türkçe (`tr`) yapıldı ve üst/modal dil anahtarına `TR / EN / FR` düğmeleri eklendi ([`public/index.html`](public/index.html), [`public/drugs-map.html`](public/drugs-map.html)).
- [`public/js/data/drugs.js`](public/js/data/drugs.js) dosyasında Türkçe görünüm için ticari ilaç adı önceliği `eu -> na -> fr` sırasına alındı.
- [`public/app-config.js`](public/app-config.js) kaynak kodu bağlantısı bu çatal depoya yönlendirildi.

### 2. Türkçe Veri Seti ve İki Dilli Arama
- [`public/data/translations.tr.json`](public/data/translations.tr.json) içine 946 veri kaydının (anatomi, projeksiyonlar, devreler, ağlar, işlevsel alanlar, reseptörler, ilaçlar ve eklentiler) Türkçe çevirisi eklendi.
- [`public/js/data/load.js`](public/js/data/load.js) ve [`public/js/data/fetch.js`](public/js/data/fetch.js) Türkçe veri ve arama dosyalarını (`search_names.tr.json`) yükleyecek şekilde güncellendi.
- [`public/data/search_names.tr.json`](public/data/search_names.tr.json) ile 423 terimlik iki dilli (TR↔EN) arama dizini oluşturuldu; arama kutusu hem Türkçe hem İngilizce terimleri ve Türkçe yazımlı ilaç adlarını tanır.

### 3. Psikofarmakoloji Rehberi Bağlantıları
- [`public/js/panel/psikofarmarehber.js`](public/js/panel/psikofarmarehber.js) ile 63 doğrulanmış ilaç kimliği [Psikofarmakoloji Rehberi](https://hypothermia15.github.io/psikofarmarehber/) üzerindeki ilgili ilaç sayfasına (`#/ilac/<slug>`) eşlendi.
- [`public/js/panel/views/drug.js`](public/js/panel/views/drug.js) Türkçe görünümde ilaç bilgi paneline **ÇRS Rehberi ↗** bağlantısı ekler.

### 4. ÇRS Asistan Eğitimi Turları
- [`public/js/boot/crs-tours.js`](public/js/boot/crs-tours.js) ile Çocuk ve Ergen Ruh Sağlığı ve Hastalıkları asistan eğitimine yönelik 4 rehberli tur tanımlandı ve Hakkında penceresindeki *ÇRS Asistan Eğitimi Turları* (`#about-crs-tours`) bölümüne bağlandı:
  1. DEHB ve prefrontal tonus
  2. Antipsikotikler: D2 ve yan etkiler
  3. SSRI'lar ve serotonerjik profil
  4. CSTC halkaları ve tik bağlamı
- [`public/js/tour/overlay.js`](public/js/tour/overlay.js), [`public/css/tour.css`](public/css/tour.css), [`public/js/main.js`](public/js/main.js) ve [`public/js/boot/launch.js`](public/js/boot/launch.js) bu turları destekleyecek şekilde güncellendi.

### 5. ÇRS Odaklı DrugsMap Hazır Görünümleri
- [`public/js/drug-map/presets.js`](public/js/drug-map/presets.js) dosyasına iki yeni hazır görünüm eklendi:
  - `adhd_all`: **DEHB ilaçları: DAT, NET ve α2A** (uyarıcılar ve uyarıcı olmayan DEHB ilaçları birlikte, NbN mekanizma renklendirmesiyle)
  - `ssri_snri`: **SSRI ve SNRI'lar: SERT, NET ve 5-HT** (monoamin geri alım ve temel serotonin reseptör farkları)

### 6. GitHub Pages Yayını ve Testler
- [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) iş akışı ile her `main` güncellemesinde `tools/render_api.py` çalıştırılarak `derived/effects.json` üretilir ve `public/` içeriği GitHub Pages'e yayımlanır.
- İlgili doğrulama testleri ([`tools/tests/test_i18n.py`](tools/tests/test_i18n.py), [`tools/tests/i18n_html.test.mjs`](tools/tests/i18n_html.test.mjs), [`tools/tests/tour_anchors.test.mjs`](tools/tests/tour_anchors.test.mjs), [`tools/tests/drug_map_presets.test.mjs`](tools/tests/drug_map_presets.test.mjs)) Türkçe dil ve eklentileri kapsayacak şekilde güncellendi.

### 7. 7 Aralık 2026 Güncellemesi
- `CITATION.cff`, 3B sahneyi kapatmayan sağ üst `← Rehberler` gezinme hapı ve açılır *"Bu ne · Kimin için · Nasıl kullanılır · Sınırlar"* pusulası eklendi; 63 ilacın Psikofarmakoloji Rehberi çapraz bağlantıları canlı GitHub Pages adresine (`https://hypothermia15.github.io/psikofarmarehber/#/ilac/`) yönlendirildi.

### 8. 8 Aralık 2026 Görsel Güncellemesi
- Uyarlayanın açılır yönlendirme pusulasına (`public/kapak-levha.jpg`) ve sosyal paylaşım kartına (`public/og-image.png`) ÇRS dijital kütüphanesiyle ortak görsel dilde botanik-bilimsel editoryal kapak levhası eklendi; özgün 3B sahne ve veri setlerine dokunulmadı.

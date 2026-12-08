<p align="center">
  <img src="docs/images/neurarium-icon.svg" alt="neurarium logosu" width="120" height="120">
</p>

# neurarium (Türkçe ve ÇRS Uyarlaması)

[![neurarium 3B Beyin ve Psikofarmakoloji Atlası](public/og-image.png)](https://hypothermia15.github.io/neurarium/?lang=tr)

*İngilizce özgün sürüm: [README.md](README.md) · Fransızca: [README.fr.md](README.fr.md) · Değişiklik günlüğü: [UYARLAMA.md](UYARLAMA.md)*

**neurarium**, her bilginin kaynak düzeyiyle birlikte gösterildiği etkileşimli bir **3B beyin anatomisi, nöral yolak ve psikofarmakoloji atlasıdır**. Normalde ayrı atlaslarda, yolak şemalarında, reseptör tablolarında ve ilaç monografilerinde dağınık duran bilgileri tek bir 3B beyin modeli üzerinde birleştirir.

- **Canlı 3B Beyin Atlası:** [hypothermia15.github.io/neurarium/?lang=tr](https://hypothermia15.github.io/neurarium/?lang=tr)
- **Canlı İlaç Haritası (DrugsMap):** [hypothermia15.github.io/neurarium/drugs-map.html?lang=tr](https://hypothermia15.github.io/neurarium/drugs-map.html?lang=tr)

> [!WARNING]
> **Eğitim amaçlıdır, klinik karar aracı değildir.** Veri tabanındaki anatomik yapılar ve ilaç bağlanma verileri makine destekli olarak derlenmiştir ve hata içerebilir. Klinik kararlar yalnızca bu araca dayandırılmamalıdır.

## Neler Sunar?

- **Anatomi:** Kortikal loblar, bazal gangliyonlar, diensefalon, limbik yapılar ve arka beyin katmanları ayrılabilir, saydamlaştırılabilir veya tek yapı yalıtılabilir.
- **Yolaklar ve Devreler:** Nöral projeksiyonlar yönlü oklar olarak izlenir; işlevsel devreler hareketli atımlarla oynatılabilir.
- **Reseptörler ve Hedefler:** Seçilen reseptör veya taşıyıcının beyindeki dağılımı ve ona bağlanan ilaçlar listelenir.
- **İlaçlar ve DrugsMap:** Psikiyatrik ilaçların reseptör bağlanma profilleri, nörotransmitter sistemleri üzerindeki etkileri ve [DrugsMap](https://hypothermia15.github.io/neurarium/drugs-map.html?lang=tr) üzerinde PCA konumlandırmaları incelenebilir.

## Çocuk ve Ergen Psikiyatrisi (ÇRS) Uyarlamasının Öne Çıkanları

Bu çatal depo, Doç. Dr. Miraç Barış Usta (OMÜ Tıp Fakültesi ÇRS AD) tarafından Türkçe ve asistan eğitimi odaklı olarak uyarlanmıştır:

- **Tam Türkçe arayüz ve veri katmanı:** Arayüz dizgileri, 946 veri kaydı ve 423 terimlik iki dilli (TR/EN) arama dizini; `TR / EN / FR` anlık dil geçişi.
- **Psikofarmakoloji Rehberi entegrasyonu:** 63 ilaç için panelden doğrudan [hypothermia15.github.io/psikofarmarehber](https://hypothermia15.github.io/psikofarmarehber/) üzerindeki ilgili klinik ilaca derin bağlantı.
- **4 ÇRS Asistan Eğitimi Turu:** *Hakkında → ÇRS Asistan Eğitimi Turları* menüsünden başlatılan etkileşimli turlar (*DEHB ve prefrontal tonus*, *Antipsikotikler: D2 ve yan etkiler*, *SSRI'lar ve serotonerjik profil*, *CSTC halkaları ve tik bağlamı*).
- **ÇRS DrugsMap hazır görünümleri:** *DEHB ilaçları: DAT, NET ve α2A* ile *SSRI ve SNRI'lar: SERT, NET ve 5-HT*.

Ayrıntılı değişiklik listesi için [`UYARLAMA.md`](UYARLAMA.md) dosyasına bakın.

## Yerel Ortamda Çalıştırma

Derleme adımı gerektirmeyen saf ES modül yapısı kullanır; yalnızca türetilmiş yan etki dosyasının oluşturulması gerekir:

```bash
python tools/render_api.py --public public --effects-out public/derived/effects.json
python -m http.server 8000 -d public
```

Tarayıcıda `http://localhost:8000/?lang=tr` adresini açın.

## Atıf ve Lisans

- **Özgün eser ve geliştirici:** [thiswillbeyourgithub/neurarium](https://github.com/thiswillbeyourgithub/neurarium) — Olivier Cornelis ([olicorne.org](https://olicorne.org)). Özgün yazar bu uyarlamayı incelemiş ya da onaylamış değildir.
- **Lisans:** Bu uyarlama özgün depo ile aynı **AGPL-3.0** lisansı altındadır ([`LICENSE`](LICENSE)).

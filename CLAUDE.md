# Flick Shot: geliştirme notları

Kurulum, dosyalar ve test için README.md'ye bakın. Kullanıcıyla Türkçe konuşun.

## Akış

- Çalışmaya `git pull` ile başlayın. Bir değişiklik denenip bitince repo güncel tutulsun diye commit'leyip `main`'e gönderin.
- Kart değişince: `dv` sayısını üç yerde artırın, `node araclar/kartlar.js` çalıştırın.
- `EP` sayısını artırmak bütün kayıtlı oyunları siler. Yalnızca kullanıcı sıfırlama isterse yapın.
- Oyun ayrıca kullanıcının claude.ai hesabında "Flick Shot" ve "Flick Shot Kartları" adlı iki özel sayfada durur. Değişiklikten sonra yenilerini oluşturmayın, bunları güncelleyin.
- Repo herkese açık: kişi adı, e-posta ya da özel link yazmayın.

## Oyun kararları

- Kartlar basit ve anında yapılabilir olsun. Hazırlık, hayvan sesi ve taklit yok.
- Oyuncuları her zaman oyun seçer, herkese eşit sıra gelir. Tek istisna joker çarkıdır, tamamen rastgeledir. Bütün takımın aynı anda yaptığı görev yok. Ben hiç, Kim daha çok ve Cümle kurmaca'yı herkes oynar.
- Her kartın puan işareti Tüm Kartlar'da açılıp kapanır (`pays`, `payDef`, `D.p`), çekilen kartta `c.pt` olur ve başlıkta yazar. Varsayılan: kazananı olan yarışma kartları 1 puan, diğerleri puansız. Yalnızca kaybedeni olan kart puanlı yapılırsa öteki takımlar birer puan alır. `h` metinlerinde `{+ +}` puanlı, `{- -}` puansız halidir.
- Temsilciler türü Takım yarışı'na katıldı. Kartın sonucu yazısından anlaşılır (`lose`, `gift`).
- Ceza 1 yudum, kaybedenin bütün takımı içer.
- O Tarafa Bak iki ayrı türdür (`bakd`, `bakt`). Ayarlar'da kendi satırları var, `BASE` sayesinde Bire bir ve Takım yarışı gibi oynanırlar.
- O Tarafa Bak'ta her turu kaybeden oyuncu 1 yudum içer, sonunda kaybedenin takımı da içer, kazananın takımı 1 puan alır (`look`, `lost`). Turnuvada takımca içen yalnızca finali kaybedendir.
- Tüm Kartlar (eski Demo Turu): Kartlar listede ya da tek tek gösterilir. Yıldızlananlar her oyunda kesin çıkar (`D.s`, `plan`, `starNow`), kaldırılanlar hiç çıkmaz (`D.x`, `alive`, `gone`). Seçimler o tarayıcıda durur (`flick-yildiz`). Herkeste geçerli olanlar `STARS` listesindedir, liste değişince `STARV` artırılır. 21 sayma oyunu yalnızca Bire bir ve Temsilciler'de var, ikiye iki hali istenmedi.
- Kart yazısı değişirse eski ve yeni hali `MOVED` listesine eklenir, yoksa o kartın yıldızı kaybolur.
- Sırtını dön: Bilinen kelimenin yarısı kadar yudum dağıtılır, aşağı yuvarlanır (`half`). Bilemeyene ceza yok.
- "Joker: 5 zar" (`zar5`) nadir karttır. Desteye girmez, ağırlığı bir oyunda tam kaç kez çıkacağıdır (varsayılan 1). Gelince tam ekran animasyon ve kendi sesi oynar (`joker`, `jsound`). Kişiyi isimlerin yazdığı çark seçer (`wheelcard`).
- Her 5'in katında (5, 10, 15...) takım istediği takıma 1 yudum içirir ve 5 öneriden bir kural koyar. 10 puanda bir (ayarlanabilir) ceza shot'ı.
- Kolay, orta, zor ayrımı denendi ve kaldırıldı. Kartlar karışık gelir, ilk kart her zaman Ben hiç.
- İstenmeyen kart tarzları: ilk dokunan ya da ilk kalkan kazanır, denge ve dayanma, şınav ve plank, bozuk para ya da peçete atma, "ilk şunu diyen", yasak kelime, alından peçete düşürme.
- Sevilen tarzlar: taş kağıt makas, turnuva, bakışma, blöf, şans ve telefon karşılaştırma, eşinle uyuşma.

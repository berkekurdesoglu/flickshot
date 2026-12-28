# Flick Shot

10-15 kişilik arkadaş grupları için, TV'de oynanan takımlı parti oyunu. Bir kişi laptoptan yönetir, herkes ekrandan izler. Oyun 150 el sürer.

## Oynamak

`index.html` dosyasını tarayıcıda açın. Kurulum yok. Yazı tipleri internetten gelir, internet yoksa oyun yine çalışır.

Yarım kalan oyun o tarayıcıda saklanır, bilgisayarlar arasında taşınmaz. Gerekenler: bir çift zar, 1 TL ve plastik bardak.

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Oyunun tamamı: kartlar, kurallar, görünüm |
| `kartlar.html` | Bütün kartların listesi. Kartlar burada işaretlenip notlar kopyalanır. Elle değiştirmeyin, `index.html`'den üretilir |
| `araclar/kartlar.js` | `kartlar.html` dosyasını üretir |
| `araclar/sunucu.js` | Oyunu yerelde açar |
| `araclar/test.js` | Oyunu tarayıcıda hızlandırılmış ve rastgele oynatır |

## Başka bir bilgisayarda geliştirmek

Git ve Node.js gerekir.

```
git clone https://github.com/berkekurdesoglu/flickshot.git
cd flickshot
node araclar/sunucu.js
```

Oyun http://localhost:8765, kart listesi http://localhost:8765/kartlar adresinde açılır.

Çalışmaya başlarken `git pull`. Bitince:

```
node araclar/kartlar.js
git add -A
git commit -m "Ne değişti"
git push
```

## Kart eklemek

Kartlar `index.html` içindeki `CARDS` listesinde, türlerine göre durur. Yazım işaretleri (`{p}`, `{r}`, `|30` gibi) listenin hemen üstünde anlatılır. Kart metni değişince aynı dosyadaki `dv` sayısını geçtiği üç yerde de bir artırın, yoksa yarım kalan oyunlar eski desteyle sürer.

## Test

Yerel sunucu açıkken http://127.0.0.1:8765 adresinde oyunu başlatın, tarayıcı konsoluna yazın:

```js
const s = document.createElement("script"); s.src = "/test.js"; document.head.append(s);
// yüklendikten sonra:
play(100)
```

`errs` ve `stat.bad` boş kalmalı. `127.0.0.1` ile `localhost` ayrı kayıt tutar, test asıl oyununuzu bozmaz.

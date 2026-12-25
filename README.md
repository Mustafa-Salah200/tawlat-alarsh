# طاولة العرش

لعبة طاولة ثلاثية الأبعاد: 9 ألعاب وليلة التحدي، ضد الكمبيوتر أو مع صاحبك أونلاين.

## التشغيل على جهازك

محتاج [Node.js](https://nodejs.org) نسخة 22 أو أحدث.

```bash
npm install
npm run dev
```

افتح الرابط البيطلع (`http://localhost:5173`). لتجربة الأونلاين افتحه في نافذتين.
الأونلاين بيشتغل على `localhost` أو رابط `https` بس، يعني ما بيشتغل من تلفون على `http://192.168...`.

## الرفع على GitHub Pages

1. اعمل Repository جديد **فاضي** في GitHub، ونوعه Public.
2. من فولدر المشروع:

```bash
git init -b main
git add .
git commit -m "Tawlat al-Arsh"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

3. في صفحة الـ Repository: **Settings → Pages → Source** واختار **GitHub Actions**.
4. من تبويب **Actions** افتح «Deploy to GitHub Pages» واضغط **Run workflow** (لو أول مرة فشلت قبل الخطوة 3).
5. الرابط: `https://USERNAME.github.io/REPO/`

بعدها أي `git push` بيحدّث الرابط براه.

> ما ترفع الملفات بالسحب من المتصفح: GitHub بيقبل 100 ملف في المرة، والمشروع أكتر من كده.

## اللعب أونلاين

واحد يضغط **مع صاحبك أونلاين ← إنشاء غرفة** ويرسل الرابط أو الكود. التاني يفتح الرابط ويدخل طوالي. صاحب الغرفة هو البيختار اللعبة والساحة.

الاتصال بيمر عبر 3 خوادم MQTT عامة ومجانية في نفس الوقت، والرسايل مشفّرة بكود الغرفة. الخوادم دي ما عليها ضمان خدمة، فلو اللعبة كبرت استعمل خادمك: انسخ `.env.example` إلى `.env` وغيّر العنوان. للنشر عبر GitHub Actions ضيفه كـ Repository variable باسم `VITE_RELAYS`.

## الملفات

| الملف | فيه شنو |
|---|---|
| `index.html` | الواجهة والألوان |
| `src/main.js` | المشهد، الكاميرا، الشخصيات، القوائم |
| `src/net.js` | الاتصال بين اللاعبين |
| `src/parts/online.js` | الغرف، شاشة البداية، مزامنة الجولات |
| `src/parts/games*.js` | الألعاب |
| `src/parts/perf.js` | الملامح وحركات الاستفزاز |
| `src/parts/victory.js` | مشاهد النصر |
| `public/a/` | المجسمات والصور |

ملفات `src/parts` بتندمج جوّه `main.js` وقت البناء، والترتيب في `vite.config.js`.

حقوق المواد المستعملة في `public/CREDITS.txt`، وخلّيه موجود مع اللعبة.

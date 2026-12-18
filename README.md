# 👑 Closets Queen

**Professional closet organization by Noy Cohen**
*Organized life. Better life.*

🌐 **Live site:** https://noycohen240.github.io/Closet-Queen/

[עברית למטה ⬇](#-עברית)

---

## About

Closets Queen is the website of a professional closet-organization service. It introduces the service and its owner, lists prices, shows client reviews with before-and-after photos, shares organizing tips, and lets visitors get in touch.

The whole site works in **English and Hebrew**: one click on the language button switches every page, including a full right-to-left layout.

## Pages

| Page | File | What's on it |
|------|------|--------------|
| Home | `index.html` | Hero with photo slideshow, the story behind Closets Queen, how it works |
| Prices | `pricelist.html` | Price cards by closet size, plus important notes |
| Reviews | `pictures.html` | Client reviews, messages in a phone mockup, before & after gallery |
| Tips | `tips.html` | Seven tips for keeping your closet organized |
| Contact | `contactus.html` | Contact form |
| Support | `support.html` | Technical help and website policy |

## Features

- ✨ Luxury design in plum, blush and gold, with elegant serif headings
- 🌍 English / Hebrew switch with full RTL support; the choice is remembered between pages
- 📱 Responsive layout with a mobile menu
- 🖼️ Automatic photo slideshow and a click-to-enlarge before & after gallery
- 🎞️ Gentle fade-in animations on scroll, turned off for visitors who prefer reduced motion

## Built with

Plain **HTML, CSS and JavaScript**, with no frameworks and no build step.

- Fonts: Cormorant Garamond & Nunito (English), Bellefair & Heebo (Hebrew), from Google Fonts
- Icons: Google Material Symbols

## Project structure

```
├── index.html, pricelist.html, pictures.html, tips.html, contactus.html, support.html
├── site.css     # shared design for all pages
├── site.js      # menu, scroll animations, language switch
├── i18n.js      # all Hebrew translations
└── *.jpg        # photos
```

## Run it locally

Open `index.html` in a browser, or serve the folder with a small local server:

```bash
python -m http.server 5500
```

Then go to http://localhost:5500

## Editing the Hebrew text

Every translatable piece of text has a `data-i18n="key"` attribute in the HTML. The English text lives in the HTML itself, and the Hebrew text for each key lives in `i18n.js`. To change a Hebrew sentence, edit its line in `i18n.js`.

---

## 🇮🇱 עברית

<div dir="rtl">

### Closets Queen — סידור ארונות מקצועי מאת נוי כהן

**חיים מסודרים. חיים טובים יותר.**

🌐 **האתר החי:** https://noycohen240.github.io/Closet-Queen/

זה האתר של שירות מקצועי לסידור ארונות. באתר אפשר להכיר את השירות ואת הבעלים, לראות מחירון, לקרוא המלצות של לקוחות ולראות תמונות לפני ואחרי, לקבל טיפים לסידור ולהשאיר פרטים ליצירת קשר.

**האתר כולו באנגלית ובעברית**: לחיצה אחת על כפתור השפה מחליפה את כל העמודים, כולל כיוון מימין לשמאל.

### מה יש באתר

- **בית:** תמונות מתחלפות, הסיפור של Closets Queen ואיך זה עובד
- **מחירון:** מחירים לפי גודל ארון והערות חשובות
- **המלצות:** המלצות של לקוחות וגלריית לפני ואחרי
- **טיפים:** שבעה טיפים לשמירה על ארון מסודר
- **צרו קשר:** טופס יצירת קשר
- **תמיכה:** עזרה טכנית ומדיניות האתר

### נבנה עם

HTML, CSS ו-JavaScript בלבד, בלי ספריות חיצוניות.

### עריכת הטקסט בעברית

כל הטקסטים בעברית נמצאים בקובץ `i18n.js`. כדי לשנות משפט, עורכים את השורה שלו בקובץ.

</div>

---

© Closets Queen. All rights reserved.

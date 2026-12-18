# Closets Queen

**Professional Closet Organization by Noy Cohen**

*Organized Life. Better Life.*

**Live Website:** [https://noycohen240.github.io/Closets_Queen/](https://noycohen240.github.io/Closets_Queen/)

---

## About the Project

Closets Queen is a bilingual website for a professional closet organization service founded by Noy Cohen.

The website provides visitors with information about the service, pricing, customer reviews, before-and-after photos, and practical organization tips. It also includes a contact form for potential clients.

The website supports both English and Hebrew, with a fully implemented RTL layout for Hebrew. Visitors can switch between languages, and their language preference is saved while navigating between pages.

## Website Pages

| Page | File | Description |
|---|---|---|
| Home | `index.html` | Introduction, image slideshow, service overview and workflow. |
| Pricing | `pricelist.html` | Pricing plans based on closet size and service details. |
| Reviews | `pictures.html` | Customer testimonials and before-and-after gallery. |
| Tips | `tips.html` | Practical tips for maintaining an organized closet. |
| Contact | `contactus.html` | Contact form and inquiry information. |
| Support | `support.html` | Technical support and website policies. |

## Key Features

- **Bilingual Interface:** English and Hebrew support with a complete RTL layout.
- **Responsive Design:** Optimized for desktop, tablet and mobile devices.
- **Interactive Navigation:** Mobile-friendly navigation menu.
- **Image Slideshow:** Automatic slideshow on the homepage.
- **Before & After Gallery:** Interactive image gallery with enlarged previews.
- **Scroll Animations:** Smooth visual transitions throughout the website.
- **Language Persistence:** Remembers the visitor's language preference across pages.

## Technologies

The website was developed using:

- HTML5
- CSS3
- JavaScript

Additional resources:
- **Google Fonts:** Cormorant Garamond, Nunito, Bellefair and Heebo.
- **Google Material Symbols:** Interface icons.

No frameworks or build tools are required.

## Project Structure

```text
Closet-Queen/
│
├── index.html
├── pricelist.html
├── pictures.html
├── tips.html
├── contactus.html
├── support.html
│
├── site.css
├── site.js
├── i18n.js
│
└── Images/
    └── *.jpg
```

## Running Locally

Clone the repository:

```bash
git clone https://github.com/noycohen240/Closet-Queen.git
```

Navigate to the project folder and start a local server:

```bash
python -m http.server 5500
```

Open the following address in your browser:

```text
http://localhost:5500
```

Alternatively, open `index.html` directly in your browser.

## Language Management

The website uses a centralized translation system.

English content is defined directly in the HTML files, while Hebrew translations are maintained in `i18n.js`.

Each translatable element is associated with a `data-i18n` attribute, allowing the JavaScript language system to update the content dynamically.

---

## עברית

### Closets Queen – סידור ארונות מקצועי מאת נוי כהן

*חיים מסודרים. חיים טובים יותר.*

### אודות הפרויקט

Closets Queen הוא אתר תדמית עבור שירות מקצועי לסידור וארגון ארונות, שהוקם על ידי נוי כהן.

האתר מציג את השירותים המוצעים, מחירון, המלצות לקוחות, תמונות לפני ואחרי וטיפים לשמירה על סדר וארגון. בנוסף, האתר כולל טופס יצירת קשר עבור לקוחות המעוניינים בשירות.

האתר פותח בשתי שפות – עברית ואנגלית, עם תמיכה מלאה בכיווניות RTL. ניתן לעבור בין השפות בכל שלב, והעדפת השפה נשמרת לאורך המעבר בין העמודים.

### עמודי האתר

- **עמוד הבית:** היכרות עם השירות, תמונות מתחלפות ותהליך העבודה.
- **מחירון:** הצגת מחירים בהתאם לגודל הארון ופרטי השירות.
- **המלצות:** חוות דעת של לקוחות וגלריית תמונות לפני ואחרי.
- **טיפים:** שבעה טיפים לשמירה על ארון מסודר.
- **יצירת קשר:** טופס פנייה ללקוחות.
- **תמיכה:** מידע טכני ומדיניות האתר.

### טכנולוגיות

האתר פותח באמצעות HTML5, CSS3 ו-JavaScript, ללא שימוש ב-Frameworks.

בנוסף נעשה שימוש ב-Google Fonts וב-Google Material Symbols.

### מבנה הפרויקט

הפרויקט כולל שישה עמודי HTML, קובץ CSS מרכזי לעיצוב האתר, קובץ JavaScript לניהול האינטראקציות וקובץ `i18n.js` המרכז את התרגומים לעברית.

### עדכון תוכן בעברית

כל התרגומים לעברית מנוהלים בקובץ `i18n.js`. שינוי טקסט בעברית מתבצע באמצעות עדכון התרגום המתאים בקובץ.

---

© Closets Queen. All Rights Reserved.

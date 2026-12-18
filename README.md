# Closets Queen

**Professional Closet Organization by Noy Cohen**

*Organized Life. Better Life.*

**Live Website:** [https://noycohen240.github.io/Closet-Queen/](https://noycohen240.github.io/Closet-Queen/)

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

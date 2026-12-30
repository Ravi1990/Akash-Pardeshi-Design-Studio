# Akash Pardeshi Design Studio — Website

Premium multi-page static website. Pure HTML5, CSS3 and vanilla JavaScript.
No build step, no framework. Deployable directly on GitHub Pages.

## Deploy on GitHub Pages
1. Create a GitHub repository and upload **all files in this folder** to its root.
2. Repository → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Save. The site goes live at `https://<username>.github.io/<repository>/`.
   All internal paths are relative, so the repository subpath works correctly.
4. For a custom domain, add it under Settings → Pages → Custom domain.

## Before publishing — replace these placeholders
- **Domain:** canonical URLs, Open Graph URLs, `sitemap.xml` and `robots.txt`
  currently use `https://akashpardeshidesignstudio.example/`.
  Find-and-replace that domain with the real one everywhere.
- **Logo:** `assets/logo/logo.webp` is a temporary "AP" monogram.
  Replace it with the studio's original logo file (keep the same filename,
  or update the `<img class="brand-logo">` src in each page header).
- **Projects 02–10:** clearly labelled documentation placeholders.
  To publish a real project: copy `projects/aditech-it-office.html`,
  rename it, replace title/facts/photos, then update its card in
  `projects.html` (image, title, category, location, year) and add the
  URL to `sitemap.xml`.
- **Services list:** confirm the six service categories before publishing.
- **Studio address / Google Maps:** not added, because no verified street
  address was supplied. Add it to `contact.html` and the JSON-LD
  `LocalBusiness` block once confirmed.

## Content rules honoured
- Only verified facts are published: studio name, principal architect,
  B.Arch. (Marathwada Mitra Mandal's College of Architecture, 2010–2015),
  phone, email, Instagram handles, service areas (Pune, Nashik, Malegaon),
  and the Aditech IT Office (Pune, 2026, 1,240 sq.ft, 1 year), as published
  in The Architects Diary. Photography credited to Ar. Abhishek Chavhan.
- No invented projects, awards, testimonials, ratings or experience figures.
- The Maharashtra BPMS portal is not referenced on the site; add it only
  with an independently verified, accurate description of involvement,
  and never with private owners' names or application identifiers.

## Languages
English (source), Hindi and Marathi via the EN / हिं / मरा switcher.
Dictionaries live in `translations/hi.js` and `translations/mr.js`
(116 keys each, covering navigation, headings, buttons and body copy).
The choice persists in `localStorage` and applies without leaving the page.
Note: because languages switch client-side on the same URLs, no hreflang
tags are used — that is the correct approach for this setup. If separate
indexable `/hi/` and `/mr/` versions are created later, add hreflang then.

## Contact form
Static hosting has no server, so the form opens WhatsApp (primary) or the
visitor's email app with the enquiry pre-filled to +91 88888 56247 /
akashdesigns.co@gmail.com. To receive submissions silently instead, connect
a form service (e.g. Formspree, Web3Forms, Basin) and point the form action
at its endpoint.

## Structure
```
index.html  projects.html  about.html  services.html
publications.html  contact.html
projects/            aditech-it-office.html + project-02…10.html
assets/images/aditech-it-office/   descriptive filenames, alt text in HTML
assets/logo/logo.webp
css/style.css  css/responsive.css
js/main.js  navigation.js  gallery.js  projects.js  translations.js
translations/en.js  hi.js  mr.js
sitemap.xml  robots.txt
```

## Adding images
Use descriptive filenames (`project-name-city-room-01.jpg`), width/height
attributes in HTML, `loading="lazy"` below the fold, and meaningful alt text.
WebP versions can be added alongside JPGs with `<picture>` when originals
are available at higher resolution.

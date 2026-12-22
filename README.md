# Ahmed Mohamed Ismail - Portfolio

A static portfolio website built with HTML, CSS, vanilla JavaScript, and Bootstrap 5.3.2.

## Folder structure

- `index.html` - page content and SEO metadata
- `css/style.css` - custom theme-aware styles
- `js/main.js` - theme, mobile navigation, reveal, and footer behavior
- `js/i18n.js` - English and Arabic text
- `assets/images/` - profile image
- `assets/images/projects/` - project images
- `assets/cv/` - CV PDF file
- `assets/favicon.svg` - site icon
- `robots.txt` - crawler rules and sitemap location
- `sitemap.xml` - site URL for search engines

## Run locally

1. Open this folder in VS Code.
2. Install or enable the Live Server extension if needed.
3. Right-click `index.html` and choose **Open with Live Server**.

The site uses CDN links for Bootstrap, Bootstrap Icons, and their JavaScript bundle, so a network connection is needed.

## Deploy

This site has no build step. Deploy the project folder as a static site.

- **Netlify:** Create a new site from the project repository or upload the site folder. Set the publish directory to the project root.
- **Vercel:** Import the repository, select the static/other framework option, and use the project root as the output directory.
- **GitHub Pages:** Push the files to a repository, then enable Pages for the chosen branch and root folder in repository settings.

## Add a project

1. Copy one `<article class="card project-card">` in the Projects section.
2. Add the project image under `assets/images/projects/` and update its `src`, `alt`, and dimensions.
3. Replace the title, description, and technology chips with confirmed project details.
4. Add buttons only for links that have a URL, and use `target="_blank"` with `rel="noopener noreferrer"` for external links.
5. Keep technology chips `dir="ltr"` and add translation keys for new visible text in both language dictionaries.

## Projects

- Fresh-Cart E-Commerce
- mn-bety Multi-vendor Platform
- IMDb Clone
- Auto Showroom
- CarMotors
- E-Learning Platform API
- Saraha API Clone

## Add or edit a translation

1. Add the same key and its English and Arabic text to `translations.en` and `translations.ar` in `js/i18n.js`.
2. Add `data-i18n="key"` to the element in `index.html`.
3. For an accessible label or image description, use `data-i18n-aria-label="key"` or `data-i18n-alt="key"`.
4. Keep names, company and project names, certificates, and technology names unchanged.

## TODO checklist

- Create `assets/images/og-image.png` and update the Open Graph and Twitter image tags.
- Replace `ahmed-mohamed-ismail.vercel.app` with the final domain in the canonical URL, social metadata, `robots.txt`, and `sitemap.xml`.

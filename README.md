# Mahmoud Ayman Portfolio

A responsive static portfolio for Mahmoud Ayman, built with HTML, CSS, and vanilla JavaScript.

## Project structure

- `index.html` - page content and section markup only.
- `assets/css/style.css` - all colors, typography, layout, and responsive styles.
- `assets/js/main.js` - mobile navigation and the automatic footer year.
- `assets/image/` - profile, project previews, and favicon assets.
- `assets/font/` - Kalam font files used as an optional local font resource.

## Editing the site

Open `index.html` to change text, links, projects, certifications, or contact details.
Update theme colors at the top of `assets/css/style.css` in the `:root` CSS variables.
The only JavaScript behavior is in `assets/js/main.js`.

The portfolio email address is `mahmod.ayman451@gmail.com` and appears in the hero and contact
sections.

Project images are stored in `assets/image/`. Keep new image names free of spaces and update
the matching `<img src="...">` path in `index.html`.

## GitHub Pages deployment

1. Push the repository to GitHub on the `main` branch.
2. Open the repository's **Settings** page.
3. Select **Pages** in the left sidebar.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and the `/ (root)` folder, then save.

GitHub Pages will publish `index.html` at the repository's Pages URL. Changes pushed to the
selected branch are deployed automatically.

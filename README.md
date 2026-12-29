# Anfal Saidi portfolio
React, Vite, JavaScript, Tailwind CSS, Lucide. Requires Node.js 20.19+ or 22.12+.

    npm install
    npm run dev       # development
    npm run build     # production files in dist/
    npm run preview   # serve the build
    npm run deploy    # build and publish to GitHub Pages

Edit links, skills and projects in `src/data/content.js`; hero and about text in `src/App.jsx`.

Project image previews are ready to fill in: place screenshots in `public/projects/` and set each project's `image` field to a path such as `/projects/doify.webp` in `src/data/content.js`.

The travel photo gallery uses `travelPhotos` in `src/data/content.js`. Place images in `public/trips/`, then set each entry's `image`, `alt`, and optional `caption` fields.

The CV menu link opens `public/cv.html`, which previews the PDF and provides a download button. GitHub Pages is configured for `https://anfal-dev-s.github.io/portfolio/`; production builds use `/portfolio/` as their base path, while the development server stays at `/`.

Blog articles are maintained in `src/data/articles.js`. Keep each article slug unique, and add or replace its local cover in `public/blog/covers/` with matching `coverImage` and `coverAlt` values. Article links use `/blog/<slug>`; the production build includes a `404.html` fallback for static hosts.

# personal-site

Astro static site with a blue theme and light/dark mode.

## Run

    npm run dev      # http://localhost:4321
    npm run build    # outputs to dist/

## Make it yours

- `src/site.config.ts` — name, tagline, email, social links, nav
- `src/pages/index.astro` — homepage hero copy
- `src/pages/about.astro` — about page
- `src/content/writing/*.md` — blog posts (one file per post)
- `src/content/projects/*.md` — project cards (`group: "apps"` or `"research"`)
- `src/styles/global.css` — colors, fonts, spacing (change hue ~250 to retint)

## Deploy

Hosted on GitHub Pages at https://edwardchoi.me (ewc340.github.io redirects there). Every
push to `main` builds and deploys the site through `.github/workflows/deploy.yml`. The domain
is registered at GoDaddy, whose DNS has GitHub Pages' four A records for `@` and a `www`
CNAME to `ewc340.github.io`; `public/CNAME` holds the domain name.

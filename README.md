# 4ANIME site

Static site: no build step needed.

Files: `index.html`, `style.css`, `script.js`, `assets/` (images and videos).

## GitHub Pages
1. Upload all of these files to a repository (keep the `assets` folder).
2. Settings -> Pages -> Source: Deploy from a branch -> `main` / root -> Save.
3. Settings -> Pages -> Custom domain: enter your domain and save.
4. At your registrar add DNS records: for `www` a CNAME to `<your-username>.github.io`; for the root domain four A records to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153.
5. Tick "Enforce HTTPS" once it becomes available.

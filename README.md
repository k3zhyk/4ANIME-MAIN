# THE LOST PILL

Static site, no build step.

Files: `index.html` (home), `episodes.html` (all episodes), `style.css`, `script.js`, `assets/` (banner, videos, thumbnails, fonts).

## Edit the content
- Title position on the banner: `--title-top` at the top of `style.css`.
- How far the video box climbs over the banner: `--video-overlap` in `style.css`.
- Dragon paw over the video: put a transparent PNG at `assets/dragon-paw.png`. It is hidden automatically if the file is missing. Position and size are in `.paw` in `style.css`.
- New episode: add a button like the existing ones in `index.html` and `episodes.html` (`data-src` is the video file, `data-title` is the popup title), and drop the video and a thumbnail into `assets/`.
- X link: search for `x.com/4anime_bnb` in both HTML files.

## GitHub Pages
1. Upload all of these files to a repository (keep the `assets` folder).
2. Settings -> Pages -> Source: Deploy from a branch -> `main` / root -> Save.
3. Settings -> Pages -> Custom domain: enter your domain and save.
4. At your registrar add DNS records: for `www` a CNAME to `<your-username>.github.io`; for the root domain four A records to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153.
5. Tick "Enforce HTTPS" once it becomes available.
6. In `index.html` and `episodes.html` replace `k3zhyk.github.io/4ANIME-MAIN` in the `og:` and `twitter:` tags with your domain so link previews work.

## Stay Tallinn — Static Website

A simple, fast, and SEO-friendly static site for the Stay Tallinn Airbnb.

### Local preview

You can open `index.html` directly in a browser. For a closer-to-production preview with correct relative paths:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

### Deploying to GitHub Pages

1. Create a new GitHub repo (e.g. `staytallinn/staytallinn.github.io` or `staytallinn/site`).
2. Push this project:
   ```bash
   git init
   git branch -m main
   git add .
   git commit -m "Initial site"
   git remote add origin git@github.com:<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. Enable GitHub Pages in the repository settings:
   - Source: `Deploy from a branch`
   - Branch: `main` / root
4. Visit the Pages URL (e.g. `https://<your-username>.github.io/`).

### Custom domain (staytallinn.ee)

Once ready to use your domain:
1. In your repo, go to Settings → Pages → Custom domain → enter `staytallinn.ee`.
2. Add DNS records at your domain host:
   - `A` records to GitHub Pages IPs:
     - 185.199.108.153
     - 185.199.109.153
     - 185.199.110.153
     - 185.199.111.153
   - Optional `AAAA` for IPv6 (see GitHub Pages docs).
3. GitHub will create a `CNAME` file automatically when you set the custom domain. Alternatively, you can add a `CNAME` file with `staytallinn.ee` at the repo root.

Note: While testing on the default `*.github.io` domain, do not add `CNAME` yet.

### Adding photos later

- Replace placeholder images in `images/` with your real photos (keep filenames or update `index.html`).
- Recommended sizes:
  - Hero: 1600×1000 (JPG/WebP)
  - Gallery: 1200×800 (JPG/WebP)
- Optimize images (e.g., `sips` on macOS, or online compressors) to keep load fast.

### SEO checklist

- Update `<title>` and `<meta name="description">` in `index.html` to match the exact apartment highlights.
- Replace OpenGraph image URL with a real hero image hosted in this repo (GitHub Pages absolute URL) once photos are ready.
- Submit `sitemap.xml` to search engines after publishing.


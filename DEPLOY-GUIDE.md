# How to put your portfolio online (free) and get recruiters to find it

Your site is plain HTML, CSS and JavaScript. There is nothing to install or build, and hosting is free.

## 1. What is in the folder

```
index.html              the page structure (you rarely touch this)
assets/js/content.js    ALL your text, English and French (edit this)
assets/css/styles.css   colours, fonts, layout
assets/img/eya.jpg      YOUR PHOTO (add it, see step 2)
assets/cv/              your two CV PDFs (the download buttons use these)
```

## 2. Before you publish

1. **Add your photo.** Save it as `assets/img/eya.jpg`. Portrait, 4:5 ratio (for example 800 x 1000 px), under 300 KB. Until you do, the site shows your initials.
2. **Open `assets/js/content.js`** and fill the `SITE` block at the top:
   - `linkedin`: your profile URL. The LinkedIn button stays hidden while this is empty.
   - `showWhatsappNumber`: `true` shows your number on the page, `false` keeps it behind the WhatsApp button.
3. **Check the numbers.** The two CVs disagree on a few figures (see `Details-to-fill.docx`). Fix them in `content.js` so the site, the CVs and what you say in interviews all match.
4. **Preview on your computer.** Double-click `index.html`. Add `?lang=fr` to the address to see French.
   For a closer-to-real preview, run `npx serve` inside the folder.

## 2b. No computer? You can do all of this in a browser

- On GitHub, open a file (for example `assets/js/content.js`), tap the pencil icon, edit, and tap **Commit changes**. Vercel republishes by itself within a minute.
- To add the photo or a new CV, open the folder on GitHub and use **Add file > Upload files**.
- GitHub's upload page accepts the `.zip` only after you unzip it. Unzip it on your phone (the Files app) or at ezyzip.com first, then upload the contents.

## 3. Publish it (pick ONE option)

### Option A, recommended: Vercel + GitHub (updates go live automatically)
1. Create a free account at github.com and make a new repository called `portfolio`.
2. Click **Add file > Upload files**, drag in everything from the folder (keep the `assets` folder structure), then **Commit**.
3. Create a free account at vercel.com using "Continue with GitHub".
4. Click **Add New > Project**, pick `portfolio`, leave every setting as it is, click **Deploy**.
5. In about 30 seconds you get a link like `portfolio-eya.vercel.app`. That is your live site.
6. From now on, any change you commit to GitHub (for example editing `content.js`) updates the site within a minute.

### Option B, fastest (no accounts besides Netlify): drag and drop
1. Go to **app.netlify.com/drop** and sign up (free).
2. Drag the whole `eya-portfolio` folder onto the page.
3. You get a live link immediately. Rename it in **Site configuration > Change site name** (for example `eya-ben-della.netlify.app`).
4. To update, drag the folder again onto your site's **Deploys** page.

### Option C: Cloudflare Pages or GitHub Pages
Both are free too. Cloudflare Pages: upload the folder under **Workers & Pages > Create > Pages > Upload assets**. GitHub Pages: repository **Settings > Pages > Deploy from a branch > main**.

## 4. Get a professional address (recommended for recruiters)

A link like `eyabendella.com` looks far better on a CV than `xyz.vercel.app`.

1. Buy a domain (about 10 to 15 USD a year) at Cloudflare Registrar, Namecheap or Porkbun. Try `eyabendella.com`, `eyabendella.dev` or `eya-bendella.com`.
2. In Vercel: your project > **Settings > Domains > Add**, type the domain.
3. Vercel shows the DNS records to add. Paste them in your domain provider's DNS page. (Netlify has the same flow under **Domain management**.)
4. Wait 5 to 60 minutes. HTTPS (the padlock) is enabled automatically.
5. Open `index.html` and add the two lines below to the `<head>`, with your real domain, then publish again:
   ```html
   <meta property="og:url" content="https://eyabendella.com">
   <meta property="og:image" content="https://eyabendella.com/assets/img/og.png">
   ```
   `og.png` is the preview image shown when the link is shared on LinkedIn or WhatsApp. Use a 1200 x 630 px image (your photo and name on a plain background works well).

## 5. Make recruiters actually see it

| Where | What to do |
|---|---|
| LinkedIn | Add the link under **Contact info > Website**, and under **Featured** on your profile. Put it in your headline or About section too. |
| Both CVs | Add the link in the header next to your email. Use `https://yourdomain.com` on the English CV and `https://yourdomain.com/?lang=fr` on the French one. |
| Email signature | One line: "Portfolio: yourdomain.com". |
| Job applications | Paste the link in the "website" or "portfolio" field, and add one sentence in your cover message pointing to the Work section for the closest project to the role. |
| Google | Create a free account at search.google.com/search-console, add your domain, and click **Request indexing** for the home page. Your name should start appearing in search within days to a few weeks. |
| UAE job boards | Add the link to your profiles on LinkedIn, Bayt, GulfTalent and Naukri Gulf, and set your location preference to the UAE. |

Test the link preview by pasting your URL in a WhatsApp or LinkedIn message to yourself before you send it to anyone.

## 6. Editing later

- **Change a number or sentence:** edit `assets/js/content.js`, keep the quotes and commas as they are, save, and publish again (Option A: commit; Option B: drag the folder again).
- **Add a project:** copy one block inside `projects: [ ... ]` (from `{` to `}`), paste it after a comma, and edit the text. Do this in both `en` and `fr`.
- **Change colours:** the first lines of `assets/css/styles.css` (`--accent`, `--ink`, `--paper`).
- **Update your CV:** replace the PDFs in `assets/cv/` keeping the same file names.

## 7. Privacy note

Everything on a public website can be copied by anyone, including scrapers. Your email is visible. By default your phone number is not shown, only a WhatsApp button. Do not add your home address, ID numbers or client documents. The site already uses generic client descriptions. **Important:** the two CV PDFs in `assets/cv/` still name your clients (for example Délice Danone and Pharmagreb) and anyone can download them from the public site. Replace them with versions that use the same generic descriptions, or remove the CV buttons, before you publish.

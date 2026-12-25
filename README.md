# Bani's Creation & Interior

Official website of **Bani's Creation & Interior**, a designer-led interior design studio in Ulubari, Guwahati, Assam, led by interior designer **Bani Debroy Lodh**.

It is a plain static website with no build step, so it runs on GitHub Pages as it is.

## Files
```
index.html    the website
404.html      "page not found" page
style.css     all design and layout
script.js     galleries, reels, quote form, animations, music button and visitor analytics
music.mp3     optional soft piano music (off until the visitor allows it)
robots.txt    search-engine rules
sitemap.xml   sitemap for Google Search Console
.nojekyll     tells GitHub to serve the files exactly as they are
.htaccess     redirects and caching for cPanel/LiteSpeed hosting (GitHub ignores it)
images/       all photos, reel covers, logo and portraits
```

## Quick start (drag and drop)
Open this folder and select **everything inside it** (index.html, 404.html, style.css, script.js, music.mp3, robots.txt, sitemap.xml, the `images` folder and the hidden files `.nojekyll` and `.htaccess`). Then drag the selection into the upload page:
- **GitHub:** repository, then **Add file, then Upload files**, then **Commit changes**. Do not upload the folder itself, only what is inside it, so that `index.html` is at the top level.
- **cPanel (bcinteriorstudio.com):** File Manager, then `public_html`, then **Upload**. It is easier to upload the zip and choose **Extract**, then move the files out of the `banis-creation-interior` folder into `public_html`. In File Manager, tick **Settings, then Show Hidden Files** so that `.htaccess` is visible.

Tip: on Windows, hidden files such as `.nojekyll` and `.htaccess` are shown with **View, then Show, then Hidden items**. On a Mac, press **Cmd + Shift + .** in Finder.

## Publish on GitHub Pages
1. Create a new public repository, for example `banis-creation-interior`.
2. Click **Add file → Upload files**. Drag in **everything inside this folder**, including the `images` folder, then click **Commit changes**. `index.html` must sit at the top level, not inside another folder.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. After one or two minutes the site is live at `https://<your-username>.github.io/banis-creation-interior/`.

## Visitor numbers and click tracking (Google Analytics 4, free)
The site already records page visits and clicks. It starts working as soon as you add your own Measurement ID:
1. Sign in at https://analytics.google.com with the studio's Google account and choose **Start measuring**. Create a property named "Bani's Creation & Interior", set the time zone to India and the currency to INR, then pick **Web** as the platform.
2. Enter the website address (your GitHub Pages or custom-domain URL). Google shows a **Measurement ID** that looks like `G-AB12CD34EF`.
3. On GitHub, open `index.html`, click the pencil icon, find `<meta name="ga4-id" content="">` near the top, paste the ID between the quotes (`content="G-AB12CD34EF"`) and click **Commit changes**.
4. Visits appear under **Reports → Realtime** within a minute. Daily totals take up to 24 hours.

What you will see in Google Analytics:
- **Visitors:** users, new versus returning visitors, city, device (phone, tablet or computer) and the source of each visit (Google search, Instagram, Facebook, WhatsApp or direct). Find these under Reports → Acquisition and Reports → User attributes.
- **Clicks**, under Reports → Engagement → Events:
  - `social_click`: Instagram, Facebook or YouTube profile clicks (see the `link_label` parameter)
  - `contact_click`: WhatsApp, phone call or email taps
  - `generate_lead`: quote form sent to WhatsApp
  - `form_open`: Google Form (enquiry or careers) opened
  - `review_click`: Google reviews opened
  - `directions_click`: Google Maps directions
  - `video_click` and `video_play`: reels and project films
  - `photo_open`: portfolio, lookbook or award photo opened
  - `music_toggle`: music button used
  - `section_view`: how many visitors reached Awards, Portfolio, Services, Testimonials, Reviews, Quote or Contact
- To see which platform was clicked, open the event, then go to **Admin → Custom definitions** and add `link_label` and `section` as event-scoped custom dimensions. They then appear as columns in your reports.
- You can also mark `generate_lead` and `contact_click` as **Key events** (Admin → Events), so that enquiries are counted as conversions.

The footer tells visitors that visits are counted anonymously. To switch tracking off, empty the quotes again.

## Web address used for Google (SEO)
All search-engine settings already use the studio's own domain, **https://bcinteriorstudio.com/**:
- the canonical address, Open Graph and Twitter share tags, and the structured data (business, website, designer and award)
- `sitemap.xml`, including all image entries, which point to `https://bcinteriorstudio.com/images/...`
- the sitemap line in `robots.txt`

To make the site live on that address:
1. Publish on GitHub Pages as described above.
2. In **Settings → Pages → Custom domain**, enter `bcinteriorstudio.com` and save. Tick **Enforce HTTPS** once it becomes available.
3. With the domain provider, point `www` to GitHub with a CNAME record to `<your-username>.github.io`. If the bare domain should work too, add the four GitHub Pages A records (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153).
4. In Google Search Console, add `https://bcinteriorstudio.com/` and submit `https://bcinteriorstudio.com/sitemap.xml`.

If you publish on a different address (for example `https://<your-username>.github.io/banis-creation-interior/`), replace `https://bcinteriorstudio.com/` with that address in `index.html`, `sitemap.xml` and `robots.txt`. Keep the address ending in `/`. The page also corrects its own canonical address automatically wherever it is opened.

## Quick edits
- Phone / WhatsApp: search `9435431848` in `index.html` and `script.js`.
- Google Form link: search `docs.google.com/forms` in `index.html`.
- New photos: put them in `images/` and refer to them as `images/name.jpg`.

## Credits
- Photographs, reel covers, text and logo belong to Bani's Creation & Interior, taken from the studio's website, YouTube, Instagram and Quora pages. Some older photos that were only available at low resolution were enlarged (Real-ESRGAN upscaling) for clear display.
- Music: "Clair de Lune" by Claude Debussy (public domain), performed by Laurens Goedhart, CC BY 3.0, https://commons.wikimedia.org/wiki/File:Clair_de_lune_(Claude_Debussy)_Suite_bergamasque.ogg. Keep the footer credit if the music stays on the site.
- Fonts: Cormorant Garamond and Poppins (Google Fonts, SIL Open Font License). Styles include compiled Tailwind CSS (MIT License).

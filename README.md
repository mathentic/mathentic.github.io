# Mathentic

The landing page for [mathentic.com](https://mathentic.com), hosted on GitHub Pages. Plain HTML, CSS, and JavaScript; no build or dependencies required.

The page links to Mathentic on YouTube, Substack, and TikTok, then lists English resources, the Silkway Math Kazakh YouTube channel, and Kazakh resources.

## Updating content

Edit headings, channel addresses, and resource lists in `index.html`. Add published worksheets and blog posts as list items in the appropriate language section. The English section currently links to the blog; worksheet links and Kazakh resources can be added when available.

The Mathentic channel destinations are also configured in `links.js`. Keep those URLs and the visible addresses in `index.html` in sync. Logos and links work without JavaScript.

## Local preview

Run `python3 -m http.server 8000` in the repository, then open `http://localhost:8000`.

Edit styling in `styles.css`. Keep the existing `CNAME` for the custom domain. Publish through the repository's existing GitHub Pages process.

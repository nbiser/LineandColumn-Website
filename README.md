# Line & Column website

The public website for Line & Column, a Napoleonic strategy and tactics game in development.
It is plain HTML, CSS and JavaScript with no build step. GitHub Pages publishes the `main` branch at
https://nbiser.github.io/LineandColumn-Website/

## Copyright

© 2026 David Nathaniel Biser. All rights reserved.

The text, images and video on this site may not be reused without permission. To ask, write to lineandcolumn@gmail.com.

## Add a picture to the gallery

1. Put the picture in the `images/` folder. A JPG about 1920 pixels wide and under 300 KB is ideal.
2. Open `js/gallery-list.js`, copy one entry, and change its three lines:

   ```js
   {
     file: 'images/my-picture.jpg',
     alt: 'What the picture shows, for people who cannot see it.',
     caption: 'The words under the picture.'
   },
   ```

The order of the list is the order on the page. The grid and the full-screen viewer update themselves.

## Add a development log post

Open `devlog.html` and follow the note above the first post: copy the block between `START POST` and `END POST`,
paste it above the older posts, and change the id, date, heading and words.

## Add social media addresses

Paste the address into `js/social-links.js`. The footer and the press kit both read it from there.
Empty ones show "coming soon".

## Fill in the placeholders

Search the pages for `PLACEHOLDER`. Each one marks something not decided or not supplied yet.
The place for a mailing list form is marked `SIGN-UP FORM GOES HERE` in `index.html`.

## Change the menu or footer

Every page carries its own copy, so make the same change in each `.html` file.

## See the site on your own computer

Run this in the folder, then open http://localhost:8000

```bash
python3 -m http.server
```

## Move to your own domain

Replace `https://nbiser.github.io/LineandColumn-Website/` with the new address, everywhere it appears:

- every page except `404.html`: the canonical address, `og:url` and `og:image`
- `index.html`: also the two addresses in the VideoGame data
- `sitemap.xml`: every address
- `README.md`

Links between pages are relative and need no change. Then add a `robots.txt` containing
`Sitemap: https://your-domain/sitemap.xml`, and add the new address to Google Search Console.

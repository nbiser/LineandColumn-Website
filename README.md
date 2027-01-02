# Line & Column website

The public website for Line & Column, a Napoleonic strategy and tactics game in development.
It is plain HTML, CSS and JavaScript with no build step. GitHub Pages publishes the `main` branch at
https://lineandcolumngame.com/

## Copyright

© 2026 David Nathaniel Biser. All rights reserved.

The text, images and video on this site may not be reused without permission, with one exception:
YouTubers and streamers can use the pictures and videos in their videos and streams. For anything else, write to lineandcolumn@gmail.com.

## Add a picture to the gallery

1. Put the picture in the `gallery/` folder. A JPG 1920 pixels wide and under 350 KB is ideal.
   If you have a copy about 800 pixels wide, put it in `gallery/small/`.
2. Open `js/gallery-list.js`, copy one entry, and change its lines:

   ```js
   {
     file: 'gallery/my-picture.jpg',
     small: 'gallery/small/my-picture.jpg',
     alt: 'What the picture shows, for people who cannot see it.',
     caption: 'The words under the picture.'
   },
   ```

   You can leave out the `small` line. The page then shows the full picture in the grid.

The order of the list is the order on the page. The grid and the full-screen viewer update themselves.
`gallery/pictures.json` is only a record of the first 22 pictures. The site does not read it.

## Add a development log post

Open `devlog.html` and follow the note above the first post: copy the block between `START POST` and `END POST`,
paste it above the older posts, and change the id, date, heading and words.

## Add social media addresses

Paste the address into `js/social-links.js`. The footer and the press kit both read it from there.
Empty ones show "coming soon".

## Fill in the placeholders

Search the pages for `PLACEHOLDER`. Each one marks something not decided or not supplied yet.
The playtest sign-up form is on Tally. Its link is in `index.html` and `qa.html`, and `privacy.html` describes it.

## Change the price or the sale link

The price is in `index.html` (the top of the page and the VideoGame data), `press.html` and `qa.html`.
The itch.io link is in those three, in `battles.html`, `campaign.html` and `naval.html`, and in the 2 January 2027 post in `devlog.html`.

## Visitor numbers

The site counts visits with Cloudflare Web Analytics, which sets no cookies. See the numbers in the Cloudflare dashboard under
Web Analytics. The code is at the bottom of every page, and `privacy.html` describes it, so change both together.

## Change the menu or footer

Every page carries its own copy, so make the same change in each `.html` file.

## See the site on your own computer

Run this in the folder, then open http://localhost:8000

```bash
python3 -m http.server
```

## The address

The site's address is `https://lineandcolumngame.com/`. The `CNAME` file tells GitHub Pages to use it. If the address ever changes, replace it in:

- `CNAME`, `robots.txt` and `sitemap.xml`
- every page except `404.html`: the canonical address, `og:url` and `og:image`
- `index.html`: also the two addresses in the VideoGame data
- `README.md`

Links between pages are relative and need no change.

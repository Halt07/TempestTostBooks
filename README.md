# Tempest Tost Books: publisher site

React and Vite, published with GitHub Pages. It works the same way as the BryanChristensen author site.

    yarn install
    yarn dev        # work on the site, with live updates
    yarn test       # check the content files
    yarn build      # make the finished site in dist/
    yarn preview    # look at the finished site

## Changing content

Each book and author is one Markdown file in `src/content`. The file's name becomes its web address.
To add one, copy an existing file, rename it, edit it, and put its picture in `public/images`.

- **Books** (`books/`): `order` sets the position (1 is first). `featured: yes` also shows it on Featured Books.
  `author` is the name of a file in `authors/`, without `.md`. `buy` can be left out; with it, the Amazon badge appears.
  `languages` can be left out too, and then its line is hidden. `audience` (such as `For teens and up`) shows under the
  title in lists.
  Without `image`, a "Cover coming soon" stand-in is shown. 6 x 9 covers (such as 1200 x 1800 pixels) line up best.
- **New Releases**: lists every book released in the past 6 months, newest first, using the `released` line in its file.
  Write the date like `October 3, 2026`. A book with `Scheduled for January 1, 2027` appears on that day, and one with
  `Coming soon` isn't listed. The site is rebuilt every night to keep the list current; GitHub stops doing that after 60
  days without a change to the repository, until you turn it back on under Actions. To change the 6 months, edit
  `NEW_FOR_MONTHS` in `src/releases.ts`.
- **Collections** (`collections.json`): groups of books, such as Sci-Fi Marvels, each with its own page and a button on
  All Books. To put a book in one, add its `slug` to the book's file: `collections: sci-fi`. For more than one, use
  commas: `collections: sci-fi, older-readers`. To make a new collection, copy a block and change its `slug`, `title`
  and `intro`. It stays hidden until a book uses it.
  A collection with two or more books from the same series shows one card for the series instead of each book.
- **Series**: add `series: The Stormfire Divide` and `bookNumber: 3` to a book's file. The series page is made for you, with
  its books in order, and is linked from the Series page. Spell the name the same way in every book. Books without a
  `series` are listed under Standalone Books. A series page uses its first book's description. To give it its own,
  add a file named after the series to `src/content/series/`, such as `the-stormfire-divide.md`. It looks like a book's file:
  `title` at the top, then the description. Any of them can be left out.
- **Authors** (`authors/`): `popular` is the name of a file in `books/`, without `.md`. It and `website` can be left out.
- **Cropping**: the wide picture at the top of a page is trimmed to fit. Add `crop: top`, `crop: bottom` or a height such
  as `crop: 20%` to choose the part that stays.
- **Home, About and list introductions**: `text.json`.
- **Wider gaps between sentences**: type `&emsp;` where you'd press Tab, such as `Watching the guards.&emsp;Watching the bloom.`
- **Email, phone and the menu**: `src/site.ts`.
- **Colors and fonts**: the top of `src/styles.css`.
- **Slide-in effect**: `--slide-time` and `--slide-distance` in `src/styles.css`. What slides is listed in `src/useSlideIn.ts`.
- **Mist on book pages**: under `.mist` in `src/styles.css`. Its pictures are `mist.webp` and `spray.webp`.
- **Waves on the home page**: their speed is under `.waves` in `src/styles.css`, and their shapes are at the top of `src/pages/Home.tsx`.
- **Book storm**: covers swirl into place on lists of books. Its speed and size are at the top of `src/useSwirl.ts`. To turn it off, remove `useSwirl(pathname)` from `src/App.tsx` and the script from `index.html`.

## Publishing

1. Push to `main` on GitHub. In the repository, set Settings > Pages > Source to **GitHub Actions**.
2. Check the site at its github.io address.
3. For the custom domain, follow GitHub's "Managing a custom domain for your GitHub Pages site" guide.
   Enter the domain under Settings > Pages first, then change the DNS records at GoDaddy (and remove its forwarding).
   Leave any MX records alone; they are for email. Then run the deploy workflow again.

# Neshan Shrestha: portfolio

Static site (HTML, CSS, JavaScript). No build step.

## Put it online (GitHub Pages)
1. Replace everything in your `Neshan.github.io` repo with the files in this folder.
2. Commit and push to `main`. The workflow in `.github/workflows/static.yml` deploys it.

## Where the work lives
Each client has its own folder inside `images/work/`. Use lowercase folder and file names only: GitHub Pages is case sensitive.

    guntabya/            Guntabya
    reiwa-academy/       Reiwa International Academy
    himalayan-zen/       Himalayan Zen
    sargam/              Sargam Chemical packaging
    packaging/           Aqua Noir perfume box
    kosps/               Kathmandu Om Shree posts
    festival-and-brand/  Festival greetings and brand posts
    adopt/               Adopt (Nepa Cosmetic Plastic Surgery posts)
    3d-design/           SketchUp kitchen and TV cabinet renders
    logo/                Individual logos

## Add new work to an existing client
1. Save two copies of the image in that client's folder:
   `my-design-thumb.webp` (520px wide) and `my-design-full.webp` (up to 1800px wide).
   Never upload raw PNG or JPG files: they are 1 to 6 MB each and make the site slow.
2. Add one line to that client's `works` list in `js/data.js`:
   `{ file: 'my-design', w: 520, h: 520, title: 'My design' }`
   (`h` is the thumb height in pixels.)

## Add a new client
1. Create `images/work/<new-folder>/` and put the images there.
2. Copy one client block in `CLIENTS` (`js/data.js`), give it a **unique** `key`, and change the folder, name, text and works.
   It automatically gets a filter tab and project count.

The gallery starts in a randomized order that stays the same while switching filters. A work can optionally contain an `images` array of `{ file, w, h }` entries for multiple full-size images; the first is used as the thumbnail.

## Editing the text sections
Everything is in `js/data.js`:
- `ABOUT`: your bio paragraphs and the quick facts card
- `SKILLS`: the three skill groups
- `SOCIAL`: email and links used by the contact form
- `EXPERIENCE`, `SERVICES`, `CERTS`, `PROJECTS`: as before

## CV
`assets/Neshan-Shrestha-CV.pdf` is the file behind every "Download CV" button. Replace it with your own PDF (same name) whenever you update your CV.

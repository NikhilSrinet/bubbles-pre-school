# Bubbles Pre School · Safedabad

[**Visit the live website ↗**](https://bubbles-pre-school.vercel.app) · [Classes](https://bubbles-pre-school.vercel.app/class.html) · [Photo gallery](https://bubbles-pre-school.vercel.app/gallery.html) · [Contact the school](https://bubbles-pre-school.vercel.app/contact.html)

A responsive website for families exploring Bubbles Pre School in Safedabad. Parents can see a day at school, meet the teaching team, find directions and call the office to arrange a visit.

## Explore the website

| Page | What families can do |
| --- | --- |
| Home | Browse the school slideshow, check opening hours and call admissions |
| About Us | Learn about play-based learning, facilities and daily activities |
| Classes | Explore drawing, group activities and early learning |
| Teachers | Meet the founder, teachers and support staff |
| Gallery | Filter photos, open a larger view and navigate with arrow keys or Escape |
| Learning at home | Try three activities with everyday objects |
| Contact | Find office hours, directions, phone numbers and email |

## Run locally

The site uses HTML, CSS and JavaScript with locally hosted fonts. The generated pages are included, so opening `index.html` directly works without installing packages.

```sh
git clone https://github.com/NikhilSrinet/bubbles-pre-school.git
cd bubbles-pre-school
node build.mjs
```

Node.js is only required to regenerate pages or prepare a deployment. There is no database or booking backend. **Plan a Visit** takes families to the contact page.

## Make changes

| File | Purpose |
| --- | --- |
| `build.mjs` | Shared header and footer, school details, page content and image lists |
| `css/school.css` | Colours, typography, layouts and mobile breakpoints |
| `js/school.js` | Navigation, slideshow, gallery filters and photo viewer |
| `img/`, `logo.jpg`, `fonts/` | Published images, school logo, fonts and their licences |
| `publish.mjs` | Regenerates the pages and copies the static files into a deployment folder |

Edit the source in `build.mjs` and run `node build.mjs` before committing. Direct edits to the seven generated HTML files will be overwritten.

For new photos, use images cleared for public sharing. Add the filename to the relevant list in `build.mjs` and allow the exact path in `.gitignore`. Check the image on mobile and desktop before publishing.

## Deploy to Vercel

The production site is deployed manually. From the repository root, with the Vercel CLI installed and signed in, run the following commands.

```sh
node publish.mjs
vercel deploy ./bubbles-pre-school --prod
```

Select the existing `bubbles-pre-school` project if prompted. Use a clean output folder when removing assets, since the script copies files without deleting older ones. After deployment, check the [live homepage](https://bubbles-pre-school.vercel.app), gallery controls and contact links.

## Design and development

**Nikhil Srinet**
# geetikavadali.github.io

Personal academic website, built with [Jekyll](https://jekyllrb.com/) and no theme.
Pushing to `main` builds the site and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).

## Where things live

| To change | Edit |
| --- | --- |
| Bio, subtitle, photo, research interests | `_pages/about.md` |
| Nav links, contact links, CV PDF path | `_config.yml` (`nav`, `social`, `cv_pdf`) |
| News | one file per item in `_news/` (front matter: `title`, `date`) |
| Publications | `_bibliography/papers.bib` (see below) |
| CV page | `_data/cv.yml`; the PDF is `assets/pdf/GV_Resume.pdf` |
| Blog posts | `_posts/` (synced daily from Substack by `bin/sync_substack.py`) |
| Sketchbook | `_data/sketches.yml` and `assets/img/sketches/` |
| Bookshelf (hidden) | `_pages/bookshelf.md` (`published: false`), data from `bin/sync_hardcover.py` |
| Colours and fonts | top of `assets/css/main.scss` (light and dark theme blocks) |

### Publication fields

Besides normal BibTeX fields, each entry can have:

- `abbr={IEEE ISBI}`: short venue label on the card
- `preview={file.png}`: thumbnail from `assets/img/publication_preview/`
- `selected={true}`: also show it on the home page
- `pdf={...}`, `code={...}`: extra buttons
- `dimensions={true}`: Dimensions citation badge (needs a `doi`)

Your name is bolded wherever the last name matches `scholar.last_name` in `_config.yml`.

## Run locally

Needs Ruby 3.1 or newer (`brew install ruby`).

```sh
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

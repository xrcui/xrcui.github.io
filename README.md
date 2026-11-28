# Xinrui Cui’s academic website

The `site/` folder is the complete website. Edit its HTML and CSS directly.

## Local preview

From the repository root, run the following with Python 3.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory site
```

Open [the local home page](http://127.0.0.1:8080/). Save a change and refresh the browser to see it. Press Ctrl+C in the terminal to stop the preview. The server also serves the [publications page](http://127.0.0.1:8080/publications/) and the [404 page](http://127.0.0.1:8080/404.html).

## Editing

| To update | Edit |
| --- | --- |
| Biography, news, group, teaching, and selected publications | `site/index.html` |
| Full publication list | `site/publications/index.html` |
| Typography, colors, spacing, and responsive layout | `site/assets/css/main.css` |
| Portrait and paper figures | `site/assets/img/` |

For a new paper, copy an existing list item in the appropriate section of the publications page. If it is also a selected paper, update the home page entry as well. The three HTML pages each contain their own navigation and footer.

## GitHub Pages

Push a commit to `main` to publish the website. The **Publish static site** workflow copies the contents of `site/` to the root of `gh-pages`. GitHub Pages serves that branch with **Deploy from a branch** and **/(root)** selected in the repository’s Pages settings. You can follow the publish run and the subsequent Pages deployment in the repository’s Actions tab.

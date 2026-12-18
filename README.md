# D6 Dungeons

A small, data-driven static webpage. The site reads its adventure list from `data.json`; edit that file to update the page without changing the HTML.

## Edit the content

Update the `title`, `description`, and `adventures` in `data.json`. Each adventure needs a `name` and `description`; `difficulty` is optional. Commit the changes to the `main` branch to publish them.

## Publish with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and `/ (root)`, then save.
4. After the first build completes, GitHub Pages will show the public website URL on that settings page.

The site uses only static files and browser JavaScript; no build step or server is required.

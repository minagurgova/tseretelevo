# Церетелево — история и места

The complete static site is in `dist/`. The GitHub Actions workflow publishes that folder directly. The site needs no build or server-side code.

## Publish to GitHub Pages

1. Extract the ZIP and commit its contents to the default branch of a GitHub repository. Keep the hidden `.github` folder at the repository root, next to `dist`.
2. In the repository, open **Settings → Pages** and select **GitHub Actions** as the source.
3. Open **Actions → Deploy Церетелево to GitHub Pages → Run workflow** and select the default branch. The deployment run shows the published URL. Later pushes to the default branch publish automatically.

For a standard project repository named `tseretelevo`, the URL is `https://<owner>.github.io/tseretelevo/`. The site uses relative asset paths and fragment navigation, so it also works at the root of a GitHub Pages domain.

To preview locally, run `python3 -m http.server 8000 --directory dist` from the repository root and open `http://localhost:8000/`.

[GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

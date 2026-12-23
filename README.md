# LinkTree — Đỗ Đình Khang (@MelonK)

A personal bio-link page styled in the **MelonK ("Watermelon Pop") Neo-Brutalist** theme, ready to deploy directly on **GitHub Pages** (zero-build: pure HTML, CSS, and Vanilla JS).

## Deploy on GitHub Pages

1. Push the repository to the `main` branch.
2. Go to **GitHub → Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch** → branch `main`, folder `/ (root)` → click **Save**.
4. Wait ~30–60 seconds and your site will be live at:
   - `https://oopsnooob.github.io/LinkTree/` (if the repository is named `LinkTree`).

### Tip: Use the root URL `https://oopsnooob.github.io/` (without `/LinkTree`)

GitHub Pages serves the root URL `https://oopsnooob.github.io/` only from a repository named `<username>.github.io`.
- Go to **Settings → General → Repository name** and rename `LinkTree` to **`OopsNooob.github.io`** (or push this code to a repo with that name).
- Every local asset uses relative paths (`./`), so it works on both `/LinkTree/` and the root domain with **zero code changes**.

## Customize Links & Profile

Edit [`config.js`](./config.js) (you can even edit it directly on GitHub and commit):
- `profile`: display name, subtitle, section title, GitHub avatar URL, and local chibi avatar path.
- `links`: list and order of social channels (`pinned: true` adds the 3D pushpin sticker).
- `email`: split `user` and `domain`, assembled at runtime to reduce raw email scraping.

## Local Preview

```bash
python -m http.server 8765
```

Then open `http://127.0.0.1:8765/` in your browser.

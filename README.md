# PageExtract

PageExtract is a Chrome Manifest V3 extension that extracts the current article on your device. It reads the rendered DOM of the tab you choose and returns the title, author, publication date, and a clean body. Nothing is uploaded, and the extension does not call a backend.

The interface defaults to English and can switch among nine languages: English, German, French, Spanish, Italian, Japanese, Korean, Simplified Chinese, and Traditional Chinese.

## Install

Install PageExtract from the Chrome Web Store:

https://chromewebstore.google.com/detail/pageextract-%E2%80%94-local-artic/hiemgeajbpmeifeejpjejjipcafkncnp

After installation, open an article page and click the PageExtract icon.

- Website: https://pageextract.tools.place
- Privacy policy: https://pageextract.tools.place/privacy.html
- Source: https://github.com/j2jstudio/PageExtract

## Privacy and permissions

PageExtract requests only `activeTab` and `scripting`.

- `activeTab` gives temporary access to the tab you chose after you click the extension icon.
- `scripting` injects a local reader so the extension can read the rendered page.

There are no host permissions, no analytics, and no remote code. Article text stays in the browser. The latest extraction is kept in IndexedDB for the reader page. The language choice is stored in `localStorage`.

## Repository layout

- `extension/` — Chrome extension source, tests, and build scripts
- `website/` — static site for `https://pageextract.tools.place`
- `store/` — Chrome Web Store icons, promo tiles, screenshots, and listing copy

## Develop and verify

Run these commands inside `extension/`:

```bash
cd extension
npm install
npm run verify
```

`npm run verify` checks repository structure, TypeScript, ESLint, unit tests, and the production build. The unpacked extension is written to `extension/dist/`.

## Load an unpacked build

Use this path when you are developing locally:

1. Open `chrome://extensions`.
2. Turn on Developer mode.
3. Choose **Load unpacked**.
4. Select the `extension/dist/` directory.
5. Open an article page and click the PageExtract icon.

## Website and feedback

`website/` is a static site. Deploy it to `https://pageextract.tools.place`. The privacy policy URL is `https://pageextract.tools.place/privacy.html`.

The homepage embeds the shared feedback form:

`https://feedback.tools.place/?embedded=1&product_name=PageExtract`

A full-page fallback is:

`https://feedback.tools.place/?product_name=PageExtract`

The static site does not contain an app secret. Feedback is submitted by the feedback service to `POST https://feedback.tools.place/api/v1/feedback`.

## License

PageExtract is released under the MIT License. See `LICENSE`.

## Credits

PageExtract is built on the MIT-licensed [webxtract](https://github.com/taehnkim/webxtract) project. The browser bundle, `tiny.bin` weights, and third-party notices under `extension/vendor/webxtract` follow the webxtract MIT license and its third-party licenses.

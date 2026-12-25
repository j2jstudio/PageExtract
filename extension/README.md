# PageExtract extension

Chrome Manifest V3 extension source. Run install, verification, and the production build from this directory.

```bash
npm install
npm run verify
```

`npm run verify` checks the whole repository structure, then runs type checking, ESLint, unit tests, and the production build. Load `dist/` as an unpacked extension.

The default UI language is English. The popup can switch among English, German, French, Spanish, Italian, Japanese, Korean, Simplified Chinese, and Traditional Chinese.

Only `activeTab` and `scripting` are requested. Install the published extension from the Chrome Web Store: https://chromewebstore.google.com/detail/pageextract-%E2%80%94-local-artic/hiemgeajbpmeifeejpjejjipcafkncnp

See the repository root `README.md` for loading steps, the website, and the webxtract credit.

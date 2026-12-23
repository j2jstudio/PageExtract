# PageExtract Chrome Web Store Listing (English)

## Extension Name
PageExtract — Local Article Extractor

## Short Summary
Extract the current article locally in Chrome. Title, author, date, and clean body stay on your device.

## Detailed Description
PageExtract turns the article in your current tab into clean, reusable text without sending the page to a server.

Click the toolbar icon on an article page. PageExtract reads the rendered DOM, including pages that finish drawing with JavaScript, and shows:

- Whether the page looks like an article
- Title, authors, and publication date
- Clean body text
- Confidence scores for each field

From the same popup you can:

- Open a reader view and copy the clean body
- Copy a structured AI context with character and token estimates
- Copy or download a Markdown or plain-text clip
- Generate APA, MLA, and BibTeX citations

If a page is not an article, cannot be scripted, or is missing fields, PageExtract explains the problem and lets you fall back to raw text or fill in the fields yourself.

The interface is available in English, German, French, Spanish, Italian, Japanese, Korean, Simplified Chinese, and Traditional Chinese. English is the default.

PageExtract is built on the MIT-licensed open-source project webxtract. The model weights ship inside the extension. There is no backend and no remote code.

## Category
Productivity

## Official URL
https://pageextract.tools.place

## Support URL
https://feedback.tools.place/?product_name=PageExtract

## Privacy Policy URL
https://pageextract.tools.place/privacy.html

## Single Purpose Description
PageExtract extracts article metadata and clean body text from the current tab so the user can read, copy, clip, or cite that article locally.

## Permission Justification
- `activeTab`: grants temporary access to the tab the user chose by clicking the extension icon. PageExtract does not request access to every site.
- `scripting`: injects a local, read-only collector into that tab so the extension can read the rendered HTML after JavaScript has run.

## Remote Code
No. All JavaScript, the webxtract browser bundle, and the `tiny.bin` weights are packaged inside the extension. The extension does not load or execute remote code.

## Data Usage
- PageExtract does not collect or transmit personally identifiable information.
- PageExtract does not collect health information, financial information, authentication information, personal communications, location, web history, user activity, or website content for the developer.
- Extracted article text stays in the browser. The latest result is stored locally in IndexedDB so the reader page can open it.
- Language preference is stored locally in `localStorage`.
- The extension does not sell user data.
- The extension does not use or transfer user data for purposes unrelated to extracting the current article.
- The extension does not use or transfer user data to determine creditworthiness or for lending purposes.

## Privacy Certification Checkboxes
- I do not collect user data: the extension processes page content locally and does not send it to the developer.
- Data is not sold to third parties.
- Data is not used or transferred for purposes unrelated to the single purpose.
- Data is not used or transferred to determine creditworthiness or for lending.

CUSTOM AD BLOCKER & REPLACER — PROJECT FILES

START HERE
1. Extract the ZIP and keep the custom-ad-replacer folder in a permanent place,
   such as your Desktop. Chrome loads the extension from this folder.
2. In Google Chrome, enter chrome://extensions in the address bar.
3. Turn on Developer mode at the top right.
4. Click Load unpacked and select the custom-ad-replacer folder containing
   manifest.json. Select this custom-ad-replacer subfolder within the package.
5. Open Chrome's puzzle-piece Extensions menu. Pin Custom Ad Blocker & Replacer.
6. Click the extension's toolbar icon to open its settings.

TRY THE INCLUDED PRACTICE PAGE
1. On chrome://extensions, find this extension, click Details, and enable
   Allow access to file URLs. This lets the content script run on the local demo.
2. Double-click demo.html inside the extracted folder to open it in Chrome.
3. The orange sample ad spaces should become custom replacement cards.
4. In the extension popup, enter your own replacement message and save.
   Existing replacement cards should update immediately.
5. Try Image mode, enter assets/banner.png as the image path, and save.
   The image is included; there is no need for an external image URL.
6. Click Add dynamic sample ad on the practice page. It should be replaced too.
7. Try Reset in the popup to restore the supplied defaults.

For an HTTP alternative to opening a file, serve this folder with a local web
server and visit its demo.html. File access is needed only for file:// pages.
After reloading the extension itself, reload any open practice/web pages too.

CHECK NETWORK BLOCKING
Cosmetic replacement and network blocking are separate features. The local demo
shows replacement without sending requests to real advertising services.

Open network-test.html from the parent folder in the same regular Chrome
profile where the extension is enabled. Open DevTools > Network, filter by
adsbygoogle, and click Run network test. Compare with only this extension
switched off, then switch it back on. Other blockers can also affect the URL.
Incognito requires its own extension permission; regular Chrome was used for
the blocked-request evidence.

EXTENSION FILES
manifest.json — Manifest V3 configuration and permissions.
rules.json    — 18 supplied network block rules targeting selected domains.
cosmetic.js   — Detects marked ad elements, preserves their dimensions, and
                replaces them with custom content. Watches newly added nodes.
popup.html    — Settings interface; reconstructed because the pasted version
                did not include its HTML.
popup.css     — Settings interface styles.
popup.js      — Validates settings and saves them using chrome.storage.sync.
assets/banner.png — A bundled sample replacement image.

PRACTICE AND REFERENCE FILES
demo.html, demo.css, demo.js — A local page with initial and dynamic ad slots.
README.txt                 — These instructions.
TEST_RESULTS.txt           — Checks actually completed on this package.

WHAT TO UNDERSTAND FOR YOUR ASSIGNMENT
- declarativeNetRequest applies the static blocking rules in rules.json.
- Cosmetic replacement operates on detected page elements through the DOM.
- chrome.storage.sync retains settings; onChanged updates replacement cards
  already present in open pages.
- MutationObserver notices newly added matching elements.
- User text uses textContent. Image URLs and links are checked before use.

SCOPE AND LIMITS
This is a small class example based on the code you supplied. Its 18 domain
rules and explicit selectors are not a complete commercial filter list. It
will not detect every ad. Generic selectors can also match legitimate content.
Browser settings pages, the Chrome Web Store, and other protected pages do not
allow this content script. Parent-page scanning does not enter page shadow
trees or iframe documents; identified ad iframe elements can be replaced.

SOURCE NOTES
The five code sections in your pasted assignment were used as the base.
The missing popup HTML, sample image, practice page, instructions, and checks
were added. Small fixes compare extension URLs by protocol and host, compare
ad iframe hosts by hostname, and watch additional relevant DOM attributes.

The pasted assignment does not specify Canvas deliverables or a grading rubric.
Keep this project folder and gather screenshots of your own working tests;
confirm the actual submission requirements in Canvas before submitting.

OFFICIAL REFERENCE
https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world
https://developer.chrome.com/docs/extensions/reference/api/declarativeNetRequest
https://developer.chrome.com/docs/extensions/reference/api/storage

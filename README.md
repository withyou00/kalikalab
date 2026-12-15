# ಕಲಿಕಾ ಲ್ಯಾಬ್ · Kalika Lab (ಹೆಸರು ತಾತ್ಕಾಲಿಕ / placeholder name)

ಕನ್ನಡ ಮತ್ತು English ಎರಡರಲ್ಲೂ ಸಮಾಜ ವಿಜ್ಞಾನದ ಇಂಟರಾಕ್ಟಿವ್ ಕಲಿಕೆ (6ನೇ ತರಗತಿ ಮಟ್ಟದಿಂದ ಪ್ರಾರಂಭ).
Interactive social-science learning in Kannada and English. No server, no framework, no tracking: plain HTML, CSS and JavaScript.

## ಮೊದಲ ಬಿಡುಗಡೆಯ 8 ವಿಷಯಗಳು / First release: 8 topics
1. ಭಾರತದ ರಾಜ್ಯಗಳು ಮತ್ತು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳು (28 + 8)
2. ಕರ್ನಾಟಕದ ಜಿಲ್ಲೆಗಳು (31; ವಿಜಯನಗರ, ಬೆಂಗಳೂರು ದಕ್ಷಿಣ/ಉತ್ತರ ಸೇರಿ)
3. ಖಂಡಗಳು ಮತ್ತು ಮಹಾಸಾಗರಗಳು
4. ಕರ್ನಾಟಕದ ನದಿಗಳು ಮತ್ತು ಜಲಪಾತಗಳು
5. ಅಕ್ಷಾಂಶ ಮತ್ತು ರೇಖಾಂಶ
6. ಮಳೆ ಹೇಗೆ ಆಗುತ್ತದೆ (ಜಲಚಕ್ರ + ಪಶ್ಚಿಮ ಘಟ್ಟದ ಪರ್ವತ ಮಳೆ)
7. ಕುಂಬಾರಿಕೆ ಮತ್ತು ನೇಕಾರಿಕೆ
8. ಕರ್ನಾಟಕದ ರಾಜವಂಶಗಳ ಕಾಲರೇಖೆ

ಪ್ರತಿ ವಿಷಯದಲ್ಲಿ: ಕಲಿ → ನೋಡು → ಆಡು → ಪರೀಕ್ಷೆ (5 ಪ್ರಶ್ನೆ, "ಮತ್ತೊಂದು ಸೆಟ್" ಬಟನ್).

## GitHub Pages ನಲ್ಲಿ ಹಾಕುವ ಹಂತಗಳು / Publish on GitHub Pages
1. github.com ನಲ್ಲಿ ಹೊಸ repository ಮಾಡಿ (ಉದಾ. `kalika-lab`). Public ಆಗಿರಬೇಕು (ಉಚಿತ Pages ಗೆ).
2. ಈ ZIP ಅನ್ನು ಬಿಚ್ಚಿ; ಒಳಗಿನ **ಎಲ್ಲಾ ಫೈಲ್ ಮತ್ತು ಫೋಲ್ಡರ್‌ಗಳನ್ನು** (index.html, css, js, data, fonts, ...) repository ಗೆ "Add file → Upload files" ಮೂಲಕ ಹಾಕಿ. `index.html` repository ಯ ಮೇಲ್ಮಟ್ಟದಲ್ಲಿರಬೇಕು.
3. Settings → Pages → Source: "Deploy from a branch", Branch: `main`, Folder: `/ (root)` → Save.
4. 1-2 ನಿಮಿಷದ ನಂತರ `https://<ನಿಮ್ಮ-ಹೆಸರು>.github.io/kalika-lab/` ನಲ್ಲಿ app ತೆರೆಯುತ್ತದೆ.

ಟಿವಿ/ಪ್ರೊಜೆಕ್ಟರ್‌ಗೆ: ಮೇಲಿನ "A+" ಬಟನ್ ಅಕ್ಷರ ದೊಡ್ಡದು ಮಾಡುತ್ತದೆ. ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ `index.html` ಅನ್ನು ಡಬಲ್ ಕ್ಲಿಕ್ ಮಾಡಿದರೂ ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆ ತೆರೆಯುತ್ತದೆ.

## ಫೈಲ್‌ಗಳ ರಚನೆ / Structure
- `data/geo-*.js`: ನಕ್ಷೆಗಳು (SVG path). ಮತ್ತೆ ತಯಾರಿಸುವ ಅಗತ್ಯ ಇಲ್ಲ.
- `js/data.js`: ಖಂಡ, ನದಿ, ಜಲಪಾತ, ರಾಜವಂಶ ಮಾಹಿತಿ. **ಮಾಹಿತಿ ಬದಲಿಸಲು ಇಲ್ಲಿ ತಿದ್ದಿ.**
- `js/i18n.js`: ಬಟನ್/ಸಂದೇಶಗಳ ಕನ್ನಡ-English.
- `js/core.js`: ಎಲ್ಲಾ ವಿಷಯಗಳು ಬಳಸುವ ಸಾಮಾನ್ಯ ಭಾಗಗಳು (ಪ್ರಶ್ನೆ, ನಕ್ಷೆ, ಆಟಗಳು).
- `js/mod-*.js`: ಒಂದೊಂದು ವಿಷಯ. ಹೊಸ ವಿಷಯ ಸೇರಿಸಲು `mod-history.js` ಅನ್ನು ಮಾದರಿಯಾಗಿ ನಕಲು ಮಾಡಿ, `index.html` ನಲ್ಲಿ `<script>` ಸಾಲು ಸೇರಿಸಿ.

## ಅಂಕಿ-ಅಂಶ ಮತ್ತು ಮಾಹಿತಿಯ ಬಗ್ಗೆ / About the facts
- ಜಿಲ್ಲೆಗಳು, ರಾಜ್ಯಗಳು ಇತ್ತೀಚೆಗೆ ಬದಲಾಗಿವೆ (ವಿಜಯನಗರ 2021; ರಾಮನಗರ → ಬೆಂಗಳೂರು ದಕ್ಷಿಣ 2025; ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ → ಬೆಂಗಳೂರು ಉತ್ತರ 2025). ಪಠ್ಯಪುಸ್ತಕದಲ್ಲಿ ಹಳೆಯ ಹೆಸರು ಇರಬಹುದು; app ನಲ್ಲಿ "ಹಿಂದೆ: ..." ಎಂದು ತೋರಿಸಲಾಗುತ್ತದೆ.
- ರಾಜವಂಶಗಳ ವರ್ಷಗಳು ಸುಮಾರು; ಇತಿಹಾಸಕಾರರ ನಡುವೆ ವ್ಯತ್ಯಾಸ ಇರುತ್ತದೆ. ಜಲಪಾತಗಳ ಎತ್ತರ ಸುಮಾರು.
- ಮಳೆಯ ಪ್ರಯೋಗ ಮತ್ತು ಸಮಯ ವಲಯದ ಲೆಕ್ಕ (15° = 1 ಗಂಟೆ) ಕಲಿಕೆಗಾಗಿ ಸರಳ ಮಾದರಿಗಳು.
- ನಕ್ಷೆಗಳು ಅಧಿಕೃತ ನಕ್ಷೆಗಳಲ್ಲ. ಶೈಕ್ಷಣಿಕ ಬಳಕೆಗೆ ಮಾತ್ರ.
- 6ನೇ ತರಗತಿಯ ಪಾಠಗಳ ಟ್ಯಾಗ್ (ಯಾವ ಪಾಠಕ್ಕೆ ಯಾವ ವಿಷಯ) ಇನ್ನೂ ಸೇರಿಸಿಲ್ಲ; ಪಠ್ಯಪುಸ್ತಕದ ವಿಷಯಸೂಚಿ ಸಿಕ್ಕ ನಂತರ ಸೇರಿಸಬಹುದು.

## Credits and licences
- Map data: © OpenStreetMap contributors (ODbL) via the `vardhan-maps` package (India states and Karnataka districts); Natural Earth via `world-atlas` and `world-countries` (continents). All map shapes were simplified and converted to SVG paths.
- Font: Noto Sans Kannada (SIL Open Font License 1.1), bundled in `fonts/` with its licence file.
- Code: written for this project. Add your own licence file if you want others to reuse it.

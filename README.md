# tutaluy-site

קוד האתר החי של tutaluy.com — אתר תדמית של תותלוי בע"מ (TUTALUY LTD).

- `index.html` + `support.js` — האתר הראשי (שש לשוניות)
- `assets/` — תמונות וסקריפטים
- `calc/` — מחשבון בופר סידן לשקי קוקוס (tutaluy.com/calc)
- `robots.txt` — גרסה מתוקנת שמתירה אינדוקס

פריסה: השרת (nitur-caddy) מושך מהריפו הזה אוטומטית (cron כל 5 דקות).
ייבוא ראשוני: ‎.github/workflows/import-site.yml מושך את הקבצים מהאתר החי.

## הוספת מאמר לעמוד "מידע מקצועי" (`guides/`)

1. להעתיק מאמר קיים, למשל `guides/coco-or-perlite.html`, ולעדכן כותרת, תיאור, `canonical`, `hreflang`, JSON-LD, תאריך ומקורות. כך גם ב-`en/guides/`.
2. להוסיף כרטיס בנושא המתאים ב-`guides/index.html` וב-`en/guides/index.html`, ואת המאמר ל-`hasPart` ב-JSON-LD.
3. להוסיף את הכתובת ל-`sitemap.xml` ול-`llms.txt`, כדי שמנועי חיפוש ימצאו אותה.

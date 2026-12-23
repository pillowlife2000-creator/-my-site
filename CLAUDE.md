# Dream Production — אתר נדל״ן (שליו רביבו)

אתר סטטי בעברית (RTL), ללא build. מפורסם ב-GitHub Pages:
https://dream-productions.co.il/ (דומיין מחובר דרך Cloudflare; לא למחוק את הקובץ `CNAME`)
העבודה: ענף חדש ← PR ← squash merge ל-main (האתר מתעדכן תוך דקה-שתיים). אין להשתמש בכלי GitHub MCP; משתמשים ב-`gh api`.

## מבנה
- `index.html`: הדף כולו. `privacy.html`: מדיניות פרטיות. `nadlan.html`: הפניה.
- `media.js`: כל הקישורים לתמונות וסרטונים (`window.SITE_MEDIA`). שם מחליפים חומרים.
- `promo.js`: אנימציית קנבס ישנה (כרגע לא בשימוש; קטע ״שלושים שניות״ מנגן סרטון מ-`promoVideo`).
- `media/reels/`: סרטונים מכווצים (720x1280) ותמונות פתיחה. סרטונים מוארחים גם ב-Kolbo (`media.kolbo.ai`).
- `images/`: `logo.png` (כהה + M טורקיז), `logo-light.png` (לרקע כהה), `favicon.png`, `me.png`.
- היירו: סרטון גלילה (`scrollVideo`) שמתקדם לפי הגלילה.

## מותג
Dream Production (בעבר CUT productions). טורקיז `#17a398`. אינסטגרם אישי: shalev_ai.revivo.

## העלאת סרטונים
שליו מעלה ל-Google Drive (שיתוף ״כל מי שיש לו קישור״). הורדה:
`curl -L "https://drive.usercontent.google.com/download?id=FILEID&export=download&confirm=t"`.
מכווצים עם ffmpeg (720x1280, crf 26, faststart) ושמים ב-`media/reels/`.

## פתוח
- כתובת האינסטגרם של עמוד Dream Production (לפוטר).
- תמונה שלו על רקע לבן במקום `images/me.png`.
- לוגו ברזולוציה גבוהה / SVG.
- שדות חסרים ב-`privacy.html` ([תאריך], [כתובת מייל]) ומזהי מעקב ב-`tracking.js`.
- סרטוני לפני/אחרי חדשים שיועלו.

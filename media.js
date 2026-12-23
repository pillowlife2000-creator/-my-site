/* ─────────────────────────────────────────────────────────────
   כל התמונות והסרטונים של האתר מוגדרים כאן.
   איך מוסיפים קובץ:
   1. ב-GitHub נכנסים לתיקייה media ← Add file ← Upload files ← מעלים ← Commit.
   2. מוסיפים כאן שורה עם שם הקובץ, למשל: { type: 'image', src: 'media/project1.jpg', title: '...', sub: '...' }
   3. סרטון: { type: 'video', src: 'media/reel1.mp4', title: '...', sub: '...' }
   4. סרטון מיוטיוב או קישור חיצוני: { type: 'youtube', id: 'מזהה הסרטון', title: '...' }
   הסדר כאן הוא הסדר באתר. כדי להסיר פריט, מוחקים את השורה שלו.
   ───────────────────────────────────────────────────────────── */
var K = 'https://media.kolbo.ai/kolboai-media/generated-images/6a90b7820d92b30dd2560541/6ae168392f760bb97affd0b4/';

window.SITE_MEDIA = {
  // אנימציית הגלילה בראש העמוד: מהרחוב, לאורך הבניין, ועד הסלון.
  // הסרטון הועלה ל-4K עם שיפור איכות (Bytedance), ואז כווץ: מחשב 1440p, טלפון חיתוך אנכי 1080x1920 מהמרכז. פריים מפתח כל 4 פריימים לגלילה חלקה.
  scrollVideo: '',
  scrollPoster: 'media/hero/poster.jpg',

  // סרטון ההסבר.
  explainer: 'media/reels/dream-intro.mp4',
  explainerPoster: 'media/reels/dream-intro.jpg',

  // סרטון התדמית האנכי באתר (אנימציה בקוד, promo.js). כל שורה כאן היא חומר שמשתתף בו.
  // כדי להחליף חומר, מחליפים את הקישור. promo: null מסתיר את הקטע.
  // תמונות אמיתיות (צילומי סטוק מ-Pexels ו-Unsplash, שמורים ב-Kolbo). לפני/אחרי נשאר הדמיה.
  promo: {
    music: 'https://media.kolbo.ai/kolboai-media/generated-music/6a90b7820d92b30dd2560541/6ae168392f760bb97affd0b4/CUT-productions-real-24b6f6bb-91b3-45e2-bedd-02d11f749f11-chirp-hawk%20-%20Track%201.mp3',
    main: 'https://media.kolbo.ai/kolboai-media/uploaded-videos/6a90b7820d92b30dd2560541/6ae168392f760bb97affd0b4/1793228522051-shviro_v.mp4',
    y38: 'https://media.kolbo.ai/kolboai-media/uploaded-videos/6a90b7820d92b30dd2560541/6ae168392f760bb97affd0b4/1793228522051-shviro_v.mp4',
    street: K + 'Image-1-shows-the-residen-6ae16b22a7f161b80422821a-nano-banana-2-image.jpeg',
    lobby: K + 'Photorealistic-interior-v-6ae1684da7f161b804227c3e-nano-banana-pro.jpeg',
    living: K + 'Photorealistic-interior-v-6ae1684ef3b2fe48fff74f5b-nano-banana-pro.jpeg',
    before: K + 'Photorealistic-architectu-6ae1684e2f760bb97affd0c9-nano-banana-pro.jpeg',
    after: K + 'Image-1-is-the-existing-s-6ae168a3a7f161b804227ca2-nano-banana-2-image.jpeg',
    tower: K + 'Photorealistic-architectu-6ae1684d2f760bb97affd0c7-nano-banana-pro.jpeg',
    villa: K + 'Photorealistic-exterior-v-6ae1684ef3b2fe48fff74f5c-nano-banana-pro.jpeg',
    penthouse: K + 'Photorealistic-exterior-v-6ae1684dd5b5ff1bb9c9e925-nano-banana-pro.jpeg',
    aerial: K + 'Photorealistic-aerial-dro-6ae1684dd5b5ff1bb9c9e924-nano-banana-pro.jpeg',
    kitchen: K + 'Photorealistic-interior-v-6ae1684da7f161b804227c3f-nano-banana-pro.jpeg',
    logo: 'images/logo-light.png'
  },

  // הסרטון הראשי של העבודות: מתנגן לבד כל הזמן.
  // כל סרטון בתיקייה media/works ששמו מכיל את המילים האלה יהיה הסרטון הראשי.
  featured: '',
  // שאר הסרטונים בתיקייה מופיעים מתחת לראשי, ונפתחים בלחיצה. אפשר להוסיף גם כאן ידנית:
  moreVideos: [
    { src: 'media/reels/vida.mp4', poster: 'media/reels/vida.jpg', title: 'VIDA', logo: 'images/clients/vida.webp', row: 0 },
    { src: 'media/reels/eshkol-sirkin.mp4', poster: 'media/reels/eshkol-sirkin.jpg', title: 'אשכול מגורים', logo: 'images/clients/eshkol.webp', row: 0 },
    { src: 'media/reels/base44.mp4', poster: 'media/reels/base44.jpg', title: 'Base44', row: 0 },
    { src: 'media/reels/sharon.mp4', poster: 'media/reels/sharon.jpg', title: 'במרחבי השרון', logo: 'images/clients/top-sharon.webp', row: 0 },
    { src: 'media/reels/asha-group.mp4', poster: 'media/reels/asha-group.jpg', title: 'קבוצת מוש', logo: 'images/clients/asha.webp', sub: 'קבוצת מוש', row: 0 },
    { src: 'media/reels/brodetsky.mp4', poster: 'media/reels/brodetsky.jpg', title: 'ברודצקי · By Goshen', logo: 'images/clients/brodetsky.webp', row: 1 },
    { src: 'media/reels/dream-bts.mp4', poster: 'media/reels/dream-bts.jpg', title: 'DREAM', logo: 'images/logo.png', row: 1 },
    { src: 'media/reels/asha-hotel.mp4', poster: 'media/reels/asha-hotel.jpg', title: 'ASHA', logo: 'images/clients/asha.webp', row: 1 },
    { src: 'media/reels/dream-nadlan.mp4', poster: 'media/reels/dream-nadlan.jpg', title: 'DREAM', logo: 'images/logo.png', row: 1 },
    { src: 'media/reels/dream-tadmyenu.mp4', poster: 'media/reels/dream-tadmyenu.jpg', title: 'DREAM', logo: 'images/logo.png', row: 1 },
  ],

  // עוד סרטונים: הקטע התחתון, לא נדל״ן.
  extraVideos: [
    { src: 'media/reels/base44.mp4', poster: 'media/reels/base44.jpg', title: 'Base44' },
    { src: 'media/reels/dream-bts.mp4', poster: 'media/reels/dream-bts.jpg', title: 'DREAM', logo: 'images/logo.png' },
    { src: 'media/reels/zeyra-ring.mp4', poster: 'media/reels/zeyra-ring.jpg', title: 'ZÈYRA' },
    { src: 'media/reels/zeyra-necklace.mp4', poster: 'media/reels/zeyra-necklace.jpg', title: 'ZÈYRA' },
    { src: 'media/reels/vanilla.mp4', poster: 'media/reels/vanilla.jpg', title: 'PLANIFOLLIA' },
    { src: 'media/reels/teva-castel.mp4', poster: 'media/reels/teva-castel.jpg', title: 'טבע קסטל', logo: 'images/clients/teva-castel.webp' },
    { src: 'media/reels/smood-kikim.mp4', poster: 'media/reels/smood-kikim.jpg', title: 'Smood', logo: 'images/clients/smood.webp' },
    { src: 'media/reels/smood-kids.mp4', poster: 'media/reels/smood-kids.jpg', title: 'Smood', logo: 'images/clients/smood.webp' },
    { src: 'media/reels/japan.mp4', poster: 'media/reels/japan.jpg', title: 'DREAM · יפן', logo: 'images/logo.png' },
  ],

  // לפני ואחרי. אפשר להוסיף עוד זוגות.
  beforeAfter: [
    { before: K + 'Photorealistic-architectu-6ae1684e2f760bb97affd0c9-nano-banana-pro.jpeg',
      after:  K + 'Image-1-is-the-existing-s-6ae168a3a7f161b804227ca2-nano-banana-2-image.jpeg',
      title: 'פינוי בינוי, גבעתיים (קונספט)' },
    // { before: 'media/before1.jpg', after: 'media/after1.jpg', title: 'שם הפרויקט' },
  ],

  // גלריית העבודות.
  gallery: [
    // { type: 'image', src: 'media/project1.jpg', title: 'שם הפרויקט', sub: 'תיאור קצר', size: 'lg' },
  ],


  // רילס וסרטונים (למשל מהאינסטגרם). ריק = הקטע מוסתר.
  reels: [
  ]
};

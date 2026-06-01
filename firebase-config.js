// ============================================================
//  Firebase 設定ファイル  ―  kanashin-calendar (K&S CALENDAR)
// ============================================================
//  ※ このキーは公開してOK。Firebaseのウェブ用キーは「秘密鍵」ではなく、
//    クライアント側に埋め込む前提のものです。守りは Realtime Database の
//    「ルール」側で行っています（kanashin-calendar 配下のみ read/write 許可）。
// ============================================================

window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyD1ndcEEAQZlpQ_grfxjZnxlBQKrE4TYAA",
  authDomain: "kanashin-calendar.firebaseapp.com",
  databaseURL: "https://kanashin-calendar-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "kanashin-calendar",
  storageBucket: "kanashin-calendar.firebasestorage.app",
  messagingSenderId: "445249089038",
  appId: "1:445249089038:web:3573f3110ca1522822965f"
};

// Realtime Database のデータ保存ルート（引っ越し用と混ざらないよう専用ルート）
window.FIREBASE_ROOT = "kanashin-calendar";

// 鍵が入っていれば true（PLACEHOLDER のままなら false）
window.FIREBASE_READY = !!(
  window.FIREBASE_CONFIG.apiKey &&
  !window.FIREBASE_CONFIG.apiKey.includes("PLACEHOLDER")
);

# K&S CALENDAR（kanashin-calendar）

かなん＆しんたの共用スケジュール管理アプリ。
**カレンダー＋天気＋気圧（頭痛アラート）** を、**Firebase Realtime Database** + **GitHub Pages** でリアルタイム同期。

公開URL（予定）: https://soiny1028-ai.github.io/kanashin-calendar/

---

## 📂 ファイル構成

```
kanashin-calendar/
├── index.html          ← アプリ本体（カレンダー/天気/気圧/デザイン全部入り）
├── firebase-config.js  ← Firebaseの鍵（設定済み）
└── README.md           ← この指示書
```

---

## 🚀 Claude Code（PowerShell）でやること

### 1) ファイルを作業フォルダに置く

`index.html` `firebase-config.js` `README.md` を
`C:\Users\allri\Downloads\kanashin-calendar` に入れる。

### 2) GitHub に初回 push

```powershell
cd C:\Users\allri\Downloads\kanashin-calendar
git init
git add .
git commit -m "first commit: K&S CALENDAR 初期版"
git branch -M main
git remote add origin https://github.com/soiny1028-ai/kanashin-calendar.git
git push -u origin main
```

> Claude Code に丸ごと頼む場合はこう言えばOK：
> 「このフォルダを soiny1028-ai/kanashin-calendar に初回pushして」

### 3) GitHub Pages を公開

GitHub のリポジトリ画面で：
1. **Settings** → 左メニュー **Pages**
2. **Source** → 「Deploy from a branch」
3. **Branch** → `main` / `/(root)` を選んで **Save**
4. 1〜2分待つと `https://soiny1028-ai.github.io/kanashin-calendar/` が公開される

---

## 🧩 機能メモ

- **カレンダー**：日付タップ → 予定の追加／編集／削除。二人で色分け（かなん=ピンク / しんた=シアン / 共通=ホワイト）
- **天気**：台東区固定。Open-Meteo API（**APIキー不要**）。30分ごとに自動更新
- **気圧＆頭痛アラート**：Open-Meteo の `surface_pressure` から、今後24hの「6時間あたり最大下降幅」を算出して4段階表示
  - LV0 安定（<3hPa）/ LV1 注意（3〜6）/ LV2 警戒（6〜10）/ LV3 危険（≧10）
  - ⚠️ **医療判定ではなく目安**。しきい値は `index.html` の `analyzePressure()` で調整可
- **季節のドット絵**：月から季節判定して落下/明滅パーティクル表示（春桜/夏蛍火/秋紅葉/冬雪）

---

## 🎨 季節のドット絵を自作スプライトに差し替えるには

現状は色つきの小さな四角を降らせる「プレースホルダ」。
自分で描いたドット絵に替えるなら `index.html` の `buildParticles()` 内、
`px.style.background` を画像に変える形にするのが簡単：

```js
// 例：自作PNGを使う場合
px.style.background = `url(./pixel/${seasonOf(m)}.png) center/contain no-repeat`;
px.style.boxShadow = 'none';
px.style.width = '16px'; px.style.height = '16px';
```

→ `pixel/spring.png` などを置けば、降ってくる絵が自作ドット絵になる。

---

## 🗄️ Firebase のデータ構造

```
kanashin-calendar/
└── events/
    └── 2026-06-15/          ← 日付キー(YYYY-MM-DD)
        └── <自動ID>/
            ├── title : "デート"
            ├── owner : "K" | "S" | "BOTH"
            └── time  : "19:00"   (任意)
```

ルートは `firebase-config.js` の `window.FIREBASE_ROOT = "kanashin-calendar"`。
引っ越しサイトとは別ルートなのでデータは混ざらない。

---

## 🔧 メモ

- Firebaseの鍵が公開されても安全（ウェブ用キーは秘密ではなく、守りはDBルール側）
- 第三者がURLを知った場合のリスクが気になったら、Firebase匿名認証＋ルール強化で対応可能
- 参考にした構造：引っ越しロードマップ第四章カレンダー篇
  https://soiny1028-ai.github.io/hikkoshi-roadmap/

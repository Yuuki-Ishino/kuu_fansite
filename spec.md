# くう ファンサイト 仕様書

現在の実装をもとに記述した仕様書です。

## 1. 概要

- メンズ地下アイドル「Dream & Dream」のメンバー「くう」の自作ファンサイト
- ライブ予定、イベント、初参加者向け案内、メンバー紹介、会場案内を掲載する
- 言語は日本語（`<html lang="ja">`）
- データベースや独自APIはなく、コンテンツはすべてソースコードに直接記述する

## 2. 技術構成

| 項目 | 内容 |
|---|---|
| フレームワーク | Next.js `^16.1.6`（App Router） |
| UI | React 19.1.0、JavaScript（JSX） |
| スタイル | Tailwind CSS v4（PostCSS経由）、`src/styles/globals.css` |
| アイコン | react-icons（`fa6`） |
| サイトマップ | next-sitemap（`postbuild`で`sitemap.xml`と`robots.txt`を生成） |
| パスエイリアス | `@/*` → `src/*`、`$/*` → ルート直下 |

### コマンド

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバー（Turbopack） |
| `npm run build` | 本番ビルド（Turbopack）とサイトマップ生成 |
| `npm run start` | 本番サーバー |
| `npm run lint` | ESLint（`next/core-web-vitals`） |
| `npm run lint:fix` | `next lint --fix` |
| `npm run format` | Prettier |

## 3. ディレクトリ構成

```
src/
  app/
    layout.js              共通レイアウト・サイト全体のメタデータ
    page.js                トップページ
    firstTime/page.jsx     初めての方へ
    members/page.jsx       メンバー一覧
    members/[name]/page.jsx  メンバー詳細
    stage/page.jsx         会場一覧
    components/            共通コンポーネント
    top-components/        トップページ専用セクション
  styles/                  グローバルCSS・背景画像
public/                    favicon・画像
utils/Day.js               日付ユーティリティ
```

## 4. 共通仕様

### 4.1 レイアウト

全ページが `Header` → `<main>` → `Footer` の構成。

### 4.2 ヘッダー

- 画面上部に固定、高さ70px
- 背景は `header-bg1.jpg`（下方向にフェード）
- ロゴ（`header-logo1.png`）はトップへのリンク
- 幅 `lg` 以上は横並びナビ、未満はハンバーガーメニュー

| ラベル | 遷移先 |
|---|---|
| 初めての方へ | `/firstTime` |
| メンバー紹介 | `/members` |
| 会場一覧 | `/stage` |
| SNS | `/#contact` |

### 4.3 ハンバーガーメニュー

- 右からスライドインする（幅256px、700ms）
- 項目は「HOME」＋ヘッダーのナビ項目
- 「BACK」ボタン、背景オーバーレイ、項目の選択で閉じる

### 4.4 フッター

- サイト名「Dream & Dream Kuu」（リンク先は相対パス `./`）
- ナビはヘッダーと同じ遷移先。ただし `/#contact` のラベルは「お問い合わせ」
- 列数は 2 / 3（`sm`）/ 4（`md`）

### 4.5 見た目

- 黒の半透明背景に白文字が基本。`section` と `footer` の背景は `#000000dd`、`.no-bg` で透明にする
- 固定背景画像: `.bg-img`（`kuu-top1.jpg`）、`.bg-img2`（`kuu-top2.JPG`）
- 本文の最大幅はおおむね `max-w-2xl`

## 5. ページ仕様

### 5.1 トップ `/`

背景は `.bg-img2`。上から次の順に表示する。

1. **MainVisual**: 高さ800px。「Kuu」「#くう」とSNSアイコン
2. **FirstTime**: 「初めての方へ」。画像とMOREボタンから `/firstTime` へ遷移
3. **Schedule**: 「Latteスケジュール」。TimeTree公開カレンダー（2週間表示）を埋め込み
4. **Events**: イベント画像の一覧。画像クリックで告知ページを別タブで開く
5. **ContactSection**（`#contact`）: SNSリンクと各SNSの使い分けの説明

くうのSNS:

| SNS | URL | 用途 |
|---|---|---|
| Instagram | https://www.instagram.com/ku_dredre/ | 普段の生活や写真、DM |
| X | https://x.com/ku_dredre | スケジュール情報、つぶやき |
| TikTok | https://www.tiktok.com/@ku_dredre | 配信等 |

### 5.2 初めての方へ `/firstTime`

背景は `.bg-img`。上部に500pxの余白を置き、次の順にカードを表示する。

1. あいさつ（初参加特典の告知）
2. ライブってどんな感じ？（`kuu1.jpg`）
3. こんな雰囲気（`kuu2.JPG`）
4. 会ってみたいと思ったら（`kuu3.jpg`）
5. 会える日を探す（TimeTreeカレンダー。出演欄に「DD」がある日が対象）
6. チケットサイトへの行き方（`timetree1.jpg`）
7. チケットを取って待つ（`kuu4.jpg`）
8. 特典会の案内（`kuu6.JPG`）
9. 初参加者向けスタンプカード（`events/stamp.jpg`）
10. よくある質問（アコーディオン、6問: 1人参加、持ち物、コール、当日券、撮影会、その他の相談）
11. 次のライブ（TimeTreeリスト表示、`id="ticket"`）

### 5.3 メンバー一覧 `/members`

- 見出し「PROFILE」
- グリッドは2列、`md` 以上で3列
- カードはアー写（3:4）と英字名。クリックで `/members/{subname}` へ遷移
- 表示順: Kuu、Ayase、Hinase、Sino、Reijyu、Momo、Juri

### 5.4 メンバー詳細 `/members/[name]`

- `name` はページ内の `members` オブジェクトのキー（大文字小文字を区別）
- 該当がなければ「Member not found」を表示
- 表示内容: アー写、名前、英字名、Instagram / X / TikTokリンク、プロフィール表

| データ項目 | 表示ラベル |
|---|---|
| `color` | 担当カラー |
| `old` | 年齢 |
| `birth` | 誕生日 |
| `height` | 身長 |
| `weight` | 体重 |
| `brood` | 血液型 |
| `mbti` | MBTI |
| `favo` | 好きなもの・こと |
| `nfavo` | 苦手なもの・こと |
| `description` | 一言 |

その他の項目: `name`、`subname`、`image`、`instagram`、`X`、`tiktok`

| キー | 名前 | 担当カラー |
|---|---|---|
| Kuu | くう | blue |
| Ayase | あやせ | red |
| Hinase | ひなせ | white |
| Sino | しの | purple |
| Reijyu | れいじゅ | yellow |
| Momo | もも | 🍑(ピンク) |
| Juri | じゅり | green |

### 5.5 会場一覧 `/stage`

- 上部に次の予定（TimeTreeリスト表示）
- 会場はエリアごとのアコーディオンで表示する
- 会場データは `stage/venues.js` にまとめている（`area` と、`id`・`title`・`access`・`embedUrl`・`mapUrl` を持つ会場の配列）
- 各会場の内容: 最寄駅と徒歩分数、共有ボタン、Googleマップ埋め込み（遅延読み込み）、「地図アプリで見る」ボタン

| エリア | ID | 会場 | 最寄駅（徒歩） |
|---|---|---|---|
| 新宿 | `science` | SCIENCE | 新宿 7分 |
| 新宿 | `catshole` | Cat's hole | 東新宿 5分 |
| 新宿 | `sheadpower` | SHINJUKU HEAD POWER | 東新宿 6分 |
| 新宿 | `atelier` | Atelier | 若松河田 2分 |
| 新宿 | `lotus` | 四谷ロータス | 四谷三丁目 3分 |
| 新宿 | `ace` | SHINJUKU ACE | 新宿 10分 |
| 池袋 | `revoice` | Re:voice | 池袋 7分 |
| 池袋 | `mono` | mono | 池袋 5分 |
| 渋谷 | `ring` | RING | 渋谷 10分 |
| 渋谷 | `camelot` | CAMELOT | 渋谷 9分 |
| 渋谷 | `one5` | SHIBUYA ONE5 | 渋谷 5分 |
| 渋谷 | `milkyway` | Milkyway | 渋谷 9分 |
| 秋葉原 | `zest` | ZEST | 秋葉原 7分 |
| 文京 | `bheadpower` | BUNKYO HEAD POWER | 本郷三丁目 5分 |
| 撮影会 | `crvite` | CR-VITEビル | 渋谷 4分 |
| 撮影会 | `udagawa` | 宇田川ビルディング | 渋谷 9分 |

**ディープリンク**: `/stage?open={ID}` でアクセスすると、該当会場を開き、画面中央へスムーズスクロールする。

## 6. コンポーネント仕様

| コンポーネント | 種別 | props | 内容 |
|---|---|---|---|
| `Header` | Server | なし | 4.2参照 |
| `Hamburger` | Client | `navItems` | 4.3参照 |
| `Footer` | Server | なし | 4.4参照 |
| `Button` | Server | `href`, `children` | 白枠の丸型リンクボタン（同じタブで遷移） |
| `Accordion` | Client | `id`, `title`, `children`, `isOpen` | 開閉パネル。`isOpen`が真なら開いて100ms後にスクロール |
| `ShareButton` | Client | `id` | `/stage?open={id}` を Web Share API で共有。非対応ならクリップボードへコピーして通知 |
| `TeamCard` | Server | `name`, `subname`, `image` ほか | メンバーカード。`color`などは受け取るが表示しない |
| `EventImage` | — | `src`, `alt`, `href` | 未使用（8章参照） |

## 7. SEO・外部連携

### メタデータ

| ページ | title |
|---|---|
| 共通（`layout.js`） | Kuu \| Dream & Dream |
| `/` | くう \| Dream & Dream |
| `/members` | Dream & Dream \| メンバー紹介 |
| その他 | 共通の値を使用 |

- `metadataBase`: `https://kuu-dd.vercel.app`
- OGP画像: `/images/top_meta.jpg`（メンバー一覧は `dredre_members.PNG`）
- サイトマップの `siteUrl`: `https://bbooth.vercel.app/`（changefreq `daily`、priority 0.7）

### 外部サービス

- TimeTree公開カレンダー（`latte`）の埋め込み
- Googleマップの埋め込みと短縮リンク
- Instagram、X、TikTokへのリンク
- `next.config.mjs` で Supabase Storage の画像ドメインを許可（現在のコードでは未使用）

## 8. 既知の課題

コードを読んで確認できた点です。ブラウザでの動作確認やビルドは行っていません。

### 動作に影響する可能性があるもの

1. サイトマップの `siteUrl`（`bbooth.vercel.app`）と `metadataBase`（`kuu-dd.vercel.app`）が一致していない
2. フッターのサイト名リンクが相対パス `./` のため、`/members/Kuu` などではトップに遷移しない
3. `/members/toString` のようなURLは未存在の判定をすり抜け、エラーになる可能性がある
4. 存在しないメンバーでも404ステータスを返さない（`notFound()` 未使用）
5. `package.json` の `lint:fix` が使う `next lint` は Next.js 16 で廃止されている
6. `eslint-config-next`（15.5.0）と `next`（16系）のバージョンがずれている

### 未使用のコード・資産

- `components/EventImage.jsx`: `export` がなく、どこからも使われていない（`Events.jsx` 内に同名の関数がある）
- `utils/Day.js`: どこからも使われていない。`dayjs/plugin/timezone` を使用
- `ContactSection` に渡している `imageSrc` は受け取られず、指定先の `/images/top-image.jpg` も存在しない
- 依存パッケージのうち `@supabase/*`、`browser-image-compression`、`convertapi-js`、`dayjs-plugin-utc`、`heic2any`、`punycode`、`react-remove-scroll` は `src/` で使われていない

### 表記・保守性

- メンバーデータが一覧と詳細に分かれて重複している（くうの色は一覧が「青」、詳細が「blue」）
- 身長・誕生日・血液型の表記形式がメンバーごとに異なる
- `firstTime/page.jsx` のクラス名 `leading-relaxe` は誤字。FAQ「持ち物は？」の回答に「A.」がない
- `/stage` とメンバー詳細に固有のメタデータがない
- `README.md` は create-next-app の初期状態のまま

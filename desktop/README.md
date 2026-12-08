# Windows で開く（Electron）

自分用に SimpleMindMap を Windows アプリとして開くためのフォルダです。

## 必要なもの
- Node.js（18 以上）

## 使い方
1. `setup.bat` をダブルクリック（初回だけ。部品をインストール）
2. 普段使い: `start.bat` … ビルド済みの画面をアプリとして開く
3. 修正したいとき: `dev.bat` … 開発サーバーとアプリ画面を同時に開く。
   `web/src` 以下のファイルを保存すると画面が自動で更新される。

## 修正を普段使いに反映する
`web` フォルダで次を実行すると、`start.bat` で開く画面が最新になります。

```
set NODE_OPTIONS=--openssl-legacy-provider
npm run build
```

## メモ
- データはアプリ内（localStorage）に自動保存。.xmind / .smm ファイルへの保存・読み込みも可能。
- 元のページに入っている外部アクセス解析（51.la）は、アプリ側で通信を止めています。

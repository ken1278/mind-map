# Windows で開く（Electron）

自分用に SimpleMindMap を Windows アプリとして開くための仕組みです。

## 使い方（リポジトリ直下のファイルをダブルクリック）
- `マインドマップを開く.bat` … 普段使い。ビルド済みの画面をアプリとして開く
- `修正モードで開く.bat` … 開発サーバーとアプリ画面を同時に開く。
  `web/src` 以下のファイルを保存すると画面が自動で更新される

## 部品について
- `desktop/node_modules`（Electron 本体）、`desktop/node/node.exe`（Node.js 本体）、
  `web/node_modules` は Git に含めていません。別の PC で使うときは入れ直しが必要です。

## 修正を普段使いに反映する
修正モードで確認した変更を `マインドマップを開く.bat` に反映するには、`web` フォルダでビルドします。

```
set PATH=..\desktop\node;%PATH%
set NODE_OPTIONS=--openssl-legacy-provider
node node_modules\@vue\cli-service\bin\vue-cli-service.js build && node ..\copy.js
```

## メモ
- データはアプリ内（localStorage）に自動保存。.xmind / .smm ファイルへの保存・読み込みも可能。
- 元のページに入っている外部アクセス解析（51.la）は、アプリ側で通信を止めています。

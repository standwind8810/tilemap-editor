# tilemap-editor

2D ゲームのマップ（タイルマップ）をマウスで描き、JSON で保存・読み込みできる Web エディタです。TypeScript と React で作っています。

作ったマップは、別に作る予定の C++ の 2D ゲームで読み込んで遊べるようにします。

公開しているページ：https://standwind8810.github.io/tilemap-editor/

## 使っている技術

- TypeScript
- React
- Vite（開発サーバーとビルド）
- Vitest（テスト）
- ESLint（lint）
- Prettier（整形）
- GitHub Actions（CI と GitHub Pages への自動公開）

## 必要なもの

- Node.js 26

## 動かし方

```sh
git clone https://github.com/standwind8810/tilemap-editor.git
cd tilemap-editor
npm install
npm run dev
```

ブラウザで http://localhost:5173/tilemap-editor/ を開きます。

## コマンド

| コマンド               | 内容                                                                 |
| ---------------------- | -------------------------------------------------------------------- |
| `npm run dev`          | 開発サーバーを起動する。保存するとすぐ画面に反映される               |
| `npm run build`        | 型チェックをしてから、公開用のファイルを `dist/` に作る              |
| `npm run preview`      | `build` で作った `dist/` を、公開したときと同じ形でブラウザで見る    |
| `npm run lint`         | ESLint で、バグにつながりそうな書き方がないか調べる                  |
| `npm run typecheck`    | `tsc -b` で型が合っているか調べる（ファイルは作らない）              |
| `npm test`             | Vitest でテストを1回実行する（CI で使う）                            |
| `npm run test:watch`   | Vitest でテストを実行し、保存するたびに自動でもう一度実行する        |
| `npm run format`       | Prettier で全ファイルの見た目を整え、書き換える                      |
| `npm run format:check` | Prettier で見た目が整っているか調べるだけ。書き換えない（CI で使う） |

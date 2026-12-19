# スプラトゥーン3 ランダムブキセレクター

## 開発

Node.js は `.node-version`、Bun は `package.json` の `packageManager` を参照してください。

```sh
bun install --frozen-lockfile
bun run dev
```

`bun run generate` で静的サイトを `.output/public/` に生成します。
GitHub Actions は PR でビルドのみを実行し、`main` への push でのみ GitHub Pages 向けに公開します。

## ブキ一覧

`weapon.csv` は『スプラトゥーン3』の対戦用ブキ174種類（Ver. 12.0.1時点）。
バンカラコレクションや、条件を満たすと入手できる各種レプリカも抽選対象です。
リールガンは従来どおり「シューター」に分類しています。

- バージョン・追加内容: [任天堂の更新データ](https://support.nintendo.com/jp/switch/software_support/av5ja/index.html)
- ブキ名・新規アイコンの参照元: [stat.inkのSplatoon 3ブキ一覧](https://stat.ink/api-info/weapon3?_lang_=ja-JP)

新しいブキを追加するときは、`weapon.csv` の1行と `public/images/` の対応画像をセットで追加してください。

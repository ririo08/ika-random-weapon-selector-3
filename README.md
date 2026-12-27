# スプラトゥーン3 ランダムブキセレクター

## 使い方

通常画面ではブキの種類を選び、対象数を確認してランダム抽選できます。選択した種類と抽選結果はURLに保存され、共有・再読み込み・戻る/進む操作で復元できます。
配信用ページ（`/stream/`）は OBS などに取り込めるよう、透過背景と従来の表示レイアウトを維持しています。

## 開発

Node.js は `.node-version`、Bun は `package.json` の `packageManager` を参照してください。

```sh
bun install --frozen-lockfile
bun run dev
bun test
```

`bun run generate` で静的サイトを `.output/public/` に生成します。
GitHub Actions は PR でビルドのみを実行し、`main` への push でのみ GitHub Pages 向けに公開します。

## ブキ一覧

`weapon.csv` は『スプラトゥーン3』の対戦用ブキ174種類（Ver. 12.0.1時点）。
バンカラコレクションや、条件を満たすと入手できる各種レプリカも抽選対象です。
リールガンは従来どおり「シューター」に分類しています。

- バージョン・追加内容: [任天堂の更新データ](https://support.nintendo.com/jp/switch/software_support/av5ja/index.html)
- ブキ名: [stat.inkのSplatoon 3ブキ一覧](https://stat.ink/api-info/weapon3?_lang_=ja-JP)
- 追加ブキの画像: [Leanny/splat3 の weapon_flat](https://github.com/Leanny/splat3/tree/b669d55e0eef1f1a7f18cb7468c636ed7746c189/images/weapon_flat)（ゲーム内の256×256アイコンを透過・可逆WebPに変換）

新しいブキを追加するときは、`weapon.csv` の1行と `public/images/` の対応画像をセットで追加してください。

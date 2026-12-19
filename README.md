# Nuxt 3 Minimal Starter

Look at the [Nuxt 3 documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install the dependencies:

```bash
bun install
```

## Development Server

Start the development server on http://localhost:3000

```bash
bun run dev
```

## Production

Build the application for production:

```bash
bun run build
```

Locally preview production build:

```bash
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.


## ブキ一覧

`weapon.csv` は『スプラトゥーン3』の対戦用ブキ174種類（Ver. 12.0.1時点）。
バンカラコレクションや、条件を満たすと入手できる各種レプリカも抽選対象です。
リールガンは従来どおり「シューター」に分類しています。

- バージョン・追加内容: [任天堂の更新データ](https://support.nintendo.com/jp/switch/software_support/av5ja/index.html)
- ブキ名・新規アイコンの参照元: [stat.inkのSplatoon 3ブキ一覧](https://stat.ink/api-info/weapon3?_lang_=ja-JP)

新しいブキを追加するときは、`weapon.csv` の1行と `public/images/` の対応画像をセットで追加してください。

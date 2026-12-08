# Solid 2.0 実践教科書

[GitHub Pagesで読む](https://ks250206.github.io/solid2-textbook/) · [測定ログのデモ](https://ks250206.github.io/solid2-textbook/demo/#/) · [サンプルのソース](example/src/)

React経験者向けの日本語Starlight教科書。Solid 2.0のシグナル・非同期処理・ストアと、Solid Router 2の型付きパス・データ取得・フォームを、架空の測定ログアプリを題材に学びます。

```sh
npm ci
npm run dev          # 教科書
npm run demo:dev     # Solidアプリ
npm run check        # 型検査とテスト
npm run build        # 教科書とデモの静的成果物
npm run preview
```

Node 24。対応ライブラリの正確なバージョンは `package.json` とロックファイルを参照。公開デモはブラウザ内のみで動作し、架空の初期データとローカル保存を使います。サーバーや認証は含みません。

`main` へのpushでGitHub Actionsがビルド・検証し、Pagesへ公開します。ビルド後の成果物はコミットしません。

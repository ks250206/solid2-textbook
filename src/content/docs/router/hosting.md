---
title: 13 · Pages・SSR・SolidStartの境界
description: 公開先に合わせて履歴とレンダリング方法を決める。
---
## GitHub Pagesではhash履歴が素直
GitHub Pagesのような静的配信では、`/demo/runs/xrd-01` を直接開くと、配信サーバーはそのファイルを探します。SPA向けに全パスをindexへ書き換える機能がないため、ページがなければ404になります。

```text
配信する実ファイル  /solid2-textbook/demo/index.html
直接開くURL         /solid2-textbook/demo/#/runs/xrd-01
Viteのasset base    /solid2-textbook/demo/
Routerに渡すパス    /runs/:id
```
`#` 以降はHTTPサーバーに送られません。デモは `hashHistory()` で読み取ります。一方、教科書はStarlightがURLごとのHTMLを生成するので、hashを使わなくても個別の章へ移動できます。

## 何を使い分けるか
| 条件 | 選択 |
|---|---|
| GitHub Pagesで配れる小さなブラウザアプリ | Solid + Vite + hash履歴 |
| SPAフォールバックを設定でき、通常のURLが必要 | `browserHistory()` と配信側のrewrite |
| URLをブラウザに出さないテスト | `memoryHistory(initial)` |
| SSRやサーバー関数、サーバー側の認証が必要 | SolidStart等を検討。Pagesとは配信先を分ける |

静的配信にも外部APIを使うアプリは置けますが、秘密鍵をバンドルに含められません。`"use server"` はGitHub Pagesにサーバーを足す魔法ではありません。サーバーで動くコード、ブラウザで動くコード、ビルド時だけ動くコードを分けます。

ルートが増えた場合、手書きルートを `@solidjs/router/fs` のmanifestアダプターへ置き換える選択もあります。ファイル名からルート集合を作る責務と、配信側が直接URLに応答する責務は別です。

[履歴アダプター](https://docs.solidjs.com/reference/solid-router/history/) · [SolidStart](https://github.com/solidjs/solid-start) · [AstroのGitHub Pages公開](https://docs.astro.build/en/guides/deploy/github/)

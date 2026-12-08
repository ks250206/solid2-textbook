---
title: 15 · テストとデバッグ
description: 型・純粋関数・ブラウザの三層で失敗箇所を切り分ける。
---
## 三層のテスト
1. **型検査**：ルート改名やprops、フォーム結果の扱いをTypeScriptで確認。
2. **モデルのテスト**：検索語、未知の状態、空白だけの名前、壊れたJSON。UIの起動なしで確認。
3. **ブラウザテスト**：入力、実際のルート遷移、再取得、更新、永続化、詳細URLの直接アクセス。HTMLを生成できただけでは動作確認になりません。

```sh
npm run check
npm run build
npm run check:links
npx playwright install chromium --only-shell
npm run test:e2e
```

実習のE2Eは、本番と同じ `/solid2-textbook/demo/` から配信して操作します。PlaywrightはReactの実装にも同じ操作を書けるため、フレームワークを比較するときは内部のsignalではなくユーザーが見る結果をassertするのがおすすめです。

## 症状から調べる
| 症状 | 確認順 |
|---|---|
| 値は変わるが表示が変わらない | コンポーネント初期化で読んでいないか。propsを分割代入していないか |
| 保存済みだが一覧が古い | `revalidate` のキーと対象query名が一致するか |
| 詳細をクリックできるがリロードで404 | アプリの履歴方式と配信側のrewrite、asset base |
| 画面が表示前に落ちる | `Loading` の配置、非同期memoの読み取り位置、consoleの警告 |
| フィルタだけがおかしい | URLをコピーし、`parseSearch` の単体テストへ再現入力を追加 |

速度を比較するなら同一データ・同一操作・productionビルドで、入力応答、DOMの数、最初のJS転送量を別々に測ります。小さなデモの計測結果を大規模アプリ全体へ一般化しません。

[Playwrightのテスト設計](https://playwright.dev/docs/best-practices)

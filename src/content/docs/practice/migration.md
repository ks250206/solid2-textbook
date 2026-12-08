---
title: 16 · Reactからの移植とSolid 1からの更新
description: 二種類の移行を混同せず、代表的な旧APIを見分ける。
---
## Reactアプリの一画面から
1. URLと機能を固定し、現行のE2Eで振る舞いを記録。
2. 純粋関数・型・APIクライアントをReactから外へ。
3. 派生状態をmemoへ、外部との同期だけをEffectに。
4. 最後にルーティングとキャッシュを移植。ライブラリの横断移植を同時にやらない。

フォーム・ARIA・CSS・fetchの知識は引き継げます。React専用のhookやコンポーネントは直接持ち込めないことがあります。大規模な表やビジュアライゼーションでは、自分の用途に必要なライブラリの状況も先に確認します。

## Solid 1の例を検索で引いたとき
| 旧版でよく見る書き方 | 本書のSolid 2系 |
|---|---|
| `solid-js/web` からrender | `@solidjs/web` からrender |
| `solid-js/store` + パス形式setStore | `solid-js` からcreateStore、draft setter |
| `createEffect(() => ... )` | `createEffect(compute, effect)` |
| `createResource` やRouterの旧`createAsync` | 非同期 `createMemo` 等と `Loading` |
| `Suspense` / `ErrorBoundary` | `Loading` / `Errored` |
| 旧 `Router` / `HashRouter` のJSX宣言 | 本書では `createRouter` + `defineRoute` + 履歴アダプター |
| Routerの `action` | `formAction`。coreの `action` と区別 |
| Vite用 `vite-plugin-solid` | `@solidjs/vite-plugin` |

互換用エントリーや旧APIが存在しても、別バージョンの例を同じコードに貼ると微妙に異なる前提が混ざります。新規プロジェクトでは、まずインストール済みパッケージの型と公式ドキュメントの版を照合してください。

[Solid 2公式ドキュメント](https://docs.solidjs.com/) · [Solid 1ドキュメント](https://v1.solidjs.com/)

---
title: 09 · ルート定義とレイアウト
description: URLを画面ツリーに変換する仕組み。React RouterのOutletと比較する。
---
## URLの構造を先に決める
| URL | 画面・責務 |
|---|---|
| `/` | 検索条件に応じた一覧 |
| `/new` | 測定の登録 |
| `/runs/:id` | 該当IDの詳細 |
| `/*rest` | URL自体が存在しない場合 |

IDの形が合っているのにデータがない場合は、詳細画面側で「見つかりません」と出します。URLがマッチしない404と、IDの照会結果が空のケースを分けると、原因を見失いません。

```tsx
import { createRouter, defineRoute, defineRoutes, hashHistory } from "@solidjs/router";

const routes = defineRoutes([
  defineRoute({ path: "/", component: Home }),
  defineRoute({ path: "/new", component: NewRun }),
  defineRoute({
    path: "/runs/:id",
    component: props => <Detail id={props.params.id} />,
  }),
  defineRoute({ path: "/*rest", component: Missing }),
]);

const Router = createRouter({ routes, history: hashHistory() });
<Router>{props => <Layout>{props.children}</Layout>}</Router>
```

`defineRoute` で `props.params.id` をルートの型から導き、`defineRoutes` でパスのリテラル型を保持します。`Router.paths.runs("xrd-01")` は型付きのリンクを生成します。hash履歴ではリンク全体にhashが付きますが、ルート宣言にhashは書きません。

## ネスト：子の挿入位置
子ルートを持つルートのコンポーネントから `props.children` を出します。React Routerのレイアウトなら、同じ役割を `<Outlet />` が担います。

```tsx
const runsSection = defineRoute({
  path: "/runs",
  component: props => <section>
    <h1>測定管理</h1>
    {props.children}
  </section>,
  children: [
    defineRoute({ path: "/", component: RunIndex }),
    defineRoute({ path: "/:id", component: props => <Detail id={props.params.id} /> }),
  ],
});
```

全画面共通のナビはルーター直下のレイアウト、測定だけに共通のナビはネストしたレイアウトに置きます。画面遷移で破棄する状態と残す状態も、境界ごとに決まります。

[ルーターのファクトリ](https://docs.solidjs.com/reference/solid-router/router-factory/) · [React Routerのルーティング](https://reactrouter.com/start/data/routing)

---
title: 11 · preload・query・遅延読み込み
description: 先読みと表示が同じキャッシュキーを読むようにする。
---
## 先読み用と表示用で通信を二重にしない
```tsx
import { createMemo, Show } from "solid-js";
import { defineRoute, query } from "@solidjs/router";

const getRun = query(fetchRun, "run");

function Detail(props: { id: string }) {
  const row = createMemo(() => getRun(props.id));
  return <Show when={row()} fallback={<p>見つかりません。</p>}>
    {item => <h1>{item().title}</h1>}
  </Show>;
}

const detailRoute = defineRoute({
  path: "/runs/:id",
  preload: ({ params }) => { void getRun(params.id); },
  component: props => <Detail id={props.params.id} />,
});
```
`fetchRun` は、この例では `Promise<Run | undefined>` を返す関数です。`query` が名前と引数からキーを作り、先読みも画面も同じキーを読めます。`createMemo` は、URLパラメータの変更と非同期結果を画面へつなぎます。親に `Loading` と `Errored` を置きます。

React Routerのloaderで読み、`useLoaderData` で受け取る設計と比べると、ここでは**ルートが取得を先行開始し、コンポーネントも同じqueryを読む**ところが違います。`preload` の返り値をルートpropsの `data` に渡す設計も選べます。

## 先読みのコストと範囲
`intentPreload()` はホバー・フォーカスなどを手掛かりに開始できます。リンクが大量にある一覧で全詳細を先読みすると逆効果です。プリロードに保存処理・ログイン状態変更を入れないこと。大きい画面では `lazy` によるコード分割とデータ先読みを分けて考えます。

データ更新後は一覧の `getRuns.key` と対象詳細の `getRun.keyFor(id)` を必要な範囲だけ再検証します。キャッシュはDBではなく、認可境界でもありません。

[RouterのデータAPI](https://docs.solidjs.com/reference/solid-router/data/) · [React Routerのデータ取得](https://reactrouter.com/start/data/data-loading)

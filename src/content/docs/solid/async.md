---
title: 07 · 非同期リアクティビティ
description: Promiseを読む場所に境界を置き、取得・保留・失敗を分ける。
---
## ライフサイクルではなく、データの依存を書く
```tsx
import { createMemo, Errored, Loading } from "solid-js";

function Status(props: { id: string }) {
  const record = createMemo(async () => {
    const response = await fetch("/api/runs/" + encodeURIComponent(props.id));
    if (!response.ok) throw new Error("取得できません");
    return await response.json() as { title: string };
  });
  return <Errored fallback={(error, reset) =>
    <p role="alert">{String(error())} <button onClick={reset}>再試行</button></p>
  }>
    <Loading fallback={<p role="status">読み込み中…</p>}>
      <h2>{record().title}</h2>
    </Loading>
  </Errored>;
}
```
これはAPIがある場合の例です。返却JSONの型キャストは型検査のためだけで、実サービスではJSONを実行時に検証します。実習デモでは同じ構造をlocalStorageで動かします。

初回の未解決は `Loading`、失敗は `Errored`。更新中に古い表示を維持したいときは `createDeferred` や `latest`、更新中の目印には `isPending` を検討します。初回空欄と更新中の古い値を同じ「loading」として扱わない、という考え方です。

## Reactとの対比
Reactで毎回データをEffectに置く必要はありません。ルートloader、クエリライブラリ、キャッシュされたPromiseを `use` で読む設計などが選べます。Solid 2ではPromiseを返すmemoがリアクティブグラフに組み込まれ、`<Loading>` が読み取り側に置けます。キャッシュや先読みはRouterの章で追加します。

### 避けたいこと
1. リアクティブな入力はawait前に読む。
2. JSXを返す非同期memoではなく、データを返すmemoにする。
3. `try/catch` でリアクティブな読み取りを握り潰さず、取得失敗は境界に任せる。
4. 必要な二つのリクエストを、片方の表示が始まるまで待たせない。

[Solid公式の非同期モデル](https://docs.solidjs.com/concepts/async-reactivity/) · [Reactのuse](https://react.dev/reference/react/use)

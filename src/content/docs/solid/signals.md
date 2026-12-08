---
title: 03 · SignalとMemoで値をつなぐ
description: 派生状態を同期せず、依存グラフとして表現する。
---
## 代入するのは値か、読み取り関数か
```tsx
import { createMemo, createSignal } from "solid-js";
const [q, setQ] = createSignal("");
const [rows, setRows] = createSignal(["XRD", "EIS", "XPS"]);
const visible = createMemo(() =>
  rows().filter(row => row.toLowerCase().includes(q().toLowerCase()))
);
```
`visible()` の呼び出し元が読者になります。複数の表示が同じ計算を使うならmemoにし、軽く一度しか使わない式はJSXに置けば十分です。派生値を別signalに保存してEffectで追いかけると、二つの真実が生まれます。

Reactなら `rows.filter(...)` をrender中に計算し、重ければ `useMemo(..., [rows, q])` を足します。Solidでは計算中に実際に読んだsignalが依存です。`q` を条件次第で読まなければ、その分岐の間は依存しません。

## 失敗から学ぶ
```ts
const snapshot = visible();       // この時点の結果を固定
const readCurrent = () => visible(); // 呼ばれるたびに読む
setRows(old => [...old, "SEM"]);    // 新しい配列に差し替える
```
`rows().push("SEM")` はsignalへ更新を伝えません。ネストした項目単位で更新したい場合はstoreの出番です。更新直後に同じ呼び出しスタックでDOM変更を観測する前提も置かず、イベントの結果を描画後に確認します。

一度だけ値を参照する意図があるなら `untrack(() => read())`。依存が消えて困ったときに闇雲に付けるものではありません。実習の `filtered` は一覧データとURLの検索条件の双方に依存します。

[createSignal](https://docs.solidjs.com/reference/solid-js/reactivity/create-signal/) · [createMemo](https://docs.solidjs.com/reference/solid-js/reactivity/create-memo/)

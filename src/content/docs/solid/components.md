---
title: 04 · Props・フォーム・リスト
description: 分割代入の落とし穴と、子コンポーネントの再利用を理解する。
---
## Propsは読んだ場所が重要
```tsx
type Props = { title: string; done: boolean };

function Row(props: Props) {
  const badge = () => props.done ? "完了" : "未完了";
  return <li><strong>{props.title}</strong> <span>{badge()}</span></li>;
}
```
Reactなら `function Row({title, done}: Props)` は普通の書き方です。Solidでは通常、分割代入がセットアップ時のスナップショットになります。更新されるpropsは `props.title` のように読むか、`() => props.title` を渡します。初期値として固定する場合だけ、意図をコメントします。

## 表示の寿命を制御する
```tsx
import { For, Show } from "solid-js";

<Show when={selected()} fallback={<p>測定を選んでください。</p>}>
  {run => <h2>{run().title}</h2>}
</Show>

<For each={runs()} fallback={<li>該当なし</li>}>
  {(run, index) => <li>{index() + 1}. {run.title}</li>}
</For>
```
Reactの `rows.map(r => <Row key={r.id} />)` ではReactのkeyが対応を決めます。Solidの `For` は項目の同一性を基準に再利用します。毎回すべてのオブジェクトを複製すると同一性を失います。一方 `Repeat` は位置が基準になるため、固定枠の表示などに向きます。入力欄を含む並べ替え可能な行で、位置と行のIDを混同しないこと。

## 入力イベント
Solidでは入力ごとに `onInput`、選択確定などには `onChange` を使い分けます。Reactのテキスト入力の `onChange` を機械的に置き換えると、キー入力のたびに更新されないことがあります。イベントの `currentTarget` から値を同期的に読み、非同期処理には値だけ渡します。

[コンポーネントとJSX](https://docs.solidjs.com/concepts/components-and-jsx/) · [For](https://docs.solidjs.com/reference/solid-js/components-jsx/for/)

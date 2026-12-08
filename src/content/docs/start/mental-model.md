---
title: 02 · ReactとSolidの実行モデル
description: JSXの見た目ではなく、どこがいつ再実行されるかで理解する。
---
## クリック1回の流れ
React: イベント → state更新を予約 → コンポーネントを再評価 → 差分をコミット。Solid: イベント → signal更新 → signalを読んだ計算に通知 → 影響部分を更新。Reactでも全DOMを作り直すわけではなく、Solidでも計算やDOM更新がゼロになるわけではありません。

```tsx title="React"
function Status() {
  const [done, setDone] = useState(false);
  const label = done ? "完了" : "未完了";
  return <button onClick={() => setDone(v => !v)}>{label}</button>;
}
```
```tsx title="Solid 2"
function Status() {
  const [done, setDone] = createSignal(false);
  const label = () => done() ? "完了" : "未完了";
  return <button onClick={() => setDone(v => !v)}>{label()}</button>;
}
```

ここで `const label = done() ? ...` に変えると、初期化時の値で止まります。**値が変化することと、その変化を誰が追うかは別**です。Solidのコンポーネント関数は原則マウント時のセットアップで、JSX内の式は別のリアクティブな計算として扱われます。リマウントやHMRは別です。

## 依存グラフを紙に書く
```text
status ──▶ visibleRuns ──▶ 一覧
query  ──▶ visibleRuns ──▶ 件数
formTitle ────────────────▶ 入力欄
```

検索語の更新で入力フォームまで計算し直す設計にはしません。ただしソートやfilterが全件走る事実は消えません。大量データではライブラリの違いより、DOMの件数や再計算量が支配することがあります。

## Reactからの翻訳表
| Reactの発想 | Solidでまず検討する手段 |
|---|---|
| `useState` で局所状態 | `createSignal` |
| render中の導出 / `useMemo` | JSX内の式 / `createMemo` |
| `useEffect` と依存配列 | `createEffect(compute, apply)` |
| contextでデータと操作を配る | `createContext` + accessor/store |
| Suspenseで読めない状態を囲う | `Loading` と `Errored` |

練習：カウンター両方の関数先頭でカウントアップし、マウント回数とボタン表示を比較します。Reactの開発用Strict Modeによる追加実行を除いて観察してください。

[Solidのリアクティビティ](https://docs.solidjs.com/concepts/reactivity/) · [Reactのrenderとcommit](https://react.dev/learn/render-and-commit)

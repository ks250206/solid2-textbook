---
title: 05 · Effectとライフサイクル
description: 計算と外部への副作用を分け、購読を確実に解除する。
---
## Effectを使う境界
表示用データを加工するだけならmemo。WebSocket、ブラウザのタイトル、グラフライブラリと同期するならEffectです。Solid 2の `createEffect` は **何を読むか** と **変化後に何をするか** を分けます。

```tsx title="Solid 2"
import { createEffect } from "solid-js";

createEffect(
  () => props.runId,
  id => {
    const listener = () => console.log("resume", id);
    window.addEventListener("focus", listener);
    return () => window.removeEventListener("focus", listener);
  }
);
```

```tsx title="React"
useEffect(() => {
  const listener = () => console.log("resume", runId);
  window.addEventListener("focus", listener);
  return () => window.removeEventListener("focus", listener);
}, [runId]);
```

Solidの前半だけが依存を追跡します。後半で別signalを読んでも再実行の条件にはなりません。cleanupは次の更新前と所有者の破棄時に呼ばれます。SSRではEffectの副作用は動きません。

## どこで初期化するか
外部グラフを一度だけ作るなら、DOM参照を取得し、`onSettled` でライフサイクルを囲う設計を検討します。データ変更は既存のグラフに反映し、ルート離脱で破棄します。コンポーネントの外にグラフや購読を置くと、複数マウントやSSR時に別画面と状態を共有する危険があります。

練習：詳細ページを2回開き直し、画面にフォーカスを戻したときにイベントのログが増殖しないことを確かめます。

[createEffect](https://docs.solidjs.com/reference/solid-js/reactivity/create-effect/) · [ReactのEffect](https://react.dev/learn/synchronizing-with-effects)

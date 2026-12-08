---
title: 08 · Actionと楽観更新
description: 書き込みの結果が確定するまで、どの状態を見せるか設計する。
---
## 視覚上の状態と確定状態
「完了」ボタンが毎回ネットワーク応答を待つと操作が重く感じられます。ただしサーバーが拒否したら表示を戻さなくてはいけません。

```ts
import { action, createOptimistic, createSignal } from "solid-js";

function completion(initial: boolean, persist: (next: boolean) => Promise<void>) {
  const [committed, setCommitted] = createSignal(initial);
  const [shown, setShown] = createOptimistic(() => committed());
  const save = action(function* (next: boolean) {
    setShown(next);
    yield persist(next);
    setCommitted(next);
  });
  return { shown, save };
}
```

`setShown` は一時的な表示、`setCommitted` が確定値。`yield` が成功しなければ確定値まで進みません。呼び出し側で失敗を表示し、二重送信も防ぎます。複数の同時更新では古い応答で新しい値を上書きしないよう、サーバー側の版番号や拒否時の再取得も検討します。取り消せない操作は、先に成功したように見せない方が適切です。

Reactの `useOptimistic` と同じく、「暫定値を確定値として保存しない」が重要です。Solid 2では `action(function* ...)` のスコープ内で暫定更新します。Routerのフォーム用 `formAction` は別APIです。実習デモは動作を追いやすいように楽観更新せず、保存成功後に対象queryを更新します。

練習：`persist` を成功・失敗する実装に差し替え、ボタンを連打した場合に表示と確定値が一致する条件を考えてください。

[createOptimistic](https://docs.solidjs.com/reference/solid-js/reactivity/create-optimistic/) · [ReactのuseOptimistic](https://react.dev/reference/react/useOptimistic)

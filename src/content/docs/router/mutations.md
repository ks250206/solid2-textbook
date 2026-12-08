---
title: 12 · formAction・検証・再取得
description: 読み取りと書き込みを分け、失敗を入力欄の近くに返す。
---
## 送信の一連の流れ
1. `FormData` を受け取り、空欄・値の型・許容範囲を検証。
2. 永続化。失敗なら確定した表示を変えない。
3. 成功したら影響を受けるqueryを再取得。
4. 成否を読み上げ可能な状態メッセージに表示。

```tsx
import { formAction, revalidate, useSubmissions } from "@solidjs/router";

const save = formAction(async (data: FormData) => {
  const title = data.get("title");
  if (typeof title !== "string" || !title.trim()) {
    return { ok: false, message: "測定名を入力してください" };
  }
  await persistRun(title.trim()); // 保存先はアプリ側で実装
  revalidate(listRuns.key);
  return { ok: true, message: "保存しました" };
}, "save-run");

function RunForm() {
  const submissions = useSubmissions(save);
  return <form method="post" action={save}>
    <label>測定名 <input name="title" required /></label>
    <button>保存</button>
    <p role="status">{submissions.at(-1)?.result?.message}</p>
  </form>;
}
```

実習では `required` を通り抜ける空白だけの入力も検証し、ストレージ例外も利用者向けメッセージにしています。最新の送信結果だけを使い、成功時にのみ入力を消します。サーバー型アプリなら同じ検証をサーバーで行い、さらに認可と二重実行対策が必要です。

React Routerの `<Form method="post">` とルート `action` に相当する部分ですが、Solid Router 2では `formAction` をフォーム属性に渡します。旧名のRouter `action` と、`solid-js` の楽観更新用 `action` は区別してください。

[formAction・useSubmissions](https://docs.solidjs.com/reference/solid-router/data/) · [React RouterのActions](https://reactrouter.com/start/data/actions)

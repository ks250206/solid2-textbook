---
title: 06 · Store、Context、状態の置き場所
description: ネストした状態をdraftで更新し、所有者を決める。
---
## フォームの状態をひとまとめにする
```tsx title="Solid 2"
import { createStore } from "solid-js";

const [draft, setDraft] = createStore({
  title: "", settings: { technique: "XRD", repeat: 1 },
});

setDraft(d => { d.settings.repeat += 1; });
```
```tsx title="React"
setDraft(d => ({
  ...d,
  settings: { ...d.settings, repeat: d.settings.repeat + 1 },
}));
```

Solid 2はdraftを変更するsetterが基本。外から `draft.settings.repeat++` と書くのではありません。ReactでもImmerを使えば見た目は近づきますが、Solidのstoreは **読み取り側の購読もプロパティ単位**です。タイトルしか読まない表示を回数変更に反応させる必要はありません。

## スナップショットを読み込み直す
```ts
import { createStore, reconcile } from "solid-js";
const [runs, setRuns] = createStore([{ id: "xrd-01", done: false }]);
setRuns(reconcile([{ id: "xrd-01", done: true }]));
```
レコードIDが同じものを保ちつつ更新します。毎回別オブジェクトにすると、行のフォーカスを失ったりローカル状態がリセットされたりします。

## 状態の所有者を先に決める
- **フォーム内だけ**なら、フォームのsignal/store。
- **戻る・共有URLで再現**したい検索条件は、URL。
- **取得結果の再利用**は、Routerのquery。
- **アプリの範囲で共有**する設定やサービスは、Context。
- **永続化**は、リポジトリ層（この実習はlocalStorage、本番ならAPIなど）。

Contextで配るのは初回の値ではなく、必要ならaccessorやstoreと更新関数です。Reactのproviderの値を作るたびにオブジェクトの同一性を気にする作業と、Solidの「誰がどのキーを読むか」は別の問題です。

[Solid 2のStore](https://docs.solidjs.com/concepts/stores/)

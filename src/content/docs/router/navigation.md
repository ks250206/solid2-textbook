---
title: 10 · 型付きURL・検索条件・履歴
description: TypeScriptが保証する範囲と、外から来たURLの検証を切り分ける。
---
## パスは文字列連結より型付きで
```tsx
<a href={String(Router.paths.runs(run.id))}>{run.title}</a>
```
文字列で `"/runs/" + run.id` と書くと、ルート改名時に漏れやすく、空白や特殊文字の符号化を忘れます。型付きパスはリンク生成時の助けになりますが、ブラウザのアドレス欄は誰でも編集できます。IDの存在確認や認可は別に必要です。

## 検索は画面stateではなくURLへ
```tsx
import { useSearchParams } from "@solidjs/router";

const [search, setSearch] = useSearchParams();
const text = () => typeof search.q === "string" ? search.q : "";

<input type="search" value={text()} onInput={e =>
  setSearch({ q: e.currentTarget.value || null }, { replace: true })
} />
```
キー入力ごとに履歴を増やしたくないので `replace`。リンクで共有したい確定操作やページ送りはpushを検討します。`?status=surprise` や `?q=x&q=y` を「型上あり得ない」とせず、デモの `parseSearch` のように入口で正規化します。スキーマ付きルートを定義し、読み取り側で型付きパスを渡す方法もあります。ルート検索のスキーマは同期で検証します。

React Routerの `useSearchParams` では `URLSearchParams` を扱います。Solid側はリアクティブな検索値を読むので、`const {q} = search` とセットアップ時に取り出さないこと。移動は普通のリンクを優先し、保存成功後などイベントに続く移動に `useNavigate` を使います。リンクの現在・遷移中の見せ方には `useLinkState`、離脱確認には `useBeforeLeave` が使えます。

試す：`#/` で検索してURLをコピーし、別のタブで開いて同じ絞り込みが再現されるか確認します。

[ナビゲーションAPI](https://docs.solidjs.com/reference/solid-router/navigation/) · [Routes and typed paths](https://docs.solidjs.com/reference/solid-router/routes-and-paths/)

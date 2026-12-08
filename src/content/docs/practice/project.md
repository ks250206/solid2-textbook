---
title: 14 · 測定ログアプリを一通り作る
description: 一覧・詳細・登録・状態変更を一つのサンプルでつなぐ。
---
[デモを開く](/solid2-textbook/demo/#/) · [ソースを読む](https://github.com/ks250206/solid2-textbook/tree/main/example/src)

## 画面からではなくデータの流れから組み立てる
```text
URL → parseSearch → filterRuns → 一覧
一覧のリンク → 型付きパス → preload → query → 詳細
入力 → FormData → parseNewRun → 保存 → 一覧queryの再取得
詳細の完了ボタン → action → 保存 → 一覧と当該詳細の再取得
```

1. **`model.ts`**：`Run` と `Technique` を定義します。`parseNewRun` と `parseSearch` の入出力は画面を知らないので、Reactへ移しても同じテストが使えます。
2. **`repository.ts`**：保存境界です。書き込みは `addRun` と `setDone` の2種類。読み込み時にJSONの構造を検証します。localStorageが空のときだけ架空の初期データを返します。
3. **`main.tsx`**：`ListPage` で検索、`NewPage` で入力、`DetailPage` で表示。共通レイアウトが非同期とエラーを受け持ちます。
4. **`theme.css`**：空一覧、フォーカス、画面幅、ライト・ダークを調整します。リンクは移動、ボタンは操作の原則で選びます。

## 手を動かす順番
- **一覧だけ作る**：初期データ3件を表示。`EIS` で1件になり、完了フィルタと組み合わせると空になることを確認。
- **詳細を接続**：`xrd-01` のリンクから詳細を開く。URL末尾を存在しないIDにして、データなし画面になることを確認。
- **登録を追加**：保存して一覧に戻り、リロード後も残ることを確認。空白だけの入力では追加されないことを確認。
- **完了を反映**：未完了を完了に変更し、詳細と一覧の双方が更新されることを確認。詳細URLを貼り直して状態が一致することを確認。

## Reactで書くなら
React版でもデータ型・検証・保存層・URL構造は変わりません。違うのは接続です。React Routerならloaderが一覧と詳細を取得し、route actionが保存し、再検証でUIを更新します。Solidでは `preload + query + createMemo` と `formAction + revalidate` が対応します。**フレームワークに依存しないモデルを先に切り出す**と、この違いだけに集中できます。

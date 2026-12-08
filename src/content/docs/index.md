---
title: Solid 2.0 実践教科書
description: React経験者のための日本語Solid 2.0とSolid Router 2入門。
template: splash
hero:
  tagline: Reactと同じ画面を、別の発想で。シグナルから型付きルーティング、測定ログアプリの公開まで。
  actions:
    - text: 第1章から読む
      link: /solid2-textbook/start/setup/
      icon: right-arrow
    - text: 実習デモを触る
      link: /solid2-textbook/demo/#/
      variant: minimal
---
## 何が変わるのか
Reactでは、stateが更新されるとコンポーネントを再評価してUIの次の姿を計算します。Solidでは、どの値をどの計算が読んだかを追い、読者だけに変化を届けます。JSXは似ていますが、`const` に何を代入するか、Effectに何を書くかが変わります。

| 学ぶこと | 作って確かめること |
| --- | --- |
| **I · Solid 2.0** | 検索件数、フォーム、非同期表示、楽観更新の設計 |
| **II · Solid Router 2** | ネスト、型付きURL、preload、query、フォーム送信 |
| **III · 実践** | 測定ログアプリを組み立て、失敗時と直接アクセスをテスト |

まずは[デモで登録 → 一覧 → 詳細 → 完了](/solid2-textbook/demo/#/)を試してください。ネットワークや試料ファイルは不要です。架空のデータをブラウザ内にだけ保存します。

対象は **Solid 2.0.5 / Solid Router 2.0.1**。旧版のコードは、比較のために版を明記して掲載します。

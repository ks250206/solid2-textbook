---
title: 01 · 環境構築と最初の画面
description: Solid 2用のパッケージを確認し、Viteで最初の画面を起動する。
---
## プロジェクトを動かす
Node 24を用意して[リポジトリ](https://github.com/ks250206/solid2-textbook)を取得します。Starlightは教科書の生成、Viteは実習アプリのコンパイルです。別の責務を持っています。

```sh
git clone https://github.com/ks250206/solid2-textbook.git
cd solid2-textbook
npm ci
npm run demo:dev
```

Viteが表示するURLを開いて「測定一覧」が出れば成功です。`npm run dev` では教科書が開きます。

## 自分で空のアプリを作る
依存は `solid-js`、DOM用の `@solidjs/web`、ルート用の `@solidjs/router`。ビルド側は `vite` と **`@solidjs/vite-plugin`**。Solid 1用の `vite-plugin-solid` と混ぜないようにします。

```sh
npm install solid-js@2.0.5 @solidjs/web@2.0.5 @solidjs/router@2.0.1
npm install -D vite@8.4.1 @solidjs/vite-plugin@3.0.1 typescript@5.9.3
```

```ts title="vite.config.ts"
import { defineConfig } from "vite";
import solid from "@solidjs/vite-plugin";
export default defineConfig({ plugins: [solid()] });
```

```html title="index.html"
<!doctype html>
<html lang="ja">
  <meta charset="utf-8" />
  <div id="app"></div>
  <script type="module" src="/src/main.tsx"></script>
</html>
```

```tsx title="src/main.tsx"
import { createSignal } from "solid-js";
import { render } from "@solidjs/web";

function Counter() {
  const [count, setCount] = createSignal(0);
  return <button onClick={() => setCount(n => n + 1)}>
    測定回数: {count()}
  </button>;
}

render(() => <Counter />, document.getElementById("app")!);
```

型検査では `"jsx": "preserve"`、`"jsxImportSource": "@solidjs/web"`、`"moduleResolution": "bundler"` を指定します。`npx vite` で起動し、ボタンを2回押して「2」になることを確認します。

Reactの `createRoot(el).render(<Counter />)` との大きな差は、Solidの `render` が関数を受け取り、その中でアプリのリアクティブな寿命を始める点です。

[公式: Solidのセットアップ](https://github.com/solidjs/solid/blob/main/README.md)

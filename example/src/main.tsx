import {
  action, createMemo, createSignal, createStore, Errored, For, Loading, Show,

} from 'solid-js';
import { render, type JSX } from '@solidjs/web';
import {
  createRouter, defineRoute, defineRoutes, formAction, hashHistory,
  intentPreload, pendingLinks, query, revalidate, useSearchParams, useSubmissions,
} from '@solidjs/router';
import { filterRuns, parseNewRun, parseSearch, techniques, type Run } from './model.ts';
import { addRun, listRuns, setDone } from './repository.ts';
import './theme.css';

const getRuns = query(listRuns, 'runs');
const getRun = query(async (id: string) => (await listRuns()).find(run => run.id === id), 'run');

function Shell(props: { children?: JSX.Element }) {
  return (
    <div class="layout">
      <header>
        <div>
          <p class="kicker">SOLID 2.0 · 実習 01</p>
          <a class="brand" href={Router.paths()}>測定ログ</a>
        </div>
        <nav aria-label="メニュー">
          <a href={Router.paths()}>一覧</a>
          <a href={Router.paths.new()}>新規登録</a>
          <a href="/solid2-textbook/" data-native>教科書</a>
        </nav>
      </header>
      <main>
        <Errored fallback={(_, reset) => <section role="alert">
          <h1>測定ログを読み込めません</h1>
          <p>ブラウザの保存領域を確認してから、再試行してください。</p>
          <button onClick={reset}>再試行</button>
        </section>}>
          <Loading fallback={<p role="status">読み込み中…</p>}>{props.children}</Loading>
        </Errored>
      </main>
      <footer>架空の教材データです。変更はこのブラウザにのみ保存されます。</footer>
    </div>
  );
}

function ListPage() {
  const [search, setSearch] = useSearchParams();
  const parsed = createMemo(() => parseSearch(search.q, search.status));
  const runs = createMemo(() => getRuns());
  const filtered = createMemo(() => filterRuns(runs(), parsed()));
  return (<>
    <div class="title"><h1>測定一覧</h1><a class="button" href={Router.paths.new()}>測定を追加</a></div>
    <div class="filters">
      <label>検索 <input type="search" value={typeof search.q === 'string' ? search.q : ''}
        onInput={e => setSearch({ q: e.currentTarget.value || null }, { replace: true })} /></label>
      <label>状態 <select value={parsed().status}
        onChange={e => setSearch({ status: e.currentTarget.value === 'all' ? null : e.currentTarget.value })}>
        <option value="all">すべて</option><option value="open">未完了</option><option value="done">完了</option>
      </select></label>
    </div>
    <p class="small" aria-live="polite">{filtered().length}件</p>
    <ul class="cards"><For each={filtered()} fallback={<li class="empty">該当する測定はありません。</li>}>
      {run => <li><a href={detailHref(run.id)}>
        <span class="pill">{run.technique}</span> <strong>{run.title}</strong>
        <span class="badge">{run.done ? '完了' : '未完了'}</span>
      </a></li>}
    </For></ul>
  </>);
}

function DetailPage(props: { id: string }) {
  const run = createMemo(() => getRun(props.id));
  return <Show when={run()} fallback={<Missing />}>
    {item => <RunDetails run={item()} />}
  </Show>;
}

function RunDetails(props: { run: Run }) {
  const [error, setError] = createSignal('');
  const toggle = action(function* () {
    setError('');
    const run = props.run;
    try {
      setDone(run.id, !run.done);
      revalidate(getRuns.key);
      revalidate(getRun.keyFor(run.id));
    } catch {
      setError('状態を保存できませんでした。');
    }
  });
  return <section>
    <p class="kicker">{props.run.technique}</p>
    <h1>{props.run.title}</h1>
    <p>状態：<strong>{props.run.done ? '完了' : '未完了'}</strong></p>
    <button onClick={() => void toggle()}>{props.run.done ? '未完了に戻す' : '完了にする'}</button>
    <Show when={error()}>{message => <p role="alert">{message()}</p>}</Show>
    <p><a href={Router.paths()}>一覧へ戻る</a></p>
  </section>;
}

const saveRun = formAction(async (form: FormData) => {
  const parsed = parseNewRun(form.get('title'), form.get('technique'));
  if (!parsed.ok) return parsed;
  try {
    addRun(parsed.value);
    revalidate(getRuns.key);
    return { ok: true as const };
  } catch {
    return { ok: false as const, error: 'このブラウザに保存できませんでした。' };
  }
}, 'save-run');

function NewPage() {
  const [draft, setDraft] = createStore({ title: '', technique: 'XRD' });
  const submissions = useSubmissions(saveRun);
  const latest = () => submissions.at(-1)?.result;
  saveRun.onSettled(submission => {
    if (submission.result?.ok) setDraft(d => { d.title = ''; });
  });
  return <section>
    <h1>測定を登録</h1>
    <form method="post" action={saveRun}>
      <label>測定名 <input name="title" required maxlength={80} value={draft.title}
        onInput={e => setDraft(d => { d.title = e.currentTarget.value; })} /></label>
      <label>測定法 <select name="technique" value={draft.technique}
        onChange={e => setDraft(d => { d.technique = e.currentTarget.value; })}>
        <For each={techniques}>{technique => <option value={technique}>{technique}</option>}</For>
      </select></label>
      <button type="submit">保存する</button>
    </form>
    <Show when={latest()}>{result => <p role="status">
      {result().ok ? '測定を保存しました。' : (result() as { ok: false; error: string }).error}
    </p>}</Show>
    <p><a href={Router.paths()}>一覧へ戻る</a></p>
  </section>;
}

function Missing() {
  return <section><h1>測定が見つかりません</h1><a href={Router.paths()}>一覧へ戻る</a></section>;
}

const routes = defineRoutes([
  defineRoute({ path: '/', component: ListPage, preload: () => { void getRuns(); } }),
  defineRoute({ path: '/new', component: NewPage }),
  defineRoute({
    path: '/runs/:id',
    preload: ({ params }) => { void getRun(params.id); },
    component: props => <DetailPage id={props.params.id} />,
  }),
  defineRoute({ path: '/*rest', component: Missing }),
]);

const Router = createRouter({ routes, history: hashHistory(), preloadLinks: intentPreload(), links: pendingLinks });
function detailHref(id: string): string { return String(Router.paths.runs(id)); }

const root = document.getElementById('app');
if (!root) throw new Error('Mount point not found');
render(() => <Router>{props => <Shell>{props.children}</Shell>}</Router>, root);

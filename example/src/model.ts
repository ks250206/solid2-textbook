export const techniques = ['XRD', 'EIS', 'XPS'] as const;
export type Technique = typeof techniques[number];
export type Run = { id: string; title: string; technique: Technique; done: boolean };
export type NewRun = Pick<Run, 'title' | 'technique'>;
export type Search = { q: string; status: 'all' | 'open' | 'done' };

export function isTechnique(value: unknown): value is Technique {
  return techniques.some(item => item === value);
}

function first(value: unknown): unknown {
  return Array.isArray(value) ? value[0] : value;
}

export function parseSearch(q: unknown, status: unknown): Search {
  const query = first(q);
  const filter = first(status);
  return {
    q: typeof query === 'string' ? query.trim().slice(0, 100) : '',
    status: filter === 'open' || filter === 'done' ? filter : 'all',
  };
}

export function parseNewRun(title: unknown, technique: unknown):
  { ok: true; value: NewRun } | { ok: false; error: string } {
  if (typeof title !== 'string' || !title.trim() || title.trim().length > 80) {
    return { ok: false, error: '測定名は1〜80文字で入力してください。' };
  }
  if (!isTechnique(technique)) return { ok: false, error: '測定法を選んでください。' };
  return { ok: true, value: { title: title.trim(), technique } };
}

export function filterRuns(runs: readonly Run[], search: Search): Run[] {
  const q = search.q.toLowerCase();
  return runs.filter(run => (
    (search.status === 'all' || run.done === (search.status === 'done')) &&
    (run.title.toLowerCase().includes(q) || run.technique.toLowerCase().includes(q))
  ));
}

export function decodeRuns(raw: string): Run[] {
  const data: unknown = JSON.parse(raw);
  if (!Array.isArray(data)) throw new Error('保存データの形式が違います。');
  const seen = new Set<string>();
  return data.map(item => {
    if (!item || typeof item.id !== 'string' || seen.has(item.id) ||
        typeof item.title !== 'string' || !isTechnique(item.technique) ||
        typeof item.done !== 'boolean') throw new Error('保存データの形式が違います。');
    seen.add(item.id);
    return { id: item.id, title: item.title, technique: item.technique, done: item.done };
  });
}

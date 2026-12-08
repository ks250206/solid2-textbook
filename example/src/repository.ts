import { decodeRuns, type NewRun, type Run } from './model.ts';

const key = 'solid2-textbook:runs:v1';
const seed: Run[] = [
  { id: 'xrd-01', title: '参照試料の回折パターン', technique: 'XRD', done: true },
  { id: 'eis-02', title: 'セルの交流インピーダンス', technique: 'EIS', done: false },
  { id: 'xps-03', title: '比較試料の表面分析', technique: 'XPS', done: false },
];

export function readRuns(): Run[] {
  const raw = localStorage.getItem(key);
  return raw === null ? seed.map(run => ({ ...run })) : decodeRuns(raw);
}

export async function listRuns(): Promise<Run[]> {
  // Demo only: short latency makes the loading boundary observable.
  await new Promise(resolve => setTimeout(resolve, 275));
  return readRuns();
}

export function addRun(input: NewRun): Run {
  const run = { ...input, id: crypto.randomUUID(), done: false };
  localStorage.setItem(key, JSON.stringify([...readRuns(), run]));
  return run;
}

export function setDone(id: string, done: boolean): void {
  const runs = readRuns();
  if (!runs.some(run => run.id === id)) throw new Error('測定が見つかりません。');
  localStorage.setItem(key, JSON.stringify(runs.map(run => run.id === id ? { ...run, done } : run)));
}

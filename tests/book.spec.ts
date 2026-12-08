import { expect, test } from '@playwright/test';

const demo = '/solid2-textbook/demo/';
test('chapter links and static demo work on a phone viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/solid2-textbook/');
  await page.getByRole('link', { name: '第1章から読む' }).click();
  await expect(page.getByRole('heading', { name: '01 · 環境構築と最初の画面' })).toBeVisible();
  await page.goto(demo + '#/runs/xrd-01');
  await expect(page.getByRole('heading', { name: '参照試料の回折パターン' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.reload();
  await expect(page.getByRole('heading', { name: '参照試料の回折パターン' })).toBeVisible();
});
test('search, validation, save, update and reload', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(demo);
  await expect(page.getByText('3件', { exact: true })).toBeVisible();
  await page.getByRole('searchbox').fill('EIS');
  await expect(page.getByText('1件', { exact: true })).toBeVisible();
  await expect(page).toHaveURL(/q=EIS/);
  await page.getByRole('combobox', { name: '状態', exact: true }).selectOption('done');
  await expect(page.getByText('該当する測定はありません。')).toBeVisible();
  await page.getByRole('link', { name: '新規登録', exact: true }).click();
  await page.getByLabel('測定名').fill('   ');
  await page.getByRole('button', { name: '保存する' }).click();
  await expect(page.getByText('測定名は1〜80文字で入力してください。')).toBeVisible();
  await page.getByLabel('測定名').fill('標準試料の測定');
  await page.getByRole('combobox', { name: '測定法', exact: true }).selectOption('XPS');
  await page.getByRole('button', { name: '保存する' }).click();
  await expect(page.getByText('測定を保存しました。')).toBeVisible();
  await page.getByRole('link', { name: '一覧へ戻る' }).click();
  await page.getByRole('link', { name: /標準試料の測定/ }).click();
  await page.getByRole('button', { name: '完了にする' }).click();
  await expect(page.getByRole('button', { name: '未完了に戻す' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: '未完了に戻す' })).toBeVisible();
  expect(errors).toEqual([]);
});
test('invalid paths and missing data are handled', async ({ page }) => {
  for (const path of ['#/runs/not-found', '#/no-such-route']) {
    await page.goto(demo + path);
    await expect(page.getByRole('heading', { name: '測定が見つかりません' })).toBeVisible();
  }
});

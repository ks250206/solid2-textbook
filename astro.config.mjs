import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://ks250206.github.io',
  base: '/solid2-textbook/',
  trailingSlash: 'always',
  integrations: [starlight({
    title: 'Solid 2.0 実践教科書',
    description: 'Reactの知識を足場に、Solid 2.0とSolid Routerを学ぶ。',
    defaultLocale: 'root',
    locales: { root: { label: '日本語', lang: 'ja' } },
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/ks250206/solid2-textbook' }],
    editLink: { baseUrl: 'https://github.com/ks250206/solid2-textbook/edit/main/' },
    customCss: ['./src/styles/book.css'],
    sidebar: [
      { label: 'はじめに', items: [
        { slug: 'start/setup' }, { slug: 'start/mental-model' },
      ] },
      { label: 'I · Solid 2.0', items: [
        { slug: 'solid/signals' }, { slug: 'solid/components' }, { slug: 'solid/effects' },
        { slug: 'solid/stores' }, { slug: 'solid/async' }, { slug: 'solid/actions' },
      ] },
      { label: 'II · Solid Router', items: [
        { slug: 'router/basics' }, { slug: 'router/navigation' }, { slug: 'router/data' },
        { slug: 'router/mutations' }, { slug: 'router/hosting' },
      ] },
      { label: 'III · 実践', items: [
        { slug: 'practice/project' }, { slug: 'practice/testing' },
        { slug: 'practice/migration' }, { slug: 'practice/exercises' },
      ] },
    ],
  })],
});

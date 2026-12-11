import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'My Site',
  tagline: 'Welcome Folks Wagon...',
  favicon: 'img/myfavicon.png',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Production URL of your site
  url: 'https://operam1995-spec.github.io',
  // Pathname under which your site is served (GitHub Pages: /<repo-name>/)
  baseUrl: '/stuff/',

  // GitHub Pages deployment config
  organizationName: 'operam1995-spec', // GitHub user/org name
  projectName: 'stuff', // Repo name
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  // .md files are plain Markdown, only .mdx files are parsed as MDX
  markdown: {
    format: 'detect',
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // Styles for math formulas (KaTeX)
  stylesheets: [
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.css',
      type: 'text/css',
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // "Edit this page" links are off (no editUrl set)
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        // Blog is turned off
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  // Local search (works offline, no account needed)
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexDocs: true,
        indexBlog: false,
        indexPages: false,
        docsRouteBasePath: '/docs',
        language: ['en'],
      },
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    // Sidebar: arrow button to hide/show it, and only one folder open at a time
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: 'My Site',
      logo: {
        alt: 'My Logo',
        src: 'img/mylogo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Crate',
        },
        {
          href: 'https://sites.google.com/view/index0110/',
          label: 'Other',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'More',
          items: [
            {
              label: 'GoogleSite',
              href: 'https://sites.google.com/view/index0110/',
            },
            {
              // Plain HTML file in static/feedback/ (full https address, so the broken-link check skips it)
              label: 'Feedback',
              href: 'https://operam1995-spec.github.io/stuff/feedback/feedback-form.html',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} HNVS.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
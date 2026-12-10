import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type { PluginOptions as SearchLocalOptions } from '@easyops-cn/docusaurus-search-local';
import llmsTxtPlugin, { type LlmsTxtOptions } from './plugins/llms-txt';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'ReadyM Docs',
  tagline: 'Build multiplayer experiences in your favourite games',
  favicon: 'img/favicon.ico',

  markdown: {
    format: 'detect'
  },

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    faster: true
  },

  // Set the production url of your site here
  url: 'https://docs.ready.mp',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  trailingSlash: false,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'ReadyCode', // Usually your GitHub org/user name.
  projectName: 'ReadyMp', // Usually your repo name.

  onBrokenLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh-Hans'],
    localeConfigs: {
      en: {
        label: 'English',
        direction: 'ltr',
        htmlLang: 'en-US',
        calendar: 'gregory',
        path: 'en',
        translate: false
      },
      'zh-Hans': {
        label: '简体中文',
        direction: 'ltr',
        htmlLang: 'zh-Hans',
        calendar: 'gregory',
        path: 'zh-Hans',
        translate: true
      },

    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebarsWukong.ts',
          path: 'wukong-mp',
          routeBasePath: 'wukong-mp',
          lastVersion: 'current',
          versions: {
            current: {
              label: '0.4.1'
            },
            '0.3.1': {
              label: '0.3.1',
            },
            '0.2.4': {
              label: '0.2.4',
            },
            '0.1.0': {
              label: '0.1.0',
            }
          },
        },
        blog: {
          blogTitle: 'ReadyM Release Notes',
          blogDescription: 'Read about the latest updates and improvements in ReadyM multiplayer SDKs.',
          routeBasePath: 'releases',
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: [
            './src/css/custom.css'
          ],
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/logo-dark.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Dev Portal',
      logo: {
        alt: 'ReadyM Logo',
        src: 'img/logo-dark.png',
        srcDark: 'img/logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'oblivionMpDocsSidebar',
          position: 'left',
          label: 'OblivionMP',
          docsPluginId: 'oblivion'
        },
        {
          type: 'docSidebar',
          sidebarId: 'oblivionMpApiSidebar',
          position: 'left',
          label: 'OblivionMP API',
          docsPluginId: 'oblivion'
        },
        {
          type: 'docSidebar',
          sidebarId: 'wukongMpDocsSidebar',
          position: 'left',
          label: 'WukongMP',
        },
        {
          type: 'docSidebar',
          sidebarId: 'wukongMpApiSidebar',
          position: 'left',
          label: 'WukongMP API',
        },
        {
          to: 'releases',
          label: 'Releases',
          position: 'left'
        },
        {
          type: 'docsVersionDropdown',
          versions: {
            'current': { label: '1.3.1' },
            '1.2.0': { label: '1.2.0' },
            '1.1.1': { label: '1.1.1' },
            '1.0.0': { label: '1.0.0' },
            '0.2.0': { label: '0.2.0' },
            '0.1.1': { label: '0.1.1' },
          },
          position: 'right',
          docsPluginId: 'oblivion',
        },
        {
          type: 'docsVersionDropdown',
          versions: {
            'current': { label: '0.4.1' },
            '0.3.1': { label: '0.3.1' },
            '0.2.4': { label: '0.2.4' },
            '0.1.0': { label: '0.1.0' },
          },
          position: 'right',
          docsPluginId: 'default',
        },
        // `docusaurus start` only ever compiles one locale, so in dev the other one has no routes and
        // the dropdown can only take you to a 404 you cannot navigate back from: it computes the English
        // link by stripping the current locale's baseUrl, which in dev is always `/`, so there is no
        // `/zh-Hans` prefix for it to remove. Use `yarn start --locale zh-Hans` to work on translations.
        ...(process.env.NODE_ENV === 'production'
          ? [{
              type: 'localeDropdown' as const,
              position: 'right' as const,
            }]
          : []),
        {
          href: 'https://github.com/readycodeio',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'OblivionMP SDK',
              to: '/oblivion-mp/docs/what-is-oblivion-mp',
            },
            {
              label: 'WukongMP SDK',
              to: '/wukong-mp/docs/what-is-wukong-mp',
            },
            {
              label: 'ReadyM FAQ',
              href: 'https://www.ready.mp/faq',
            }
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'WukongMP Discord',
              href: 'https://discord.gg/wukongmp',
            },
            {
              label: 'OblivionMP Discord',
              href: 'https://discord.gg/obmp',
            },
            {
              label: 'YouTube',
              href: 'https://www.youtube.com/@readymultiplayer',
            },
            {
              label: 'BiliBili',
              href: 'https://space.bilibili.com/3546825837513480',
            },
            {
              label: 'TikTok',
              href: 'https://www.tiktok.com/@ready.mp',
            },
            {
              label: 'X',
              href: 'https://x.com/readymod',
            },
            {
              label: 'QQ',
              href: 'https://pd.qq.com/g/pd30575984',
            }
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Player Portal',
              href: 'https://portal.ready.mp',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/readycodeio',
            },
            {
              label: 'WukongMP',
              href: 'https://wukong.mp',
            },
            {
              label: 'OblivionMP',
              href: 'https://oblivion.mp',
            }
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} ReadyCode Ltd (ReadyM team)`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['csharp'],
    },
  } satisfies Preset.ThemeConfig,

  // Full-text search over the guides, the API reference and the release notes. The index is built into the static
  // site at `yarn build`, and the browser searches it, so it needs no search server and works on GitHub Pages. It
  // does not exist under `yarn start`; use `yarn build && yarn serve` to try it.
  //
  // The newest version of both SDKs and the release notes share the index at the site root. Every older docs
  // version gets an index of its own, release notes included, which its pages search. Pages outside the docs, such
  // as the release notes, search the index of the OblivionMP version the reader last picked, the newest by default.
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        // The index file name carries a hash of every markdown file in `docsDir` and `blogDir`, so a deploy that
        // changes the docs is not searched with the previous index that the GitHub Pages cache still holds.
        hashed: 'filename',
        language: ['en', 'zh'],
        indexDocs: true,
        docsRouteBasePath: ['oblivion-mp', 'wukong-mp'],
        // Only used for the hash above, so it lists every folder whose markdown is indexed: older versions and
        // the translations too.
        docsDir: ['oblivion-mp', 'wukong-mp', 'oblivion_versioned_docs', 'versioned_docs', 'i18n'],
        docsPluginIdForPreferredVersion: 'oblivion',
        indexBlog: true,
        blogRouteBasePath: 'releases',
        blogDir: 'blog',
        // API names such as `Get` or `On` are English stop words, but searching for them is what the reference is for.
        removeDefaultStopWordFilter: true,
        // Results show their page's place in the docs, so an OblivionMP page and a WukongMP page of the same name
        // can be told apart.
        explicitSearchResultPath: true,
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 10,
      } satisfies SearchLocalOptions,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'oblivion',
        path: 'oblivion-mp',
        routeBasePath: 'oblivion-mp',
        sidebarPath: './sidebarsOblivion.ts',
        lastVersion: 'current',
        versions: {
          current: {
            label: '1.3.1',
            badge: true
          },
          '1.2.0': {
            label: '1.2.0',
          },
          '1.1.1': {
            label: '1.1.1',
          },
          '1.0.0': {
            label: '1.0.0',
          },
          '0.2.0': {
            label: '0.2.0',
          },
          '0.1.1': {
            label: '0.1.1',
          }
        },
      },
    ],
    // llms.txt, llms-full.txt and llms-api-full.txt for LLM tools, see plugins/llms-txt.ts
    [
      llmsTxtPlugin,
      {
        products: [
          {
            docsPluginId: 'oblivion',
            name: 'OblivionMP',
            dir: 'oblivion-mp',
            description: 'OblivionMP is a community multiplayer platform for The Elder Scrolls IV: Oblivion Remastered, with a C# SDK for custom multiplayer game modes.',
          },
          {
            docsPluginId: 'default',
            name: 'WukongMP',
            dir: 'wukong-mp',
            description: 'WukongMP is a community multiplayer platform for Black Myth: Wukong, with a C# SDK for custom multiplayer game modes.',
          },
        ],
      } satisfies LlmsTxtOptions,
    ],
  ],
};

export default config;

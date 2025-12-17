const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Physical AI & Humanoid Robotics Textbook',
  tagline: 'Your Guide to the Future of Robotics',
  url: 'https://your-docusaurus-site.com',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/favicon.ico',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'your-org',
  projectName: 'your-project',

  // Even if you don't use internationalization, you can use this field to set useful
  // metadata like html lang.
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo. For example: https://github.com/duahabibai/
          editUrl:
            'https://github.com/duahabibai/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: false, // Blog disabled
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      navbar: {
        title: 'Physical AI Textbook',
        logo: {
          alt: 'AI Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'doc',
            docId: 'intro',
            position: 'left',
            label: 'Course Modules',
          },
          {
            to: '/login',
            label: 'Sign In',
            position: 'right',
            className: 'button button--primary margin-right--sm signin-btn', // Custom class for styling
          },
          {
            href: 'https://github.com/duahabibai',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Chapters',
            items: [
              {
                label: 'Introduction',
                to: '/docs/intro',
              },
              {
                label: 'Module 1',
                to: '/docs/module1',
              },
              {
                label: 'Module 2',
                to: '/docs/module2',
              },
              {
                label: 'Module 3',
                to: '/docs/module3',
              },
              {
                label: 'Module 4',
                to: '/docs/module4',
              },
              {
                label: 'Module 5',
                to: '/docs/module5',
              },
              {
                label: 'Module 6',
                to: '/docs/module6',
              },
              {
                label: 'Module 7',
                to: '/docs/module7',
              },
              {
                label: 'Module 8',
                to: '/docs/module8',
              },
            ],
          },
          {
            title: 'Dua Habib',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/duahabibai',
              },
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/duahabibai/',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/duahabibai',
              },
            ],
          },
        ],
        copyright: `<span class="neon-text">Made with ❤️ by Dua Habib</span>`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
    }),
};

module.exports = config;

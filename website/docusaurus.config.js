module.exports = {
  title: 'Outfitly',
  tagline: 'Документация проекта',

  url: 'https://bit-zevs.github.io',
  baseUrl: '/Outfitly/',

  organizationName: 'Bit-zevs',
  projectName: 'Outfitly',
  trailingSlash: true,

  i18n: {
    defaultLocale: 'ru',
    locales: ['ru']
  },

  markdown: {
    format: 'md',
    mermaid: true,

    preprocessor: ({ fileContent }) =>
      fileContent.replaceAll(
        '](../',
        '](https://github.com/Bit-zevs/Outfitly/blob/master/'
      )
  },

  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      {
        docs: {
          path: '../docs',
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          include: [
            'README.md',
            'architecture.md',
            'development.md'
          ]
        },
        blog: false
      }
    ]
  ],

  themeConfig: {
    navbar: {
      title: 'Outfitly',
      items: [
        {
          href: 'https://outfitlyapp.ru/',
          label: 'Приложение',
          position: 'right'
        },
        {
          href: 'https://github.com/Bit-zevs/Outfitly',
          label: 'GitHub',
          position: 'right'
        }
      ]
    }
  }
};

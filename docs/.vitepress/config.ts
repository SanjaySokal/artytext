import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'ArtyText',
  description: 'A comprehensive utility library for text manipulation, slug generation, password generation, case conversion, and more.',
  lang: 'en-US',
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#646cff' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'ArtyText',
    nav: [
      { text: 'Guide', link: '/guide/' },
      { text: 'API', link: '/api/' },
      { text: 'Examples', link: '/examples/' },
      { text: 'GitHub', link: 'https://github.com/yourusername/artytext' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'What is ArtyText?', link: '/guide/' },
            { text: 'Getting Started', link: '/guide/getting-started' },
            { text: 'Installation', link: '/guide/installation' }
          ]
        },
        {
          text: 'Core Concepts',
          items: [
            { text: 'Password Generation', link: '/guide/password-generation' },
            { text: 'Slug Generation', link: '/guide/slug-generation' },
            { text: 'Random Generation', link: '/guide/random-generation' },
            { text: 'Case Conversion', link: '/guide/case-conversion' },
            { text: 'Text Manipulation', link: '/guide/text-manipulation' }
          ]
        }
      ],
      '/api/': [
        {
          text: 'API Reference',
          items: [
            { text: 'Overview', link: '/api/' },
            { text: 'Password Utilities', link: '/api/password' },
            { text: 'Slug Utilities', link: '/api/slug' },
            { text: 'Random Utilities', link: '/api/random' },
            { text: 'Case Utilities', link: '/api/case' },
            { text: 'Text Utilities', link: '/api/text' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/yourusername/artytext' },
      { icon: 'npm', link: 'https://www.npmjs.com/package/artytext' }
    ],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2024-present ArtyText'
    },
    search: {
      provider: 'local'
    }
  },
  markdown: {
    theme: 'material-theme-palenight',
    lineNumbers: true
  }
})

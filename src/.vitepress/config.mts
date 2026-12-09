import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'

export default ({
  base: '/UF6-Estructuras-Datos-Dinamicas/',
  outDir: '../docs',
  markdown: {
    config(md) {
      md.use(tabsMarkdownPlugin)
    }
  },
  head: [
  ['link', { rel: 'icon', href: '/img/logo.png' }],
  ],
  locales: {
    root: {
      label: 'Español',
      lang: 'es-ES',
      link: '/',
      title: 'UF6 - Estructuras de Datos Dinámicas',
      description: 'Unidad 6 donde se introducen las estructuras de datos dinámicas avanzadas.',
      themeConfig: {
        siteTitle: 'Estructuras de </br>Datos Dinámicas',
        outline: { label: 'En esta página' },
          docFooter: { prev: 'Anterior', next: 'Siguiente' },
          nav: [
            { text: '🏠 Inicio', link: '/' },
            { text: '📚 Contenidos', items: [
              { text: '1. ArrayLists', link: '/7-arraylist' }, 
              { text: '2. Colas', link: '/2-queue' }, 
              { text: '3. Pilas', link: '/3-stack' },
              { text: '1. Diccionarios o Tablas Hash', link: '/1-hashmap' }, 
              { text: '✏️Exercicios', link: '/4-exercicis' },
               { text: '✅Soluciones', link: '/5-solucions' }
            ]}
          ]
      }
    }
  },
  // Tema por idioma
  themeConfig: {
    logo: '/img/logo.png',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/GGEdu' }
    ],
    sidebar: {
      '/': [
        { text: '📚 Contenidos', items: [
            
        //    { text: '<img src="img/logo-gva.png" class="logo-anim" style="vertical-align:middle; height:150px; margin-top:100px;">', link: '' },
        //  { text: '<img src="img/logo-centro.png" class="logo-anim" style="vertical-align:middle; height:150px;">', link: '' },
             { text: '1. Taules hash', link: '/1-hashmap' }, 
              { text: '2. Cues', link: '/2-queue' }, 
              { text: '3. Piles', link: '/3-stack' },
          { text: '✏️Exercicis', link: '/4-exercicis' },
               { text: '✅Solucions', link: '/5-solucions' }
          ]
        }
      ]
    },
    footer: {
      message: '<img src="/img/logo-autor.png" alt="Autor Principal" style="height:60px; margin: 0 auto; display:block;" />',
      copyright: 'Copyright © 2025'
    }
  }
})

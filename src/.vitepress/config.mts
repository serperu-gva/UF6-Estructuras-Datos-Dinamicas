import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'

export default ({
  base: '/UF5_2-60v8ej7NDx63X55NNgvq/',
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
      title: 'UF5.2 - Estructuras de Datos Dinámicas II',
      description: 'Unidad 5.2 donde se introducen las estructuras de datos dinámicas avanzadas.',
      themeConfig: {
        siteTitle: 'Estructuras de </br>Datos Dinámicas II',
        outline: { label: 'En esta página' },
          docFooter: { prev: 'Anterior', next: 'Siguiente' },
          nav: [
            { text: '🏠 Inicio', link: '/' },
            { text: '📚 Contenidos', items: [
              { text: '1. Taules hash', link: '/1-hashmap' }, 
              { text: '2. Cues', link: '/2-queue' }, 
              { text: '3. Piles', link: '/3-stack' },
              { text: '✏️Exercicis', link: '/4-exercicis' },
               { text: '✅Solucions', link: '/5-solucions' }
            ]}
          ]
      }
    },
    ca: {
      label: 'Valencià',
      lang: 'ca-ES',
      link: '/ca/',
      title: 'U5.2 - Estrucutures de Dades Dinàmiques II',
      description: 'Unitat 5.2 on s\'introduïxen les estructures de dades dinàmiques avançades.',
      themeConfig: {
        siteTitle: 'Estrucutures de </br>Dades Dinàmiques II',
        outline: { label: 'En aquesta pàgina' },
          docFooter: { prev: 'Anterior', next: 'Següent' },
          nav: [
            { text: '🏠 Inici', link: '/ca/index' },
            { text: '📚 Continguts', items: [
              { text: '1. Taules hash', link: '/ca/1-hashmap' }, 
              { text: '2. Cues', link: '/ca/2-queue' }, 
              { text: '3. Piles', link: '/ca/3-stack' },
              { text: '✏️Exercicis', link: '/ca/4-exercicis' },
               { text: '✅Solucions', link: '/ca/5-solucions' }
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
      ],
      '/ca/': [
        { text: '📚 Continguts', items: [
           
       //     { text: '<img src="../img/logo-gva.png" class="logo-anim" style="vertical-align:middle; height:150px; margin-top:100px;">', link: '' },
       //   { text: '<img src="../img/logo-centro.png" class="logo-anim" style="vertical-align:middle; height:150px;">', link: '' },
             { text: '1. Taules hash', link: '/ca/1-hashmap' }, 
              { text: '2. Cues', link: '/ca/2-queue' }, 
              { text: '3. Piles', link: '/ca/3-stack' },
          { text: '✏️Exercicis', link: '/ca/4-exercicis' },
              { text: '✅Solucions', link: '/ca/5-solucions' }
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

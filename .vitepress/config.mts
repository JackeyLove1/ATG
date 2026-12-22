import { defineConfig } from 'vitepress'
import { renderMermaidSVG } from 'beautiful-mermaid'
import { chapters, cases, extras } from './course'

// Keep the regular root build for local preview and the single-file edition.
const base = process.env.ATG_BASE || '/'

// Pool identical MathJax path definitions within this document only. Keep the
// definitions outside collapsible elements so that closed exercises cannot hide them.
function pageGlyphs(html: string) {
  const paths = new Map<string, string>()
  const ids = new Map<string, string>()
  const content = html.replace(/<path id="(MJX-[\w-]+)" d="([^"]+)"\s*(?:\/>|><\/path>)/g,
    (_, id: string, d: string) => {
      if (!paths.has(d)) paths.set(d, id)
      ids.set(id, paths.get(d)!)
      return ''
    })
  if (!ids.size) return html
  const body = content.replaceAll('<defs></defs>', '')
    .replace(/xlink:href="#(MJX-[\w-]+)"/g, (ref, id) => ids.has(id) ? 'xlink:href="#' + ids.get(id) + '"' : ref)
  const defs = Array.from(paths, ([d,id]) => '<path id="' + id + '" d="' + d + '"></path>').join('')
  return body + '<svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs>' + defs + '</defs></svg>'
}

const groups = chapters.map((c, i) => ({
  text: '第 ' + i + ' 章　' + c.short,
  collapsed: false,
  items: c.units.map(([path, name, code], j) => ({
    text: (code || i + '.' + (j + 1)) + '　' + name, link: '/' + path
  }))
}))

export default defineConfig({
  base,
  vite: {
    plugins: [{
      name: 'atg-outline-unmount',
      enforce: 'pre',
      transform(source, id) {
        // In VitePress 1.6.4 a trailing 100 ms scroll callback can run after
        // navigating to the cover, when both outline refs have been removed.
        if (!id.endsWith('/vitepress/dist/client/theme-default/composables/outline.js')) return
        return source.replace('function activateLink(hash) {',
          'function activateLink(hash) { if (!container.value || !marker.value) return;')
      }
    }]
  },
  outDir: base === '/' ? '.vitepress/dist' : '.vitepress/dist-pages',
  lang: 'zh-CN',
  title: '算术张量几何',
  description: '读懂算术张量几何的本科讲义。从矩阵乘法、凸包半周长到扩展黎曼猜想的双边夹逼。',
  // Keep Markdown out of the enclosing math site's page glob.
  srcDir: '.book',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: base + 'mark.svg' }]],
  markdown: {
    math: { svg: { fontCache: 'local' } },
    config(md) {
      const renderPage = md.renderer.render.bind(md.renderer)
      md.renderer.render = (...args) => pageGlyphs(renderPage(...args))
      for (const kind of ['math_inline', 'math_block']) {
        const render = md.renderer.rules[kind]!
        md.renderer.rules[kind] = (tokens, i, options, env, self) => {
          const html = render(tokens, i, options, env, self)
          if (/data-mjx-error|data-mml-node="merror"|<merror|(?:fill|color)="red"/.test(html)) {
            throw new Error('Invalid formula in ' + env.relativePath + ' — ' + tokens[i].content)
          }
          // Preserve the assistive MathML and SVG paths. Move repeated glyph styles to the theme.
          return html.replace(/ data-(?:mml-node|c)="[^"]*"/g, '')
            .replace(/ style="stroke-width:\s*3;"/g, '')
        }
      }
      const fallback = md.renderer.rules.fence!
      md.renderer.rules.fence = (tokens, i, options, env, self) => {
        const token = tokens[i]
        if (token.info.trim() !== 'mermaid') return fallback(tokens, i, options, env, self)
        // Compile diagrams with the site. No remote font CSS or browser-only renderer.
        const diagram = renderMermaidSVG(token.content.trim(), {
          transparent: true, padding: 6, nodeSpacing: 14, layerSpacing: 32
        }).replace(/<style>[\s\S]*?<\/style>/g, '')
          .replace(/arrowhead/g, 'atg-arrow-' + i)
        return '<figure class="roadmap" tabindex="0" aria-label="推导路线图">' + diagram + '</figure>\n'
      }
    }
  },
  themeConfig: {
    siteTitle: 'ATG 讲义',
    logo: '/mark.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '章节', activeMatch: '^/(start|basics|core|erh|more)/', items: groups.map(g => ({
        text: g.text, link: g.items[0].link
      })) },
      { text: '算例', activeMatch: '^/cases/', items: cases },
      { text: '交互实验', link: '/lab' },
      { text: '数学审校', link: '/review' },
      { text: '原文索引', link: '/sources' }
    ],
    sidebar: [...groups, { text: '算例详解', collapsed: false, items: cases }, { text: '附录', items: extras }],
    sidebarMenuLabel: '展开章节', returnToTopLabel: '回到顶部',
    outline: { level: [2, 3], label: '本节内容' },
    docFooter: { prev: '上一节', next: '下一节' },
    darkModeSwitchLabel: '外观', lightModeSwitchTitle: '切换浅色', darkModeSwitchTitle: '切换深色',
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            tokenize: (s: string) => s.toLowerCase().match(/[\p{Script=Han}]|[\p{Script=Latin}\d]+|[πζ]/gu) || []
          },
          searchOptions: { combineWith: 'AND' }
        },
        translations: {
          button: {buttonText: '搜索讲义', buttonAriaLabel: '搜索讲义'},
          modal: {
            displayDetails: '显示详情', resetButtonTitle: '清空搜索', backButtonTitle: '返回',
            noResultsText: '没有找到相关内容', footer: { selectText: '打开', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },
    notFound: { title: '没有找到这页', quote: '可以从目录重新选择章节。', linkText: '回到首页', linkLabel: '回到首页' }
  }
})

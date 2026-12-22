import DefaultTheme from 'vitepress/theme-without-fonts'
import { h, defineComponent, inject, onMounted, type InjectionKey } from 'vue'
import { useData, withBase, inBrowser, type EnhanceAppContext } from 'vitepress'
import { chapters, cases } from '../course'
import './style.css'

const mountedKey: InjectionKey<() => void> = Symbol('initial page mounted')

export default {
  extends: DefaultTheme,
  enhanceApp({ app, router }: EnhanceAppContext) {
    if (!inBrowser) return
    // The initial lean module must hydrate the HTML it was rendered from.
    // Hold navigation during that download, then let VitePress handle it.
    const ready = new Promise<void>(resolve => app.provide(mountedKey, resolve))
    let initial = true
    router.onBeforeRouteChange = () => {
      if (!initial) return ready
      initial = false
    }
  },
  Layout: defineComponent({
    setup() {
      onMounted(inject(mountedKey, () => {}))
      const { page } = useData()
      return () => h(DefaultTheme.Layout, null, {
        'doc-before': () => {
          const path = page.value.relativePath.replace(/\.md$/, '')
          const i = chapters.findIndex(c => c.units.some(([p]) => p === path))
          if (i < 0) {
            const item = cases.find(c => c.link === '/' + path)
            return h('div', {class:'section-label'}, item ? '算例 ' + item.text[0] + '　/　' + item.kind : 'ATG  /  附录')
          }
          const j = chapters[i].units.findIndex(([p]) => p === path)
          const code = chapters[i].units[j][2] || i + '.' + (j + 1)
          return h('div', { class:'section-label' }, [
            i===3 && j>0 ? h('a', {href:withBase('/erh/guide.html'),title:'第 3 章证明路线与核对表'}, '第 3 章　/　证明路线') : '第 ' + i + ' 章　/　' + chapters[i].short,
            h('span','·　' + code)
          ])
        }
      })
    }
  })
}

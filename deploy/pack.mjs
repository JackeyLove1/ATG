// Bundle only the regular VitePress build. No Markdown, login data or external
// resources are copied to the HTML viewer.
import assert from 'node:assert/strict'
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { gzipSync } from 'node:zlib'
import { rollup } from 'rollup'

const dist = resolve('.vitepress/dist')
const read = name => readFileSync(resolve(dist, name), 'utf8')
const embedded = (name, type) => 'data:' + type + ';base64,' + readFileSync(resolve(dist, name)).toString('base64')
const index = read('index.html')
const icon = embedded('mark.svg', 'image/svg+xml')
const hashes = JSON.parse(read('hashmap.json'))
const pages = readdirSync(dist, {recursive:true}).filter(p => p.endsWith('.html') && p !== '404.html').sort()
const routes = pages.map(p => p === 'index.html' ? '/' : '/' + p)
assert.equal(routes.length, Object.keys(hashes).length)
const assets = Object.entries(hashes).map(([name, hash]) => '/assets/' + name + '.' + hash + '.js')
const app = index.match(/<script type="module" src="\/(assets\/app\.[^"]+\.js)"/)[1]
const entry = [
  ...assets.map((path, i) => `import * as page${i} from ${JSON.stringify(dist + path)}`),
  `const modules = new Map([${assets.map((path,i) => `[${JSON.stringify(path)},page${i}]`).join(',')}])`,
  // Vue mounts into an empty element, so even the first route needs its full template.
  String.raw`globalThis.__atgLoad = async path => {
    const page = modules.get(path.replace(/\.lean\.js$/, '.js'))
    if (!page) throw new Error('Unknown chapter ' + path)
    return page
  }`,
  `import ${JSON.stringify(resolve(dist, app))}`
].join('\n')
let routers = 0, loaders = 0
const bundle = await rollup({
  input: 'atg:entry',
  plugins: [{
    name: 'atg-single-html',
    resolveId(id) { if (id === 'atg:entry') return id },
    load(id) { if (id === 'atg:entry') return entry },
    transform(code, id) {
      // Vite's optional JS preloads are redundant after inlining.
      code = code.replace(/__vite__mapDeps\(\[[\d,]+\]\)/g, '[]')
      if (id.includes('/assets/chunks/framework.')) {
        routers++
        code = 'import {BookURL as URL, bookHistory as history} from ' +
          JSON.stringify(resolve('deploy/routes.mjs')) + '\n' + code
      }
      return code
    },
    renderDynamicImport({targetModuleId}) {
      // The route loader and the search excerpt loader both receive a filename.
      if (!targetModuleId) {
        loaders++
        return {left:'globalThis.__atgLoad(',right:')'}
      }
    }
  }]
})
// Vue unwraps an async component's default export using Symbol.toStringTag.
const {output} = await bundle.generate({
  format:'iife', inlineDynamicImports:true, compact:true, generatedCode:{symbols:true}
})
await bundle.close()
assert.equal(routers, 1, 'Expected one VitePress framework chunk')
assert.equal(loaders, 2, 'Check VitePress router and search after an upgrade')
assert.equal(output.length, 1)
assert.deepEqual(output[0].imports, [])
assert.deepEqual(output[0].dynamicImports, [])
const packed = gzipSync(Buffer.from(output[0].code), {level:9}).toString('base64')

const css = [...index.matchAll(/<link rel="preload stylesheet" href="\/([^"]+)"/g)]
  .map(m => read(m[1])).join('\n')
  .replace(/url\(\/(assets\/[^)]+\.woff2)\)/g, (_, path) => 'url(' + embedded(path,'font/woff2') + ')')
assert.ok(css.includes('data:font/woff2') && !css.includes('url(/'))
const head = index.slice(0,index.indexOf('</head>'))
  .replace(/\s*<(?:link [^>]*|script type="module"[^>]*><\/script)>/g, '')
const data = index.match(/<script>window\.__VP_HASH_MAP__=[\s\S]+?<\/script>/)[0].replaceAll('/mark.svg',icon)
const licenses = readFileSync('LICENSE','utf8') + '\n' + read('third-party.txt')
assert.doesNotMatch(licenses, /<\/script/i)
const html = `${head}
<link rel="icon" type="image/svg+xml" href="${icon}">
<style>${css}</style>
</head>
<body>
<div id="app"></div>
<script type="text/plain" id="licenses">${licenses}</script>
<noscript>请开启 JavaScript 以阅读本讲义和使用交互实验。</noscript>
${data}
<script>
window.__VP_SITE_DATA__.router.prefetchLinks = false
window.__ATG_ROUTES__ = ${JSON.stringify(routes)}
</script>
<script type="module">
try {
  const bytes = Uint8Array.from(atob('${packed}'), c => c.charCodeAt(0))
  const source = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
  const script = document.createElement('script')
  script.textContent = await new Response(source).text()
  document.body.append(script)
  script.remove()
  await new Promise(requestAnimationFrame)
  await document.fonts.ready
  if (location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)))
    const offset = window.__VP_SITE_DATA__.scrollOffset || 134
    if (target) window.scrollTo(0, scrollY + target.getBoundingClientRect().top - offset)
  }
} catch (error) {
  document.getElementById('app').textContent = '讲义载入失败，请使用新版 Chrome、Edge、Firefox 或 Safari 打开。'
  throw error
}
</script>
</body></html>`
assert.doesNotMatch(html, /(?:src|href)="\/assets\//)
mkdirSync('.vitepress/share', {recursive:true})
writeFileSync('.vitepress/share/ATG.html', html)
console.log('Packed', routes.length, 'pages in .vitepress/share/ATG.html', Buffer.byteLength(html), 'bytes')

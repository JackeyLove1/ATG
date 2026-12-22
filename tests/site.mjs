import { chromium } from 'playwright-core'
import { resolveConfig, createMarkdownRenderer } from 'vitepress'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { readFileSync, readdirSync } from 'node:fs'
import { resolve, sep, extname } from 'node:path'
import assert from 'node:assert/strict'

const single = process.argv.includes('--single')
const viewer = '/view/atg/ATG.html'
const book = single && readFileSync('.vitepress/share/ATG.html')
const {srcDir,markdown,outDir,site}=await resolveConfig('.', 'build')
const root = resolve(outDir)
const prefix = site.base.slice(0,-1)
if (single) assert.equal(prefix,'','Single-file tests require the default root build')
const pages = readdirSync(root,{recursive:true}).filter(p=>p.endsWith('.html') && p!=='404.html').sort()
const sources = readdirSync('.book',{recursive:true}).filter(p=>p.endsWith('.md')).map(p=>p.slice(0,-3)+'.html').sort()
assert.deepEqual(pages,sources,'every Markdown page has exactly one route')
for (const slug of ['review','cases/local','cases/frobenius','cases/output','cases/curve',
  'erh/guide','erh/zeros','erh/windows','erh/upper','erh/tags','erh/activation','erh/stages','erh/extraction','erh/lower','erh/aperture','erh/digit','erh/filter','erh/carries','erh/assembly']) {
  assert.ok(pages.includes(slug+'.html'),slug)
}
// Checking counts alone would miss a table delimiter corrupting the TeX.
const md=await createMarkdownRenderer(srcDir,markdown,site.base)
const formulaCounts=new Map()
for(const page of pages) {
  const path=page.slice(0,-5)+'.md'
  const raw=readFileSync(resolve(srcDir,path),'utf8')
  const strip=s=>s.replace(/\s+/g,'')
  const expected=[...raw.matchAll(/(\$\$?)([\s\S]*?)\1/g)].map(m=>strip(m[2]))
  const actual=[]
  function walk(tokens) {
    for(const t of tokens) {
      if(t.type==='math_inline' || t.type==='math_block') actual.push(strip(t.content))
      if(t.children) walk(t.children)
    }
  }
  walk(md.parse(raw,{relativePath:path}))
  assert.deepEqual(actual,expected,path+' LaTeX changed during Markdown parsing')
  formulaCounts.set(page,actual.length)
}
const errors=[]
const types={ '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.woff2':'font/woff2', '.svg':'image/svg+xml', '.json':'application/json' }
const server=createServer((req,res)=>{
  const url = new URL(req.url,'http://localhost')
  if (single) {
    if (url.pathname !== viewer) return res.writeHead(404).end()
    return res.writeHead(200,{'Content-Type':types['.html']}).end(book)
  }
  if (!url.pathname.startsWith(site.base)) return res.writeHead(404).end()
  const pathname=url.pathname.slice(prefix.length)
  const file=resolve(root,'.'+decodeURIComponent(pathname==='/'?'/index.html':pathname))
  if(!file.startsWith(root+sep)) return res.writeHead(403).end()
  try {
    const data=readFileSync(file)
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'}).end(data)
  } catch { res.writeHead(404).end() }
})
server.listen(0,'127.0.0.1')
await once(server,'listening')
const origin='http://127.0.0.1:'+server.address().port
const home=origin+(single?viewer:site.base)
const base=single?home+'?page=':origin+prefix
async function visit(tab,url) {
  await tab.goto(url)
  await tab.waitForFunction(()=>document.querySelector('#app')?.__vue_app__ != null)
}
let browser
try {
  browser=await chromium.launch(process.env.CHROME_BIN ?
    {executablePath:process.env.CHROME_BIN} : {channel:'chrome'})
  if (!single) {
    // A reader may click the title while the first chapter is still loading.
    // Delay only its JS, keeping the actual server-rendered link available.
    const cold = await browser.newPage({viewport:{width:1360,height:900}})
    cold.on('pageerror',e=>errors.push(['early navigation',e.message]))
    cold.on('console',m=>{if(m.type()==='error') errors.push(['early navigation',m.text()])})
    let release
    const pending = new Promise(resolve=>{release=resolve})
    await cold.route('**/erh_assembly.md.*.lean.js',async route=>{
      await pending
      await route.continue()
    })
    try {
      await cold.goto(base+'/erh/assembly.html#carry-size',{waitUntil:'domcontentloaded'})
      await cold.waitForFunction(()=>window.__VITEPRESS__===true)
      assert.equal(await cold.evaluate(()=>!!document.querySelector('#app').__vue_app__),false)
      await cold.locator('.VPNavBarTitle a.title').click()
    } finally { release() }
    await cold.waitForURL(home)
    await cold.waitForSelector('.cover-lab',{timeout:8000})
    await cold.locator('.cover-lab .handle').press('ArrowDown')
    assert.notEqual(await cold.locator('.cover-meta strong').innerText(),'1.500')
    await cold.close()
  }
  const ids=new Map(), links=new Set()
  let formulas=0,roadmaps=0,figures=0
  const page=await browser.newPage()
  page.setDefaultTimeout(6000)
  page.on('console',msg=>{ if(['warning','error'].includes(msg.type())) errors.push([page.url(),msg.text().slice(0,200)]) })
  page.on('pageerror',e=>errors.push([page.url(),e.message]))
  page.on('response',r=>{ if(r.status()>=400) errors.push([r.status(),r.url()]) })
  page.on('request',rq=>{ if(!rq.url().startsWith(home) && /^https?:/.test(rq.url())) errors.push(['external asset',rq.url()]) })
  for(const [width,height] of [[1440,960],[1280,820],[1024,768],[960,800],[375,812],[320,720]]) {
    await page.setViewportSize({width,height})
    for(const slug of pages) {
      if((width===960 || width===1280) && !slug.startsWith('erh/')) continue
      const url=slug==='index.html'?home:base+'/'+slug
      const src=readFileSync('.book/'+slug.replace('.html','.md'),'utf8')
      const ssr=readFileSync(resolve(root,slug),'utf8')
      const expected=formulaCounts.get(slug)
      assert.equal((ssr.match(/<mjx-container/g)||[]).length,expected,slug+' math count')
      assert.doesNotMatch(ssr, /<merror|data-mjx-error|<pre[^>]*mermaid|<img[^>]*https?:/i)
      await visit(page,url)
      await page.evaluate(()=>document.fonts.ready)
      const audit=await page.evaluate(()=>{
        const list=sel=>Array.from(document.querySelectorAll(sel))
        const issues=[]
        if (document.querySelectorAll('h1').length!==1) issues.push('title')
        const active = document.querySelector('.vp-doc')
        if(active) for (const el of active.querySelectorAll('details')) el.open=true
        if (document.documentElement.scrollWidth>innerWidth+1) issues.push('horizontal overflow')
        // Even if a table's parent scrolls, its formulas and labels must remain readable.
        if(active?.className.includes('_erh_')) {
          for (const el of list('.vp-doc table,.vp-doc td')) {
            if(el.clientWidth && el.scrollWidth>el.clientWidth+4) issues.push('chapter table overflow '+el.textContent.slice(0,36))
          }
          for(const svg of list('.ill svg, .sketch, .roadmap svg')) {
            const r=svg.getBoundingClientRect()
            for(const label of svg.querySelectorAll('text')) {
              const b=label.getBoundingClientRect()
              if(b.left<r.left-2||b.right>r.right+2||b.top<r.top-2||b.bottom>r.bottom+2) issues.push('SVG label '+label.textContent)
            }
          }
        }
        for(const node of list('mjx-container')) {
          const svg=node.querySelector('svg')
          if (!svg || !node.querySelector('math')) issues.push('math rendering')
          if (node.closest('details:not([open])')) continue
          if (svg && svg.getBoundingClientRect().width<=0) issues.push('empty math')
        }
        for(const u of list('mjx-container use')) {
          const id=u.href.baseVal.slice(1)
          if(!document.getElementById(id)) issues.push('missing glyph '+id)
          // Only the invisible function-application marker and spaces may have no outline.
          else if(!/-(2061|2006|A0)$/.test(id) && !u.closest('details:not([open])') && !u.getBBox().width) issues.push('empty glyph '+id)
        }
        for(const node of list('.roadmap g.node')) {
          const text=node.querySelector('text'),box=node.querySelector('rect')
          if(!box || !text || getComputedStyle(text).fill==='none' || text.getBBox().width>box.getBBox().width+1) issues.push('diagram labels '+node.textContent)
        }
        for(const p of list('.vp-doc p,.vp-doc li,.vp-doc h1,.vp-doc h2,.vp-doc h3,.vp-doc figure,mjx-container[display]')) {
          if(p.scrollWidth>p.clientWidth+4 && p.clientWidth>0) issues.push('overflow '+p.innerText.slice(0,45))
        }
        if (document.querySelector('.vp-doc') && /[$]|\\begin\{|\*\*/.test(document.querySelector('.vp-doc').innerText)) issues.push('raw markdown')
        return {
          ids:list('[id]').map(n=>n.id),
          links:list('a[href]').map(n=>n.href).filter(l=>typeof l==='string' && l.startsWith(location.origin)),
          math:list('mjx-container').length, diagrams:list('.roadmap svg').length, figures:list('figure').length,issues
        }
      })
      if(audit.issues.length) errors.push([width,slug,...audit.issues.slice(0,6)])
      if(width===1440) {
        ids.set('/'+slug, new Set(audit.ids))
        for (const l of audit.links) links.add(l)
        formulas+=audit.math
        figures+=audit.figures
        roadmaps+=audit.diagrams
        assert.equal(audit.math,expected)
        assert.equal(audit.diagrams,(src.match(/~~~mermaid/g)||[]).length)
      }
    }
  }
  for(const link of links) {
    const u=new URL(link)
    if(single && u.pathname!==viewer) errors.push(['link outside viewer',link])
    if(!single && !u.pathname.startsWith(site.base)) errors.push(['link outside site',link])
    const relative = u.pathname.slice(prefix.length)
    const path=single ? u.searchParams.get('page') || '/index.html' : relative==='/'?'/index.html':relative
    if(!ids.has(path) || u.hash && !ids.get(path).has(decodeURIComponent(u.hash.slice(1)))) errors.push(['link',link])
  }
  console.log({pages:pages.length,formulas,figures,roadmaps,links:links.size})
  await page.setViewportSize({width:1360,height:900})
  await visit(page,home)
  if (single || prefix) {
    await page.locator('.key a[href*="erh/guide.html"]').click()
    await page.waitForURL(base+'/erh/guide.html')
    await page.locator('.VPNavBarTitle a.title').click()
    await page.waitForURL(home)
    await page.goBack()
    await page.waitForSelector('#review')
    await page.goForward()
    await page.waitForSelector('.go')
  }
  // Navigating immediately after two scrolls leaves a pending outline update.
  // It must not read the previous document's unmounted marker on the cover.
  await page.locator('.key a[href*="erh/guide.html"]').click()
  await page.waitForSelector('.outline-marker', {state:'attached'})
  await page.evaluate(()=>{
    window.dispatchEvent(new Event('scroll'))
    window.dispatchEvent(new Event('scroll'))
    document.querySelector('.VPNavBarTitle a.title').click()
  })
  await page.waitForURL(home)
  await page.waitForSelector('.cover-lab')
  await page.evaluate(()=>new Promise(done=>setTimeout(done,150)))
  const handle=page.locator('.cover-lab .handle')
  await handle.focus()
  await page.keyboard.press('ArrowDown')
  assert.notEqual(await page.locator('.cover-meta strong').innerText(),'1.500')
  await page.locator('.reset').click()
  assert.equal(await page.locator('.cover-meta strong').innerText(),'1.500')
  await page.locator('.go').click()
  await page.waitForURL('**/start/intro.html')
  await page.locator('.VPNavBarSearch button').first().click()
  await page.locator('#localsearch-input').fill('凸包')
  await page.locator('a.result[href*="core/hull"]').first().click()
  await page.waitForURL('**/core/hull.html*')
  await page.locator('.plane').scrollIntoViewIfNeeded()
  const pt=await page.locator('.handle').last().boundingBox()
  await page.mouse.move(pt.x+pt.width/2,pt.y+pt.height/2)
  await page.mouse.down()
  await page.mouse.move(pt.x+pt.width/2+200,pt.y+pt.height/2,{steps:8})
  await page.mouse.up()
  assert.ok(Number(await page.locator('.readout .hot').innerText())>1.5)
  await page.getByRole('button',{name:'共线'}).click()
  assert.equal(await page.locator('.readout .hot').innerText(),'1.000')
  await page.getByRole('button',{name:'观察投影'}).click()
  await page.locator('.projection input').fill('90')
  assert.equal(await page.locator('.projection-data b').first().innerText(),'0.0000')
  assert.ok(Math.abs(Number(await page.locator('.projection-data b').last().innerText())-1)<.0001)
  await page.getByRole('button',{name:'收起投影'}).click()
  await page.getByRole('button',{name:'正方形'}).click()
  await page.locator('.slider input').press('End')
  assert.equal(await page.locator('.readout .hot').innerText(),'16.000')
  await visit(page,base+'/lab.html')
  await page.getByRole('button',{name:'n = 1',exact:true}).click()
  assert.match(await page.locator('.terms').innerText(),/空和/)
  await page.locator('.slider input').nth(2).press('Home')
  assert.equal(await page.locator('.readout .hot').last().innerText(),'1.000')
  await page.getByRole('button',{name:'再给出 b = 1'}).click()
  assert.equal(await page.locator('.result strong').first().innerText(),'1')
  await visit(page,base+'/review.html')
  await page.locator('.vp-doc a[href*="upper.html#vandermonde"]').first().click()
  await page.waitForURL('**/erh/upper.html#vandermonde')
  await page.waitForSelector('h2#vandermonde')
  const rows = page.locator('.vp-doc tbody tr')
  assert.deepEqual(await rows.nth(1).locator('td').evaluateAll(cells=>cells.slice(1).map(c=>c.innerText)),['0','0','1','1','2','2'])
  // Same-site client navigation must bring the new article's SVG definitions along.
  await page.evaluate(()=>document.querySelectorAll('details').forEach(el=>el.open=true))
  assert.equal(await page.locator('mjx-container use').evaluateAll(uses=>uses.filter(u=>!u.getBBox().width && !/-(2061|2006|A0)$/.test(u.href.baseVal)).length),0)
  const readout = ()=>page.locator('.lab .readout b').allInnerTexts()
  const click = async (name,selector='.lab')=>page.locator(selector).getByRole('button',{name,exact:true}).click()
  // Follow the guide as a reader would, testing the four derivation demos.
  await visit(page,base+'/erh/guide.html')
  await page.locator('.vp-doc a[href$="/erh/activation.html"]').first().click()
  await page.waitForURL('**/erh/activation.html')
  await click('跟随切点')
  const rate=page.locator('.tangent input').first()
  await rate.fill('2')
  assert.deepEqual(await readout(),['0.1353','0.4060','0.0000'])
  await page.locator('.tangent input').last().press('Home')
  assert.deepEqual(await readout(),['0.1353','0.0000','0.1353'])
  await click('还原')
  assert.equal((await readout())[0],'0.3679')
  await page.locator('.section-label a').click()
  await page.waitForURL('**/erh/guide.html')
  await page.locator('.vp-doc a[href$="/erh/extraction.html"]').first().click()
  await page.waitForURL('**/erh/extraction.html')
  await click('让两个取样值为零')
  assert.deepEqual(await readout(),['12','-18','6'])
  assert.deepEqual((await page.locator('.interpolation svg text').allTextContents()).slice(0,6),['c = 1','0','c = 2','0','c = 3','12'])
  await click('还原')
  assert.deepEqual(await readout(),['4','11','6'])
  await visit(page,base+'/erh/aperture.html')
  for(const L of [20,40,80]) {
    await click('L₀ = '+L)
    await click('恰好 ¾')
    assert.deepEqual((await readout()).slice(1),['0.75','1'])
    assert.equal(await page.locator('.aperture .result strong').innerText(),'用三份共享和进位')
    await page.locator('.aperture input').press('ArrowLeft')
    assert.equal(await page.locator('.aperture .result strong').innerText(),'原有副本足够')
    await click('外侧斜坡')
    assert.deepEqual((await readout()).slice(1),['1.5','0.5'])
    await click('扇区内')
    assert.deepEqual(await readout(),['2.5','0','1'])
    await click('远离扇区')
    assert.equal((await readout())[2],'0')
  }
  await visit(page,base+'/erh/carries.html')
  assert.deepEqual(await readout(),['0','1','-2'])
  await click('只改最后一位')
  assert.deepEqual(await readout(),['0','1','-3'])
  assert.equal(await page.locator('.identity').innerText(),'-19 = 17 + 23 + 22 + 27 × (-3)')
  await page.locator('.carry').getByRole('group',{name:'第 1 位'}).getByRole('button',{name:'0'}).click()
  assert.deepEqual(await readout(),['0','2','-2'])
  await click('还原')
  assert.equal(await page.locator('.identity').innerText(),'-10 = 17 + 23 + 4 + 27 × (-2)')
  await page.locator('.VPNavBarSearch button').first().click()
  await page.locator('#localsearch-input').fill('整数进位')
  await page.locator('a.result[href*="erh/assembly"]').first().click()
  await page.waitForURL('**/erh/assembly.html*')
  await page.waitForSelector('h2#subtract')
  await visit(page,base+'/cases/local.html')
  await click('25')
  assert.deepEqual(await readout(),['26','2',Math.log(25/13).toFixed(4)])
  await click('7')
  assert.equal((await readout())[2],'0.0000')
  assert.equal(await page.locator('.lab .result strong').innerText(),Math.log(25/13).toFixed(4))
  await click('6')
  await click('3')
  assert.equal((await readout())[2],Math.log(3/2).toFixed(4))
  assert.equal(await page.locator('.lab .result strong').innerText(),Math.log(2).toFixed(4))
  await visit(page,base+'/cases/frobenius.html')
  assert.deepEqual(await readout(),['0.82086','0.80472','0.01614'])
  await page.locator('.slider input').press('End')
  assert.deepEqual(await readout(),['0.43645','0.80472','-0.36827'])
  await click('恒等 · 余 1')
  assert.equal(await page.locator('.window-case .terms span').count(),3)
  await visit(page,base+'/cases/output.html')
  await click('0, 3, 6')
  assert.deepEqual(await readout(),['0.01099','0.01099','0.00000'])
  await click('0, 3')
  assert.deepEqual(await readout(),['0.00693','0.01099','-0.00405'])
  await click('3 条')
  assert.deepEqual(await readout(),['0.00693','0.01099','-0.00135'])
  await click('0, 0, 1, 1')
  assert.equal((await readout())[0],'0.00000')
  await visit(page,base+'/cases/curve.html')
  assert.deepEqual(await readout(),['7','8','-2'])
  await click('p = 13')
  await page.locator('.slider input').press('End')
  await click('p = 3')
  assert.equal(await page.locator('.slider input').inputValue(),'2')
  await click('p = 7')
  assert.deepEqual(await readout(),['7','8','0'])
  assert.equal(await page.locator('.sketch circle').count(),7)
  await page.locator('.VPNavBar .VPSwitchAppearance').first().click()
  await page.waitForSelector('html.dark')
  await page.locator('.VPNavBarSearch button').first().click()
  await page.locator('#localsearch-input').fill('低位补贴')
  await page.locator('a.result[href*="cases/output"]').first().click()
  await page.waitForURL('**/cases/output.html*')
  await page.waitForSelector('.copy-case .readout')
  assert.deepEqual(await readout(),['0.01099','0.00000','0.01099'])
  // A short swipe can update once before the browser cancels a pointer gesture.
  // Track the end position too, and ensure empty space still permits vertical scroll.
  const phone=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}})
  phone.on('pageerror',e=>errors.push([phone.url(),e.message]))
  await visit(phone,home)
  const touch=await phone.context().newCDPSession(phone)
  async function swipe(x,y,dx,dy) {
    for(let i=0;i<=9;i++) {
      const type=i===0?'touchStart':i===9?'touchEnd':'touchMove'
      await touch.send('Input.dispatchTouchEvent',{
        type, touchPoints: i===9?[]:[{x:x+i*dx/8,y:y+i*dy/8}]
      })
    }
    await phone.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
  }
  const dot=phone.locator('.cover-lab .handle')
  const start=await dot.boundingBox()
  await swipe(start.x+start.width/2,start.y+start.height/2,72,96)
  const end=await dot.boundingBox()
  assert.ok(Math.abs(end.y-start.y-96)<2 && Math.abs(end.x-start.x-72)<2,'touch drag ended early')
  assert.equal(await phone.evaluate(()=>scrollY),0)
  await phone.locator('.reset').tap()
  assert.equal(await phone.locator('.cover-meta strong').innerText(),'1.500')
  const grid=await phone.locator('.cover-lab .plane').boundingBox()
  await swipe(grid.x+15,grid.y+grid.height-26,0,-120)
  assert.ok(await phone.evaluate(()=>scrollY>10),'scroll on blank grid')
  await visit(phone,base+'/erh/carries.html#calculator')
  await phone.getByRole('button',{name:'只改最后一位'}).tap()
  assert.equal(await phone.locator('.carry .hot').innerText(),'-3')
  await visit(phone,base+'/erh/aperture.html#plot')
  await phone.getByRole('button',{name:'恰好 ¾'}).tap()
  assert.equal(await phone.locator('.aperture .readout .hot').innerText(),'0.75')
  await phone.close()
  assert.deepEqual(errors,[])
  console.log('Passed layout, links, glyphs, navigation, search, theme switch, mouse, touch, keyboard, four foundational experiments, four worked cases and four ERH demos.')
} finally {
  await browser?.close()
  server.closeAllConnections()
  server.close()
}

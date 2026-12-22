import { chromium } from 'playwright-core'
import { readFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

const {url:home, sha256} = JSON.parse(readFileSync('.vitepress/share/release.json', 'utf8'))
const chapter = slug => home + '?page=/' + slug + '.html'
const pages = readdirSync('.book',{recursive:true}).filter(p => p.endsWith('.md') && p !== 'index.md')
const errors = []
const browser = await chromium.launch(process.env.CHROME_BIN ?
  {executablePath:process.env.CHROME_BIN} : {channel:'chrome'})
function watch(tab) {
  tab.on('pageerror', e => errors.push(e.message))
  tab.on('console', m => { if (['warning','error'].includes(m.type())) errors.push(m.text().slice(0,180)) })
  tab.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()) })
  tab.on('request', r => {
    if (/^https?:/.test(r.url()) && r.url().split('?')[0] !== home) errors.push('Unexpected request ' + r.url())
  })
}
async function open(tab, url) {
  const res = await tab.goto(url)
  assert.equal(res.status(), 200)
  assert.equal(res.url(), url.split('#')[0])
  assert.equal(createHash('sha256').update(await res.body()).digest('hex'), sha256)
  await tab.waitForSelector('h1')
  await tab.evaluate(() => document.fonts.ready)
}
try {
  const tab = await browser.newPage({viewport:{width:1360,height:900}})
  watch(tab)
  await open(tab,home)
  assert.equal(await tab.locator('h1').innerText(), '算术张量几何')
  await tab.locator('.cover-lab .handle').press('ArrowDown')
  assert.notEqual(await tab.locator('.cover-meta strong').innerText(),'1.500')
  await tab.locator('.key a[href*="erh/guide.html"]').click()
  await tab.waitForURL(chapter('erh/guide'))
  await tab.waitForSelector('h2#review')
  for (const md of pages.sort()) {
    const slug = md.slice(0,-3)
    const target = chapter(slug)
    const link = tab.locator('.VPSidebar a[href$="/'+slug+'.html"]').first()
    assert.equal(await link.evaluate(a=>a.href),target)
    await link.click()
    await tab.waitForURL(target)
    const title = readFileSync('.book/'+md,'utf8').match(/^# (.+)$/m)[1]
    await tab.waitForFunction(heading => document.querySelector('h1')?.textContent.includes(heading), title)
    const formulas = await tab.locator('mjx-container').count()
    const count = (readFileSync('.vitepress/dist/'+slug+'.html','utf8').match(/<mjx-container/g)||[]).length
    assert.equal(formulas,count,slug)
  }
  await open(tab,chapter('erh/guide')+'#review')
  await tab.waitForFunction(() => {
    const y = document.getElementById('review')?.getBoundingClientRect().top
    return y > 68 && y < 220
  })
  await tab.locator('.VPNavBarSearch button').first().click()
  await tab.locator('#localsearch-input').fill('整数进位')
  await tab.locator('a.result[href*="erh/assembly"]').first().click()
  await tab.waitForURL(chapter('erh/assembly')+'*')
  await tab.waitForSelector('h2#subtract')
  await tab.reload()
  await tab.waitForSelector('h2#subtract')
  await tab.locator('.VPNavBarTitle a.title').click()
  await tab.waitForURL(home)
  await tab.waitForSelector('.cover-lab')
  const mobile = await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}})
  watch(mobile)
  await open(mobile,chapter('erh/carries')+'#calculator')
  await mobile.getByRole('button',{name:'只改最后一位'}).tap()
  assert.equal(await mobile.locator('.carry .hot').innerText(),'-3')
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  assert.deepEqual(errors,[])
  console.log('CML verified in Chrome:', pages.length+1, 'pages, search, deep links, reload, desktop and touch.')
  console.log(home)
} finally {
  await browser.close()
}

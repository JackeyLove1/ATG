import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

const settings = 'deploy/cml.local.json'
const origin = process.env.CML_VIEWER_ORIGIN ||
  (existsSync(settings) && JSON.parse(readFileSync(settings, 'utf8')).origin)
assert.ok(origin, 'Set CML_VIEWER_ORIGIN to your HTML preview service before publishing')
assert.ok(/^https?:$/.test(new URL(origin).protocol) && new URL(origin).origin === origin,
  'Use the viewer origin with no path, credentials or trailing slash')
const path = '.vitepress/share/ATG.html'
const receipt = '.vitepress/share/release.json'
const html = readFileSync(path)
const sha256 = createHash('sha256').update(html).digest('hex')
const previous = existsSync(receipt) ? JSON.parse(readFileSync(receipt, 'utf8')) : null
function viewer(link) {
  const url = new URL(link, origin)
  assert.equal(url.origin, origin)
  assert.ok(url.pathname.startsWith('/view/') && url.pathname.endsWith('.html'))
  return url.href
}
async function matches(url) {
  const res = await fetch(url, {redirect:'error', signal:AbortSignal.timeout(30000)})
  return res.ok && res.headers.get('content-type')?.includes('text/html') &&
    Buffer.from(await res.arrayBuffer()).equals(html)
}
if (previous?.sha256 === sha256 && new URL(previous.url).origin === origin && await matches(viewer(previous.url))) {
  console.log('Already published and verified', previous.url)
} else {
  // Same multipart form as the existing CML html-preview upload button.
  const body = new FormData()
  body.set('file', new Blob([html], {type:'text/html'}), 'ATG-' + sha256.slice(0,10) + '.html')
  const res = await fetch(origin + '/api/upload', {
    method:'POST', body, redirect:'error', signal:AbortSignal.timeout(60000)
  })
  if (!res.ok) throw new Error('CML upload failed, HTTP ' + res.status)
  const data = await res.json()
  const item = data.results?.[0]
  if (!item?.ok) throw new Error(item?.error || data.error || 'CML did not confirm upload')
  const url = viewer(item.view_url)
  writeFileSync(receipt, JSON.stringify({url, sha256}, null, 2) + '\n')
  console.log('Published',url)
  assert.ok(await matches(url), 'Downloaded page differs from the local HTML')
  console.log('Verified', html.length, 'bytes', sha256)
}

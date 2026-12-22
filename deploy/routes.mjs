// VitePress sees normal /erh/guide.html routes. The viewer always sees the
// same HTML file, with the requested page in its query and the native anchor.
const entry = window.location.pathname
const routes = new Set(window.__ATG_ROUTES__)
function shareURL(input) {
  const url = new URL(input, window.location.href)
  if (url.origin !== window.location.origin || !routes.has(url.pathname)) return input
  const query = url.pathname === '/' ? '' : '?page=' + url.pathname
  return entry + query + url.hash
}

// These two adapters are imported only by the bundled router. Do not
// override window.URL or window.history, which are used by the host page.
export class BookURL extends URL {
  constructor(input, base) {
    super(input, base)
    if (this.pathname !== entry) return
    const path = this.searchParams.get('page')
    this.pathname = routes.has(path) ? path : '/'
    this.search = ''
  }
}

export const bookHistory = {
  get state() { return window.history.state },
  pushState(state, title, url) { window.history.pushState(state, title, shareURL(url)) },
  replaceState(state, title, url) {
    if (url == null) window.history.replaceState(state, title)
    else window.history.replaceState(state, title, shareURL(url))
  }
}

// Copy link, open in a new tab and search results must all work, including
// anchors from static Markdown fragments inserted by Vue.
function adapt(link) {
  const href = link.getAttribute('href')
  if (!href?.startsWith('/') || href.startsWith('//')) return
  const shared = shareURL(href)
  if (shared !== href) link.setAttribute('href', shared)
}
new MutationObserver(records => {
  for (const record of records) {
    if (record.type === 'attributes' && record.target.tagName === 'A') adapt(record.target)
    for (const node of record.addedNodes) {
      if (node.nodeType !== 1) continue
      if (node.tagName === 'A') adapt(node)
      node.querySelectorAll('a[href]').forEach(adapt)
    }
  }
}).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] })

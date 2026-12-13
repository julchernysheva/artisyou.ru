const panel = document.querySelector('#glasPoems')
const [newer, older] = panel.querySelectorAll('button')
const source = 'https://raw.githubusercontent.com/julchernysheva/artisyou.ru/glas-feed/glas-feed.json'
let poems = []
let index = 0
let checkedAt = 0

function render() {
  const poem = poems[index]
  panel.querySelector('a').href = 'https://t.me/bogobot_updates/' + poem.id
  panel.querySelector('a').textContent = '"'+String(poem.id).padStart(3,'0')+'"'
  panel.querySelector('a').ariaLabel = 'Хокку '+poem.id+' в Telegram'
  const lines = poem.text.split('\n').map((line,i) => {
    const row = document.createElement('span')
    row.textContent = line
    if (i < 2) {
      const br = document.createElement('small')
      br.setAttribute('aria-hidden','true')
      br.textContent = ' <br>'
      row.append(br)
    }
    return row
  })
  panel.querySelector('p').replaceChildren(...lines)
  panel.querySelector('output').textContent = String(index+1).padStart(2,'0')+' / '+poems.length
  newer.disabled = poems.length < 2
  older.disabled = poems.length < 2
  panel.querySelector('.verse').hidden = false
}

newer.onclick = () => { index = (index + poems.length - 1) % poems.length; render() }
older.onclick = () => { index = (index + 1) % poems.length; render() }

async function read(url) {
  const response = await fetch(url, { credentials: 'omit', signal: AbortSignal.timeout(6000) })
  if (!response.ok) throw new Error('Feed unavailable')
  const rows = await response.json()
  if (!Array.isArray(rows) || !rows.length || !rows.every(row =>
    Number.isSafeInteger(row.id) && row.id > 0 && typeof row.text === 'string' &&
    row.text.length <= 500 && row.text.split('\n').length === 3
  )) throw new Error('Invalid poems')
  return rows
}

async function refresh() {
  if (!document.body.classList.contains('glas-open') || document.hidden ||
      Date.now() - checkedAt < 15 * 60 * 1000) return
  checkedAt = Date.now()
  try {
    const rows = await read(source)
    const previous = poems[index]?.id
    index = index ? Math.max(0, rows.findIndex(row => row.id === previous)) : 0
    poems = rows
    render()
  } catch {
    // An unavailable remote must never interrupt GLAS.
    checkedAt = Date.now() - 14 * 60 * 1000
  }
}

new MutationObserver(refresh).observe(document.body, { attributes: true, attributeFilter: ['class'] })
document.addEventListener('visibilitychange', refresh)
setInterval(refresh, 60000)
refresh()
panel.querySelector('.verse').hidden = true
read('./glas-feed.json').then(rows => {
  if (!poems.length) { poems = rows; render() }
}).catch(() => {}) // Keep the direct channel link available.

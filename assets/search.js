const input = document.getElementById('query')
const list = document.getElementById('matches')
const count = document.getElementById('count')
const sections = JSON.parse(document.getElementById('sections').textContent)
const link = document.getElementById('article-link')
const tokens = s => s.toLowerCase().match(/[\p{Letter}\p{Number}]+/gu) || []
function updateSearch() {
  const words = tokens(input.value)
  list.replaceChildren()
  link.hidden = words.length > 0
  count.textContent = ''
  if (!words.length) return
  for (const section of sections) {
    const haystack = (section.name + ' ' + section.body).toLowerCase()
    if (!words.every(word => haystack.includes(word))) continue
    const entry = document.createElement('div')
    entry.className = 'result'
    const a = document.createElement('a')
    a.href = link.querySelector('a').href + '#' + section.id
    a.textContent = section.name
    const text = document.createElement('p')
    const first = section.body.toLowerCase().search(new RegExp(words.join('|')))
    const start = first > 65 ? section.body.lastIndexOf(' ',first - 38) + 1 : 0
    const sample = (start ? '…' : '') + section.body.slice(start,start+180).trim() +
      (section.body.length > start+180 ? '…' : '')
    const parts = sample.split(new RegExp('('+words.join('|')+')','ig'))
    parts.forEach((part,i)=>{
      if (i%2===0) text.append(part)
      else {const mark=document.createElement('mark');mark.textContent=part;text.append(mark)}
    })
    entry.append(a,text)
    list.append(entry)
  }
  const n = list.childElementCount
  count.textContent = n ? n + (n===1 ? ' result' : ' results') : 'No matches. Try “DDIM”, “flow matching” or “Langevin”.'
}
input.addEventListener('input', updateSearch)
input.value = new URLSearchParams(location.search).get('q') || ''
updateSearch()

import solve from './solution.js'

const getAllElementIds = htmlString => {
  const parser = new DOMParser()
  const doc = parser.parseFromString(htmlString, 'text/html')
  const elementsWithIds = doc.querySelectorAll('[id]')
  const ids = Array.from(elementsWithIds).map(el => el.id)
  return ids
}

async function app() {
  const res = await fetch('config.json')
  const data = await res.json()

  const style = document.createElement('style')
  style.innerHTML = data.css_rules.join('\n')
  document.head.appendChild(style)
  document.body.innerHTML = data.html_tree

  const button = document.querySelector('button')
  button.addEventListener('click', () => {
    const ids = getAllElementIds(data.html_tree)
    for (const id of ids) {
      const element = document.getElementById(id)
      data.target_id = id
      const result = solve(data)
      if (result) {
        const styles = result.applied_styles?.join(';')
        element.setAttribute('style', styles)
      }
    }
  })
}

window.addEventListener('DOMContentLoaded', app)

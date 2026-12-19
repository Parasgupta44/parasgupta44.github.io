// custom typefaces
import 'typeface-montserrat'
import 'typeface-merriweather'

import './src/styles/blog-extras.css'

// Add a "Copy" button to every code block (gatsby-remark-prismjs output).
const addCopyButtons = () => {
  document.querySelectorAll('.gatsby-highlight').forEach(block => {
    if (block.querySelector('.copy-code-button')) return
    const pre = block.querySelector('pre')
    if (!pre) return

    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'copy-code-button'
    button.textContent = 'Copy'
    button.setAttribute('aria-label', 'Copy code to clipboard')

    button.addEventListener('click', () => {
      const done = text => {
        button.textContent = text
        setTimeout(() => (button.textContent = 'Copy'), 1500)
      }
      if (!navigator.clipboard) return done('Failed')
      navigator.clipboard
        .writeText(pre.innerText)
        .then(() => done('Copied!'))
        .catch(() => done('Failed'))
    })

    block.appendChild(button)
  })
}

export const onRouteUpdate = () => {
  addCopyButtons()
}

// Local remark plugin: gives every markdown heading a GitHub-style id
// ("Singleton Pattern" -> "singleton-pattern") and appends a "#" link to it,
// so sections can be linked to and in-post tables of contents work.

const headingText = node =>
  (node.children || [])
    .map(child =>
      child.type === 'text' || child.type === 'inlineCode'
        ? child.value
        : headingText(child)
    )
    .join('')

const slugify = text =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-')

const walk = (node, visit) => {
  visit(node)
  ;(node.children || []).forEach(child => walk(child, visit))
}

module.exports = ({ markdownAST }) => {
  const used = {}

  walk(markdownAST, node => {
    if (node.type !== 'heading') return

    const base = slugify(headingText(node)) || 'section'
    const count = used[base] || 0
    used[base] = count + 1
    const id = count ? `${base}-${count}` : base

    node.data = node.data || {}
    node.data.hProperties = { ...(node.data.hProperties || {}), id }

    node.children.push({
      type: 'link',
      url: `#${id}`,
      title: null,
      children: [{ type: 'text', value: '#' }],
      data: {
        hProperties: {
          className: ['heading-anchor'],
          'aria-label': `Link to this section`,
        },
      },
    })
  })

  return markdownAST
}

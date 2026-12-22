// Shared by gatsby-node.js (Node) and page templates (browser).
// Frontmatter stores categories as comma-separated strings, e.g.
// categories: ['neo4j, virtual machine, graph, APOC'] -> 4 categories.

const splitCategories = raw =>
  [
    ...new Set(
      (Array.isArray(raw) ? raw : raw ? [raw] : [])
        .join(',')
        .split(',')
        .map(name => name.trim())
        .filter(Boolean)
    ),
  ]

const categorySlug = name =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')

const categoryPath = name => `/category/${categorySlug(name)}/`

module.exports = { splitCategories, categorySlug, categoryPath }

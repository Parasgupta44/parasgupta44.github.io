const path = require(`path`)
const { createFilePath } = require(`gatsby-source-filesystem`)
const {
  splitCategories,
  categorySlug,
  categoryPath,
} = require(`./src/utils/categories`)

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions

  const blogPost = path.resolve(`./src/templates/blog-post.js`)
  const result = await graphql(
    `
      {
        allMarkdownRemark(
          sort: { fields: [frontmatter___date], order: DESC }
          limit: 1000
        ) {
          edges {
            node {
              fields {
                slug
                categories
              }
              frontmatter {
                title
              }
            }
          }
        }
      }
    `
  )

  if (result.errors) {
    throw result.errors
  }

  // Create blog posts pages.
  const posts = result.data.allMarkdownRemark.edges

  posts.forEach((post, index) => {
    const previous = index === posts.length - 1 ? null : posts[index + 1].node
    const next = index === 0 ? null : posts[index - 1].node

    createPage({
      path: post.node.fields.slug,
      component: blogPost,
      context: {
        slug: post.node.fields.slug,
        previous,
        next,
      },
    })
  })

  // Create one page per category: /category/<slug>/
  // Names that differ only in case/punctuation share a page.
  const categoryTemplate = path.resolve(`./src/templates/category.js`)
  const categories = new Map()
  posts.forEach(({ node }) => {
    ;(node.fields.categories || []).forEach(name => {
      const slug = categorySlug(name)
      if (!categories.has(slug)) categories.set(slug, { name, names: [] })
      const entry = categories.get(slug)
      if (!entry.names.includes(name)) entry.names.push(name)
    })
  })

  categories.forEach(({ name, names }) => {
    createPage({
      path: categoryPath(name),
      component: categoryTemplate,
      context: { category: name, names },
    })
  })
}

exports.onCreateNode = ({ node, actions, getNode }) => {
  const { createNodeField } = actions

  if (node.internal.type === `MarkdownRemark`) {
    const value = createFilePath({ node, getNode })
    createNodeField({
      name: `slug`,
      node,
      value,
    })
    createNodeField({
      name: `categories`,
      node,
      value: splitCategories(node.frontmatter && node.frontmatter.categories),
    })
  }
}

exports.onCreateWebpackConfig = ({ stage, loaders, actions }) => {
  if (stage === 'build-html' || stage === 'develop-html') {
    actions.setWebpackConfig({
      module: {
        rules: [
          {
            test: /react-p5/,
            use: loaders.null(),
          },
        ],
      },
    })
  }
}

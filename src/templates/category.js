import React from 'react'
import { Link, graphql } from 'gatsby'

import Bio from '../components/blog-components/bio'
import Layout from '../components/blog-components/layout'
import SEO from '../components/blog-components/seo'
import ThemeProvider from '../components/blog-components/ThemeProvider'
import { rhythm } from '../utils/typography'

const CategoryTemplate = ({ data, pageContext, location }) => {
  const siteTitle = data.site.siteMetadata.title
  const posts = data.allMarkdownRemark.edges
  const { category } = pageContext
  const count = posts.length

  return (
    <ThemeProvider>
      <section css={{ height: '100%', minHeight: '100vh' }}>
        <Layout location={location} title={siteTitle}>
          <SEO
            title={`Posts in "${category}"`}
            description={`Paras Gupta's blog posts about ${category}.`}
          />
          <Bio />
          <h3 css={{ marginTop: 0 }}>
            {count} {count === 1 ? 'post' : 'posts'} in “{category}”
          </h3>
          {posts.map(({ node }) => {
            const title = node.frontmatter.title || node.fields.slug
            return (
              <article key={node.fields.slug}>
                <header>
                  <h2 css={{ marginBottom: rhythm(1 / 4) }}>
                    <Link
                      style={{
                        boxShadow: `none`,
                        color: '#ed097b',
                        fontFamily: `Montserrat, sans-serif`,
                      }}
                      to={node.fields.slug}
                    >
                      {title}
                    </Link>
                  </h2>
                  <small>{node.frontmatter.date}. &nbsp;</small>
                  <p style={{ display: `inline` }}>
                    <b>
                      <small> ☕ {node.timeToRead} min read</small>
                    </b>
                  </p>
                </header>
                <section>
                  <p
                    css={{ marginBottom: rhythm(1.5) }}
                    dangerouslySetInnerHTML={{
                      __html: node.frontmatter.description || node.excerpt,
                    }}
                  />
                </section>
              </article>
            )
          })}
          <p>
            <Link to="/blogIndex/">← All posts</Link>
          </p>
        </Layout>
      </section>
    </ThemeProvider>
  )
}

export default CategoryTemplate

export const pageQuery = graphql`
  query PostsByCategory($names: [String]) {
    site {
      siteMetadata {
        title
      }
    }
    allMarkdownRemark(
      filter: { fields: { categories: { in: $names } } }
      sort: { fields: [frontmatter___date], order: DESC }
    ) {
      edges {
        node {
          excerpt
          fields {
            slug
          }
          frontmatter {
            date(formatString: "MMMM DD, YYYY")
            title
            description
          }
          timeToRead
        }
      }
    }
  }
`

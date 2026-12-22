import React, { useEffect, useRef } from 'react'
import { Link, graphql } from 'gatsby'

import Bio from '../components/blog-components/bio'
import Layout from '../components/blog-components/layout'
import SEO from '../components/blog-components/seo'
import { rhythm, scale } from '../utils/typography'
import ThemeProvider from '../components/blog-components/ThemeProvider'
import ThemeContext from '../components/blog-components/ThemeContext'
import { getTheme } from '../utils/theme'
import { categoryPath } from '../utils/categories'

// Table of contents built from the rendered post's own headings (h2–h4),
// so the links always match the ids on the page. Shown only on posts
// with at least TOC_MIN_HEADINGS sections.
const TOC_MIN_HEADINGS = 4

const stripTags = html =>
  html
    .replace(/<a[^>]*class="heading-anchor"[^>]*>[\s\S]*?<\/a>/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .trim()

const getTocEntries = html => {
  const entries = []
  const re = /<h([2-4]) id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g
  let match
  while ((match = re.exec(html))) {
    entries.push({ level: Number(match[1]), id: match[2], text: stripTags(match[3]) })
  }
  return entries
}

const TableOfContents = ({ html }) => {
  const entries = getTocEntries(html)
  if (entries.length < TOC_MIN_HEADINGS) return null
  const topLevel = Math.min(...entries.map(entry => entry.level))

  return (
    <nav className="post-toc" aria-label="Table of contents">
      <strong>Contents</strong>
      <ul>
        {entries.map(entry => (
          <li
            key={entry.id}
            style={{ marginLeft: `${(entry.level - topLevel) * 1.25}em` }}
          >
            <a href={`#${entry.id}`}>{entry.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

// Thin bar at the top of the page that fills as you scroll through a post.
const ReadingProgress = () => {
  const bar = useRef(null)

  useEffect(() => {
    let frame = null
    const update = () => {
      frame = null
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0
      if (bar.current) {
        bar.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`
      }
    }
    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={bar} className="reading-progress" aria-hidden="true" />
}

const BlogPostTemplate = ({ data, pageContext, location }) => {
  const post = data.markdownRemark
  const siteTitle = data.site.siteMetadata.title
  const { previous, next } = pageContext

  return (
    <ThemeProvider>
      <ReadingProgress />
      <section css={{ height: '100%', minHeight: '100vh' }}>
        <ThemeContext.Consumer>
          {({ theme }) => (
            <Layout location={location} title={siteTitle}>
              <SEO
                title={post.frontmatter.title}
                description={post.frontmatter.description || post.excerpt}
              />
              <article>
                <header>
                  <h1
                    style={{
                      marginTop: rhythm(1),
                      marginBottom: 0,
                    }}
                  >
                    {post.frontmatter.title}
                  </h1>
                  <p
                    style={{
                      ...scale(-1 / 5),
                      display: `inline`,
                      marginBottom: rhythm(1),
                    }}
                  >
                    {post.frontmatter.date}. &nbsp;
                  </p>
                  <p
                    style={{
                      ...scale(-1 / 5),
                      display: `block`,
                      marginBottom: rhythm(1),
                      fontWeight: 'bold',
                    }}
                  >
                    {post.timeToRead} min read ☕
                  </p>
                  {post.fields.categories.length > 0 && (
                    <p
                      className="post-categories"
                      style={{ ...scale(-1 / 5), marginBottom: rhythm(1) }}
                    >
                      {post.fields.categories.map(name => (
                        <Link key={name} to={categoryPath(name)}>
                          #{name}
                        </Link>
                      ))}
                    </p>
                  )}
                </header>
                <TableOfContents html={post.html} />
                <div
                  css={{
                    a: {
                      boxShadow: '0 0 0 0 currentColor',
                      borderBottomColor: getTheme(theme).color,
                      '&:hover, &:focus': {
                        borderBottomStyle: 'solid',
                        borderBottomColor: getTheme(theme).color,
                      },
                    },
                  }}
                  dangerouslySetInnerHTML={{ __html: post.html }}
                />
                <hr
                  style={{
                    borderBottom: `1px solid ${getTheme(theme).borderColor}`,
                    height: 0,
                    marginBottom: rhythm(1),
                  }}
                />
                <footer>
                  <Bio />
                </footer>
              </article>

              <nav>
                <ul
                  style={{
                    display: `flex`,
                    flexWrap: `wrap`,
                    justifyContent: `space-between`,
                    listStyle: `none`,
                    padding: 0,
                  }}
                >
                  <li>
                    {previous && (
                      <Link to={previous.fields.slug} rel="prev">
                        ← {previous.frontmatter.title}
                      </Link>
                    )}
                  </li>
                  <li>
                    {next && (
                      <Link to={next.fields.slug} rel="next">
                        {next.frontmatter.title} →
                      </Link>
                    )}
                  </li>
                </ul>
              </nav>
            </Layout>
          )}
        </ThemeContext.Consumer>
      </section>
    </ThemeProvider>
  )
}

export default BlogPostTemplate

export const pageQuery = graphql`
  query BlogPostBySlug($slug: String!) {
    site {
      siteMetadata {
        title
      }
    }
    markdownRemark(fields: { slug: { eq: $slug } }) {
      id
      excerpt(pruneLength: 160)
      html
      fields {
        categories
      }
      frontmatter {
        title
        date(formatString: "MMMM DD, YYYY")
        description
        categories
      }
      timeToRead
    }
  }
`

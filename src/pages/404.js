import React from 'react'
import { Link, withPrefix } from 'gatsby'

import Layout from '../components/blog-components/layout'
import SEO from '../components/blog-components/seo'
import ThemeProvider from '../components/blog-components/ThemeProvider'

const NotFoundPage = ({ location }) => (
  <ThemeProvider>
    <section css={{ height: '100%', minHeight: '100vh' }}>
      <Layout location={location}>
        <SEO title="Page Not Found" />
        <h1 css={{ textAlign: 'center', marginTop: 0 }}>404 Page Not Found</h1>
        <div css={{ width: 150, margin: '0 auto' }}>
          <img src={withPrefix('/images/ufo-and-cow.svg')} alt="UFO and cow" />
        </div>
        <p css={{ textAlign: 'center' }}>
          Wanderer, looks like you've followed a broken link or entered a URL
          that doesn't exist on this site yet.
        </p>
        <p css={{ textAlign: 'center' }}>
          <Link to="/">Go home</Link> or <Link to="/blogIndex/">read the blog</Link>.
        </p>
      </Layout>
    </section>
  </ThemeProvider>
)

export default NotFoundPage

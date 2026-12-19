import React, { useContext } from 'react'
import { Link } from 'gatsby'
import { FiSun, FiMoon } from 'react-icons/fi'
import {
  FaTwitter,
  FaLinkedin,
  FaGithub,
  FaHome,
  FaGoodreadsG,
} from 'react-icons/fa'

import { rhythm } from './../../utils/typography'

import ThemeContext from './ThemeContext'
import Button from './Button'
import {
  BACKGROUND_TRANSITION_TIME,
  EASE_IN_OUT_TRANSITION,
  getTheme,
} from '../../utils/theme'
const config = require('../../../data/siteConfig')

const Layout = ({ location, title, children }) => {
  const rootPath = `${__PATH_PREFIX__}/blogIndex`
  const rootPathSlash = `${__PATH_PREFIX__}/blogIndex/`
  const root = `${__PATH_PREFIX__}/`
  // const rootSlash = `${__PATH_PREFIX__}/blogIndex/`
  let header
  let headerSupport
  const { theme, toggleTheme } = useContext(ThemeContext)
  const { color, background, secondary } = getTheme(theme)
  const darkTheme = getTheme('dark')

  if (location.pathname === rootPath || location.pathname === rootPathSlash) {
    header = (
      <h1
        style={{
          fontFamily: `Montserrat, sans-serif`,
          marginTop: 0,
        }}
      >
        <Link
          style={{
            boxShadow: `none`,
            color: `inherit`,
          }}
          to={`/blogIndex/`}
        >
          {/* {title} */}
          Something weird!
        </Link>
      </h1>
    )
  } else {
    header = (
      <h2
        style={{
          fontFamily: `Montserrat, sans-serif`,
          marginTop: 0,
        }}
      >
        <Link
          style={{
            boxShadow: `none`,
            color: `inherit`,
          }}
          to={`/blogIndex/`}
        >
          {/* {title} */}
          Something weird!
        </Link>
      </h2>
    )
  }

  if (location.pathname === root) {
    headerSupport = (
      <Link
        style={{
          boxShadow: `none`,
          color: `inherit`,
        }}
        to={`/`}
      >
        You there?
      </Link>
    )
  } else {
    headerSupport = (
      <Link
        style={{
          boxShadow: `none`,
          color: `inherit`,
        }}
        to={`/`}
      >
        Back to home!
      </Link>
    )
  }

  return (
    <div
      css={{
        marginLeft: `auto`,
        marginRight: `auto`,
        maxWidth: rhythm(24),
        padding: `${rhythm(1.5)} ${rhythm(3 / 4)}`,
        a: {
          color: 'inherit',
          textDecoration: 'none',
          transition: `border-color ${EASE_IN_OUT_TRANSITION}`,
          borderBottom: `1px dashed transparent`,
          '&:hover, &:focus': {
            borderBottomColor: color,
          },
        },
        blockquote: {
          color: secondary,
          borderColor: secondary,
        },
      }}
    >
      <h6
        style={{
          fontFamily: `Montserrat, sans-serif`,
          marginTop: 0,
        }}
      >
        {/* <Link
          style={{
            boxShadow: `none`,
            color: `inherit`,
          }}
          to={`/`}
        >
          Back to home!
        </Link> */}
        {headerSupport}
      </h6>
      <header
        css={{
          display: 'flex',
          flexDirection: location.pathname === rootPath ? 'row' : 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {header}

        <Button
          aria-label="Light and dark mode switch"
          circular
          onClick={toggleTheme}
          className="container"
          style={{
            background,
            transitionDuration: '0s',
            // delay background-color transition for nicer animation
            transitionDelay:
              theme === 'dark' ? '0s' : BACKGROUND_TRANSITION_TIME,
            transitionProperty: 'background-color, color',
          }}
        >
          {theme === 'light' ? <FiSun /> : <FiMoon />}
          <div
            className={theme}
            css={{
              position: 'absolute',
              background: darkTheme.background,
              borderRadius: '50%',
              width: 32,
              height: 32,
              zIndex: -1,
              transition: `transform ${BACKGROUND_TRANSITION_TIME} ease`,
              '&.dark': {
                transform: 'scale(150)',
              },
            }}
          />
        </Button>
      </header>
      <main>{children}</main>
      <footer>
        <div style={{ float: 'left' }}>
          © {new Date().getFullYear()}
          {` `}
        </div>
        <div style={{ float: 'right' }}>
          <Link to="/" aria-label="Home" style={{ boxShadow: '0 0 0 0 currentColor' }}>
            <FaHome />
          </Link>
          {` `}
          <a
            style={{ boxShadow: '0 0 0 0 currentColor' }}
            href={config.social.linkedin}
            aria-label="LinkedIn"
            rel="noopener noreferrer"
            target="_blank"
          >
            <FaLinkedin />
          </a>
          {` `}
          <a
            style={{ boxShadow: '0 0 0 0 currentColor' }}
            href={config.social.github}
            aria-label="GitHub"
            rel="noopener noreferrer"
            target="_blank"
          >
            <FaGithub />
          </a>
          {` `}
          <a
            style={{ boxShadow: '0 0 0 0 currentColor' }}
            href={config.social.twitter}
            aria-label="Twitter"
            rel="noopener noreferrer"
            target="_blank"
          >
            <FaTwitter />
          </a>
          {` `}
          <a
            style={{ boxShadow: '0 0 0 0 currentColor' }}
            href="https://www.goodreads.com/user/show/121912597-paras-gupta"
            aria-label="Goodreads"
            rel="noopener noreferrer"
            target="_blank"
          >
            <FaGoodreadsG />
          </a>
        </div>
      </footer>
    </div>
  )
}

export default Layout

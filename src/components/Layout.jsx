import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'
import ChatWidget from './ChatWidget'
import ScrollToTop from './ScrollToTop'

function Layout() {
  return (
    <div className="site">
      <ScrollToTop />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="site__main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  )
}

export default Layout

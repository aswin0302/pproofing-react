import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Resets scroll position on route change (skipped when navigating to a #hash).
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

export default ScrollToTop

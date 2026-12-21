import { useEffect } from 'react'

/**
 * Sets the document title and meta description for a page and restores the
 * defaults when the page unmounts. Writes to the single existing <title> and
 * <meta name="description"> so there are never duplicate or conflicting tags.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    let meta = document.querySelector('meta[name="description"]')
    const created = !meta
    if (created) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    const previousDescription = meta.getAttribute('content')
    meta.setAttribute('content', description)

    return () => {
      document.title = previousTitle
      if (created) meta.remove()
      else meta.setAttribute('content', previousDescription ?? '')
    }
  }, [title, description])
}

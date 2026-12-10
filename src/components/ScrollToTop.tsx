import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// When the page changes (for example Home -> KALAM), start at the top of the new page.
// Links with a #section are left alone so they can scroll to that section.
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

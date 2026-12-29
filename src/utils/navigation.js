const siteBase = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`

export function siteUrl(path = '') {
  return `${siteBase}${path.replace(/^\/+/, '')}`
}

export function articleUrl(slug) {
  return siteUrl(`blog/${slug}`)
}

export function navigateTo(url) {
  const destination = new URL(url, window.location.href)
  const current = new URL(window.location.href)
  if (destination.origin !== current.origin) return false

  window.history.pushState(null, '', destination.href)

  if (destination.pathname !== current.pathname || destination.search !== current.search) {
    window.dispatchEvent(new Event('app:navigate'))
    if (destination.hash) {
      requestAnimationFrame(() => {
        const target = document.getElementById(decodeURIComponent(destination.hash.slice(1)))
        target?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  } else if (destination.hash) {
    const target = document.getElementById(decodeURIComponent(destination.hash.slice(1)))
    target?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return true
}

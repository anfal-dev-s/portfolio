import { navigateTo } from '../utils/navigation'

export default function RouteLink({ to, onClick, target, download, ...props }) {
  const handleClick = event => {
    onClick?.(event)
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      target ||
      download
    ) return

    const destination = new URL(to, window.location.href)
    if (destination.origin !== window.location.origin) return

    event.preventDefault()
    navigateTo(destination.href)
  }

  return <a href={to} target={target} download={download} onClick={handleClick} {...props} />
}

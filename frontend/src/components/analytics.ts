export const GA_MEASUREMENT_ID = 'G-37DSEZBTTW'
export const CONSENT_STORAGE_KEY = 'andersondom-consent-v1'

type AnalyticsParams = Record<string, string | number | boolean>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

function cleanUrl(value: string) {
  try {
    const url = new URL(value, window.location.href)
    return `${url.origin}${url.pathname}`
  } catch {
    return value.split(/[?#]/)[0]
  }
}

function pageLocation() {
  return `${window.location.origin}${window.location.pathname}`
}

function linkOrigin(link: HTMLAnchorElement) {
  const explicit = link.dataset.analyticsOrigin
  if (explicit) return explicit

  const section = link.closest<HTMLElement>('[data-analytics-section], section[id], header, footer, main')
  if (section?.dataset.analyticsSection) return section.dataset.analyticsSection
  if (section?.id) return section.id
  if (section?.tagName === 'HEADER') return 'cabecalho'
  if (section?.tagName === 'FOOTER') return 'rodape'
  if (section?.className && typeof section.className === 'string') {
    const className = section.className.split(/\s+/).find(Boolean)
    if (className) return className
  }
  return window.location.pathname || 'pagina'
}

export function trackEvent(name: string, params: AnalyticsParams = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', name, {
    page_location: pageLocation(),
    transport_type: 'beacon',
    ...params,
  })
}

export function trackPageView(path: string) {
  trackEvent('page_view', {
    page_location: `${window.location.origin}${path}`,
    page_path: path,
    page_title: document.title,
  })
}

export function handleAnalyticsClick(event: MouseEvent) {
  const target = event.target instanceof Element ? event.target : null
  const link = target?.closest<HTMLAnchorElement>('a[href]')
  if (!link) return

  let url: URL
  try {
    url = new URL(link.href, window.location.href)
  } catch {
    return
  }

  const isWhatsApp = url.hostname === 'wa.me' || url.hostname === 'api.whatsapp.com' || url.hostname.endsWith('.whatsapp.com')
  const isDiagnostic = url.hostname === 'diagnostico.andersondom.com'
  if (!isWhatsApp && !isDiagnostic) return

  trackEvent(isWhatsApp ? 'clique_whatsapp' : 'clique_diagnostico', {
    link_url: cleanUrl(url.href),
    link_text: (link.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 80),
    origem: linkOrigin(link),
  })
}

let trackingInstalled = false

export function installAnalyticsTracking() {
  if (trackingInstalled || typeof document === 'undefined') return
  document.addEventListener('click', handleAnalyticsClick, { capture: true })
  trackingInstalled = true
}

export function updateConsent(granted: boolean) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  const value = granted ? 'granted' : 'denied'
  window.gtag('consent', 'update', {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  })
}

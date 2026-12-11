import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CONSENT_STORAGE_KEY, installAnalyticsTracking, trackPageView, updateConsent } from './analytics'

export function Analytics() {
  const location = useLocation()
  const firstPage = useRef(true)
  const [showConsent, setShowConsent] = useState(false)

  useEffect(() => {
    installAnalyticsTracking()
    try {
      const choice = window.localStorage.getItem(CONSENT_STORAGE_KEY)
      if (choice === 'accepted') updateConsent(true)
      else if (choice === 'refused') updateConsent(false)
      else setShowConsent(true)
    } catch {
      setShowConsent(true)
    }
  }, [])

  useEffect(() => {
    if (firstPage.current) {
      firstPage.current = false
      return
    }
    trackPageView(location.pathname)
  }, [location.pathname])

  const choose = (accepted: boolean) => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, accepted ? 'accepted' : 'refused')
    } catch {
      // A escolha continua válida nesta sessão mesmo sem armazenamento local.
    }
    updateConsent(accepted)
    setShowConsent(false)
  }

  if (!showConsent) return null

  return (
    <aside className="consent-banner" aria-label="Preferências de cookies">
      <p>
        Usamos cookies de medição e publicidade para entender acessos e melhorar o site. Você pode aceitar ou recusar. Saiba mais na{' '}
        <Link to="/privacidade">política de privacidade</Link>.
      </p>
      <div className="consent-actions">
        <button type="button" className="consent-refuse" onClick={() => choose(false)}>Recusar</button>
        <button type="button" className="consent-accept" onClick={() => choose(true)}>Aceitar</button>
      </div>
    </aside>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Icon } from './Icon'

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={`brand${footer ? ' footer-brand' : ''}`} to="/" aria-label="Anderson Domingos — página inicial">
      <span className="brand-mark" aria-hidden="true">ad<span>.</span></span>
      <span className="brand-name">anderson<span>domingos</span>{!footer && <small>TECNOLOGIA &amp; NEGÓCIOS</small>}</span>
    </Link>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.key])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const closeOnOutside = (event: MouseEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('click', closeOnOutside)
    document.body.classList.add('menu-is-open')
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('click', closeOnOutside)
      document.body.classList.remove('menu-is-open')
    }
  }, [open])

  return (
    <header ref={header} className="site-header" data-enhanced="true" data-open={open || undefined}>
      <div className="container header-inner">
        <Brand />
        <button ref={toggle} className="menu-toggle" type="button" aria-controls="primary-nav" aria-expanded={open} aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen((value) => !value)}>
          <span /><span />
        </button>
        <nav id="primary-nav" className="primary-nav" aria-label="Navegação principal">
          <ul className="nav-list">
            <li><NavLink to="/" end>Início</NavLink></li>
            <li><Link to="/#servicos">Serviços</Link></li>
            <li><Link to="/#resultados">Resultados</Link></li>
            <li><Link to="/#portfolio">Portfólio</Link></li>
            <li><NavLink to="/sobre">Sobre</NavLink></li>
            <li><NavLink to="/blog">Blog</NavLink></li>
          </ul>
          <Link className="button button-small" to="/contato">Vamos conversar <Icon name="diagonal" /></Link>
        </nav>
      </div>
    </header>
  )
}

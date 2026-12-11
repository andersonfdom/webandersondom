import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { Seo } from '../components/Seo'
import { site, whatsappUrl } from '../components/Footer'

export function NotFoundPage() {
  return (
    <main id="main">
      <Seo title="Página não encontrada" path="/404" noindex />
      <section className="container empty-state not-found"><span className="eyebrow">ERRO 404</span><h1>Esse caminho não<br />levou a uma página.</h1><p>Mas você não precisa ficar perdido: volte ao início ou fale direto comigo.</p><div className="hero-actions"><Link className="button" to="/">Voltar para o início <Icon name="arrow" /></Link><a className="button button-whatsapp" href={whatsappUrl('Olá, Anderson! Vim pelo site e quero conversar sobre um projeto.')} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Chamar no WhatsApp</a><a className="text-link" href={site.diagnosticUrl}>Fazer diagnóstico gratuito</a><Link className="text-link" to="/blog">Explorar o blog</Link></div></section>
    </main>
  )
}

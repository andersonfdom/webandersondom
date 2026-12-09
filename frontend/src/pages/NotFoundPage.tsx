import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { Seo } from '../components/Seo'

export function NotFoundPage() {
  return (
    <main id="main">
      <Seo title="Página não encontrada" path="/404" noindex />
      <section className="container empty-state not-found"><span className="eyebrow">ERRO 404</span><h1>Esse caminho não<br />levou a uma página.</h1><p>Mas a próxima boa ideia pode estar logo ali.</p><div className="hero-actions"><Link className="button" to="/">Voltar para o início <Icon name="arrow" /></Link><Link className="text-link" to="/blog">Explorar o blog</Link></div></section>
    </main>
  )
}

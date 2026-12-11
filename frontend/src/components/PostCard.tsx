import { Link } from 'react-router-dom'
import { Icon } from './Icon'
import { site, whatsappUrl } from './Footer'

export function PostArt({ category }: { category: string }) {
  const variant = category === 'Integrações' ? 'connect' : category === 'Performance' ? 'chart' : 'code'
  return (
    <div className={`post-art art-${variant}`} aria-hidden="true">
      <span className="art-label">ANDERSON DOMINGOS / INSIGHTS</span>
      <div className="art-diagram">
        {variant === 'connect' ? (
          <><span className="diagram-box">CRM</span><span className="diagram-line" /><span className="diagram-hub"><Icon name="connect" /></span><span className="diagram-line" /><span className="diagram-box">ERP</span></>
        ) : variant === 'chart' ? (
          <><div className="art-bars"><i /><i /><i /><i /><i /><i /><i /></div><span className="art-trend"><Icon name="chart" /></span></>
        ) : (
          <><div className="art-window"><span className="window-dots"><i /><i /><i /></span><span className="code-line" /><span className="code-line short" /><span className="code-line medium" /></div><span className="art-code">&lt;/&gt;</span></>
        )}
      </div>
      <span className="art-topic">{category}</span><Icon name="diagonal" />
    </div>
  )
}

type ArticleSummary = {
  id: string
  slug: string
  title: string
  excerpt: string
  category: string
  categorySlug: string
  date: string
  readingTime: number
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`))
}

export function PostCard({ article }: { article: ArticleSummary }) {
  return (
    <article className="post-card">
      <Link className="post-cover" to={`/blog/${article.slug}`} aria-label={`Ler: ${article.title}`}><PostArt category={article.category} /></Link>
      <div className="post-card-body">
        <div className="post-meta"><span>{article.category}</span><span>{article.readingTime} min de leitura</span></div>
        <h3><Link to={`/blog/${article.slug}`}>{article.title}</Link></h3>
        <p>{article.excerpt}</p>
        <Link className="text-link" to={`/blog/${article.slug}`}>Ler artigo <span className="screen-reader-text">: {article.title}</span><Icon name="arrow" /></Link>
      </div>
    </article>
  )
}

export function AuthorBox() {
  return (
    <div className="author-box">
      <img src={site.photo} width="72" height="72" alt="Anderson Domingos, autor do artigo" loading="lazy" decoding="async" />
      <div><strong>Escrito por Anderson Domingos</strong><p>Engenheiro de software sênior. Mais de 12 anos conectando tecnologia aos desafios de negócio.</p><span className="author-links"><Link className="text-link" to="/sobre">Conheça minha trajetória <Icon name="arrow" /></Link><a className="text-link" href={whatsappUrl('Olá, Anderson! Li um artigo seu e quero conversar sobre minha empresa.')} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp <Icon name="arrow" /></a></span></div>
    </div>
  )
}

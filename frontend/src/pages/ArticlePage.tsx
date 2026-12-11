import { Link, useParams } from 'react-router-dom'
import { AuthorBox, formatDate, PostArt } from '../components/PostCard'
import { RichContent } from '../components/RichContent'
import { Seo } from '../components/Seo'
import { CallToAction, site, whatsappUrl } from '../components/Footer'
import { Icon } from '../components/Icon'
import { NotFoundPage } from './NotFoundPage'
import articles from '../data/articles.json'

export function ArticlePage() {
  const { slug } = useParams()
  const article = articles.find((item) => item.slug === slug)
  if (!article) return <NotFoundPage />
  const path = `/blog/${article.slug}`
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.date,
    author: { '@type': 'Person', name: 'Anderson Fernando Domingos', url: `${site.url}/sobre` },
    publisher: { '@type': 'Person', name: 'Anderson Domingos', url: site.url },
    mainEntityOfPage: `${site.url}${path}`,
    image: `${site.url}${site.photo}`,
  }

  return (
    <main id="main">
      <Seo title={article.title} description={article.excerpt} path={path} type="article" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <article className="single-article">
        <header className="article-header container">
          <Link className="back-link" to="/blog">← Voltar para o blog</Link><span className="eyebrow">{article.category}</span><h1>{article.title}</h1><p className="article-excerpt">{article.excerpt}</p>
          <div className="article-byline"><img src={site.photo} width="44" height="44" alt="Anderson Domingos, autor do artigo" loading="lazy" decoding="async" /><div><Link to="/sobre">Anderson Domingos</Link><span><time dateTime={article.date}>{formatDate(article.date)}</time> · {article.readingTime} min de leitura</span></div></div>
        </header>
        <div className="container article-layout">
          <div><div className="article-cover"><PostArt category={article.category} /></div><div className="entry-content"><RichContent html={article.content} /></div><AuthorBox /></div>
          <aside className="article-aside"><div className="article-contact"><span className="service-icon"><Icon name="chat" /></span><h2>Faz sentido para<br />o seu negócio?</h2><p>Vamos entender como aplicar essas ideias ao seu cenário, sem compromisso de contratação.</p><a className="button button-whatsapp" href={whatsappUrl(`Olá, Anderson! Li o artigo “${article.title}” e quero conversar sobre minha empresa.`)} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Conversar no WhatsApp</a><a className="text-link" href={site.diagnosticUrl}>Fazer diagnóstico gratuito <Icon name="arrow" /></a><span className="aside-note">Contato direto. Sem intermediários.</span></div></aside>
        </div>
      </article>
      <CallToAction />
    </main>
  )
}

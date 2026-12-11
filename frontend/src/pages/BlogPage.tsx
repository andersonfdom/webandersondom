import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CallToAction, site, whatsappUrl } from '../components/Footer'
import { Icon } from '../components/Icon'
import { PostCard } from '../components/PostCard'
import { Seo } from '../components/Seo'
import articles from '../data/articles.json'

const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const category = searchParams.get('categoria') ?? 'todos'
  const [input, setInput] = useState(query)
  const categories = useMemo(() => Array.from(new Map(articles.map((article) => [article.categorySlug, article.category])).entries()), [])
  const filtered = articles.filter((article) => (category === 'todos' || article.categorySlug === category) && normalize(`${article.title} ${article.excerpt} ${article.category}`).includes(normalize(query.trim())))

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = new URLSearchParams()
    if (input.trim()) next.set('q', input.trim())
    if (category !== 'todos') next.set('categoria', category)
    setSearchParams(next)
  }

  return (
    <main id="main">
      <Seo title="Blog de tecnologia, sistemas e automação" description="Artigos práticos sobre sistema web, integração de sistemas, automação, performance e modernização para empresas tomarem melhores decisões de tecnologia." path="/blog" noindex={Boolean(query)} />
      <section className="page-hero blog-hero"><div className="container"><span className="eyebrow">O BLOG DO ANDERSON</span><h1>{query ? <>Encontre a próxima <span>ideia.</span></> : <>Boas decisões começam<br />com <span>boas ideias.</span></>}</h1><p>Tecnologia, sistemas e negócio. Conteúdo direto ao ponto<br className="desktop-break" /> para transformar dúvidas em próximos passos.</p><p className="blog-hero-cta">Reconheceu um problema da sua empresa em algum artigo? <a href={site.diagnosticUrl}>Faça o diagnóstico gratuito</a> ou <a href={whatsappUrl('Olá, Anderson! Li seu blog e quero conversar sobre um desafio da minha empresa.')} target="_blank" rel="noopener noreferrer">Chame no WhatsApp.</a></p><form className="search-form" role="search" onSubmit={submit}><label className="screen-reader-text" htmlFor="blog-search">Buscar artigos</label><input id="blog-search" type="search" name="q" placeholder="O que você quer entender melhor?" maxLength={150} value={input} onChange={(event) => setInput(event.target.value)} /><button type="submit" aria-label="Buscar artigos"><Icon name="search" /></button></form></div></section>
      <section className="section blog-listing"><div className="container">
        <nav className="category-filter" aria-label="Categorias do blog"><Link to="/blog" aria-current={category === 'todos' ? 'page' : undefined}>Todos os artigos</Link>{categories.map(([slug, name]) => <Link key={slug} to={query ? `/blog?q=${encodeURIComponent(query)}&categoria=${slug}` : `/blog?categoria=${slug}`} aria-current={category === slug ? 'page' : undefined}>{name}</Link>)}</nav>
        {query && <p className="search-summary">Resultados para “{query}”</p>}
        {filtered.length ? <div className="posts-grid">{filtered.map((article) => <PostCard key={article.id} article={article} />)}</div> : <div className="empty-state"><Icon name="search" /><h2>Nenhum artigo encontrado.</h2><p>Tente outro termo ou explore todos os conteúdos.</p><Link className="button" to="/blog">Ver todos os artigos <Icon name="arrow" /></Link></div>}
      </div></section>
      <CallToAction />
    </main>
  )
}

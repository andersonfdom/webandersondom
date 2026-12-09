import { renderToString } from 'react-dom/server'
import { Route, Routes, StaticRouter } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { BlogPage } from './pages/BlogPage'
import { ArticlePage } from './pages/ArticlePage'
import { PrivacyPage } from './pages/PrivacyPage'
import { NotFoundPage } from './pages/NotFoundPage'
import articles from './data/articles.json'

const routes = [
  { path: '/', element: <HomePage />, title: 'Anderson Domingos', description: 'Sites profissionais, landing pages, lojas virtuais, sistemas e integrações. Anderson Domingos, engenheiro de software sênior com mais de 12 anos de experiência.' },
  { path: '/sobre', element: <AboutPage />, title: 'Sobre mim', description: 'Conheça Anderson Domingos, engenheiro de software sênior em Londrina, com mais de 12 anos de experiência em sistemas corporativos, integrações e modernização.' },
  { path: '/contato', element: <ContactPage />, title: 'Vamos conversar', description: 'Conte o desafio da sua empresa e prepare uma conversa direta com Anderson Domingos pelo WhatsApp ou e-mail.' },
  { path: '/blog', element: <BlogPage />, title: 'Blog', description: 'Artigos sobre sistemas, integrações e performance para tomar melhores decisões de tecnologia no seu negócio.' },
  { path: '/privacidade', element: <PrivacyPage />, title: 'Política de privacidade', description: 'Como as informações compartilhadas no site e nos canais de contato de Anderson Domingos são tratadas.' },
]

export const staticPaths = [...routes.map((route) => route.path), ...articles.map((article) => `/blog/${article.slug}`)]

type RenderAssets = { script: string; styles: string[] }

export function renderPage(path: string, assets: RenderAssets = { script: '/src/main.tsx', styles: [] }) {
  let page = routes.find((route) => route.path === path)
  if (!page && path.startsWith('/blog/')) {
    const slug = decodeURIComponent(path.slice('/blog/'.length))
    const article = articles.find((item) => item.slug === slug)
    if (article) page = { path, element: <ArticlePage />, title: article.title, description: article.excerpt }
  }
  if (!page) page = { path: '/404', element: <NotFoundPage />, title: 'Página não encontrada', description: 'Página não encontrada.' }
  const canonicalPath = page.path === '/404' ? path : page.path
  const app = renderToString(
    <StaticRouter location={path}>
      <a className="skip-link" href="#main">Pular para o conteúdo</a>
      <Header />
      <Routes>
        <Route path={page.path.startsWith('/blog/') ? '/blog/:slug' : page.path} element={page.element} />
      </Routes>
      <Footer />
    </StaticRouter>,
  )
  const fullTitle = canonicalPath === '/' ? `${page.title} | Engenharia de software e negócios` : `${page.title} | Anderson Domingos`
  const url = `https://andersondom.com${canonicalPath}`
  const image = 'https://andersondom.com/assets/images/anderson-domingos.jpg'
  const noindex = canonicalPath === '/404' || path.startsWith('/blog?')
  const template = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#f8f9fc" />
<meta name="google-adsense-account" content="ca-pub-3112624056041021" />
<script async src="https://pagead2.googlesync.com/pagead/js/adsbygoogle.js?client=ca-pub-3112624056041021" crossorigin="anonymous"></script>
<meta name="description" content="${escapeHtml(page.description)}" />
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />
<link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml" />
<link rel="preload" href="/assets/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin />
<link rel="canonical" href="${escapeHtml(url)}" />
<meta property="og:locale" content="pt_BR" />
<meta property="og:type" content="${canonicalPath.startsWith('/blog/') ? 'article' : 'website'}" />
<meta property="og:title" content="${escapeHtml(fullTitle)}" />
<meta property="og:description" content="${escapeHtml(page.description)}" />
<meta property="og:url" content="${escapeHtml(url)}" />
<meta property="og:image" content="${image}" />
<meta property="og:site_name" content="Anderson Domingos" />
<meta name="twitter:card" content="summary" />
<meta name="twitter:title" content="${escapeHtml(fullTitle)}" />
<meta name="twitter:description" content="${escapeHtml(page.description)}" />
<meta name="twitter:image" content="${image}" />
<title>${escapeHtml(fullTitle)}</title>
${assets.styles.map((href) => `<link rel="stylesheet" crossorigin href="${escapeHtml(href)}" />`).join('\n')}
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Person","name":"Anderson Fernando Domingos","jobTitle":"Engenheiro de Software Sênior","url":"https://andersondom.com/","image":"${image}","sameAs":["https://www.linkedin.com/in/anderson-dom"]}</script>
</head>
<body>
<div id="root">${app}</div>
<script type="module" src="${escapeHtml(assets.script)}"></script>
</body>
</html>`
  return { html: template, status: canonicalPath === '/404' ? 404 : 200 }
}

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

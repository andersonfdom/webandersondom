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
import { DiagnosticPage } from './pages/DiagnosticPage'
import { NotFoundPage } from './pages/NotFoundPage'
import articles from './data/articles.json'

const routes = [
  { path: '/', element: <HomePage />, title: 'Anderson Domingos | Sites, sistemas e automação para empresas', description: 'Sites profissionais, lojas virtuais, sistemas web, automação, integração de sistemas e modernização para empresas. Anderson Domingos, em Londrina/PR, com atendimento remoto em todo o Brasil.' },
  { path: '/sobre', element: <AboutPage />, title: 'Sobre Anderson Domingos, engenheiro de software sênior', description: 'Conheça Anderson Domingos, engenheiro de software sênior em Londrina/PR, com mais de 12 anos em sistemas corporativos, APIs, integração de sistemas, automação e modernização. Atendimento remoto no Brasil.' },
  { path: '/contato', element: <ContactPage />, title: 'Contato para sites, sistemas e automação', description: 'Fale com Anderson Domingos sobre site profissional, loja virtual, sistema web, automação, integração ou modernização. Londrina/PR e atendimento remoto em todo o Brasil pelo WhatsApp.' },
  { path: '/blog', element: <BlogPage />, title: 'Blog de tecnologia, sistemas e automação', description: 'Artigos práticos sobre sistema web, integração de sistemas, automação, performance e modernização para empresas tomarem melhores decisões de tecnologia.' },
  { path: '/diagnostico', element: <DiagnosticPage />, title: 'Diagnóstico de Automação para Empresas', description: 'Descubra em poucos minutos onde planilhas, retrabalho e sistemas desconectados estão custando tempo para sua empresa. Diagnóstico gratuito com gargalos, estimativa de horas perdidas e próximo passo.' },
  { path: '/privacidade', element: <PrivacyPage />, title: 'Política de privacidade', description: 'Política de privacidade do site de Anderson Domingos: como informações compartilhadas no site, diagnóstico e canais de contato são tratadas.' },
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
  const fullTitle = page.title.includes('Anderson Domingos') ? page.title : `${page.title} | Anderson Domingos`
  const url = `https://andersondom.com${canonicalPath}`
  const image = 'https://andersondom.com/assets/images/anderson-domingos.jpg'
  const noindex = canonicalPath === '/404' || path.startsWith('/blog?')
  const article = canonicalPath.startsWith('/blog/') ? articles.find((item) => `/blog/${item.slug}` === canonicalPath) : undefined
  const faqItems = canonicalPath === '/diagnostico'
    ? [
        ['O diagnóstico é gratuito?', 'Sim. Você responde online, sem cadastro para começar, e vê o resultado na hora.'],
        ['Ele substitui uma análise técnica completa?', 'Não. É uma leitura inicial e orientativa para priorizar. Escopo, investimento e prazo só são fechados depois de entender o contexto real da empresa.'],
        ['Preciso já saber qual sistema quero?', 'Não. O diagnóstico ajuda quem sente retrabalho, atraso ou falta de controle a identificar se o próximo passo é site, automação, integração ou sistema.'],
      ]
    : canonicalPath === '/'
      ? [
          ['Você atende empresas de qualquer cidade?', 'Sim. O atendimento é remoto, com reuniões online e comunicação direta. Anderson está em Londrina/PR e atende empresas em todo o Brasil.'],
          ['Preciso ter o escopo do projeto pronto?', 'Não. Você pode começar explicando o problema e como a operação funciona. O diagnóstico gratuito ajuda a priorizar o próximo passo.'],
          ['Você trabalha com sistemas que já existem?', 'Sim. Integração, manutenção evolutiva, modernização e performance fazem parte da experiência, conforme avaliação da tecnologia e do contexto.'],
        ]
      : []
  const extraGraph: Record<string, unknown>[] = [
    { '@type': 'WebSite', '@id': 'https://andersondom.com/#website', url: 'https://andersondom.com/', name: 'Anderson Domingos', inLanguage: 'pt-BR', publisher: { '@id': 'https://andersondom.com/#business' } },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: fullTitle, description: page.description, inLanguage: 'pt-BR', isPartOf: { '@id': 'https://andersondom.com/#website' }, about: { '@id': 'https://andersondom.com/#business' } },
  ]
  if (faqItems.length) extraGraph.push({ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faqItems.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) })
  if (canonicalPath === '/diagnostico') extraGraph.push({ '@type': 'Service', '@id': 'https://andersondom.com/diagnostico#service', name: 'Diagnóstico de Automação para Empresas', serviceType: 'Diagnóstico de automação e integração de sistemas', provider: { '@id': 'https://andersondom.com/#business' }, areaServed: { '@type': 'Country', name: 'Brasil' }, offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL', url: 'https://diagnostico.andersondom.com/' } })
  if (article) extraGraph.push({ '@type': 'BlogPosting', '@id': `${url}#article`, headline: article.title, description: article.excerpt, datePublished: article.date, inLanguage: 'pt-BR', author: { '@id': 'https://andersondom.com/#anderson' }, publisher: { '@id': 'https://andersondom.com/#business' }, mainEntityOfPage: { '@id': `${url}#webpage` } })
  const extraStructuredData = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': extraGraph }).replaceAll('<', '\\u003c')}</script>`
  const template = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#07182e" />
<meta name="google-adsense-account" content="ca-pub-3112624056041021" />
<script async src="https://pagead2.googlesync.com/pagead/js/adsbygoogle.js?client=ca-pub-3112624056041021" crossorigin="anonymous"></script>
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-37DSEZBTTW"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500 });
      try { if (localStorage.getItem('andersondom-consent-v1') === 'accepted') gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' }); } catch (e) {}
      gtag('js', new Date());
      gtag('config', 'G-37DSEZBTTW', { anonymize_ip: true, allow_google_signals: false, linker: { domains: ['andersondom.com', 'diagnostico.andersondom.com'] } });
    </script>
<meta name="description" content="${escapeHtml(page.description)}" />
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />
<link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml" />
<link rel="preload" href="/assets/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin />
<link rel="canonical" href="${escapeHtml(url)}" />
<link rel="alternate" hreflang="pt-BR" href="${escapeHtml(url)}" />
<link rel="alternate" hreflang="x-default" href="${escapeHtml(url)}" />
<meta property="og:locale" content="pt_BR" />
<meta property="og:type" content="${canonicalPath.startsWith('/blog/') ? 'article' : 'website'}" />
<meta property="og:title" content="${escapeHtml(fullTitle)}" />
<meta property="og:description" content="${escapeHtml(page.description)}" />
<meta property="og:url" content="${escapeHtml(url)}" />
<meta property="og:image" content="${image}" />
<meta property="og:image:alt" content="Anderson Domingos — tecnologia que resolve, negócios que evoluem" />
<meta property="og:site_name" content="Anderson Domingos" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${escapeHtml(fullTitle)}" />
<meta name="twitter:description" content="${escapeHtml(page.description)}" />
<meta name="twitter:image" content="${image}" />
<meta name="twitter:image:alt" content="Anderson Domingos — tecnologia que resolve, negócios que evoluem" />
<title>${escapeHtml(fullTitle)}</title>
${assets.styles.map((href) => `<link rel="stylesheet" crossorigin href="${escapeHtml(href)}" />`).join('\n')}
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"ProfessionalService","@id":"https://andersondom.com/#business","name":"Anderson Domingos","slogan":"Tecnologia que resolve. Negócios que evoluem.","url":"https://andersondom.com/","image":"https://andersondom.com/assets/images/anderson-domingos.jpg","telephone":"+55 43 99190-3568","email":"anderson@andersondom.com","priceRange":"Sob consulta","address":{"@type":"PostalAddress","streetAddress":"Rua Takabumi Murata, 303, Palhano","addressLocality":"Londrina","addressRegion":"PR","postalCode":"86055-580","addressCountry":"BR"},"areaServed":{"@type":"Country","name":"Brasil"},"openingHoursSpecification":{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday"],"opens":"09:00","closes":"18:00"},"founder":{"@id":"https://andersondom.com/#anderson"},"sameAs":["https://www.linkedin.com/in/anderson-dom","https://www.instagram.com/andersondom.dev/","https://github.com/andersonfdom","https://www.youtube.com/@andersonfdomingos"],"makesOffer":[{"@type":"Offer","itemOffered":{"@type":"Service","name":"Criação de sites profissionais"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Landing pages"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Lojas virtuais"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Sistemas web personalizados"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Integrações e APIs"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Automações"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Modernização de aplicações"}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Manutenção e suporte"}},{"@type":"Offer","price":"0","priceCurrency":"BRL","url":"https://diagnostico.andersondom.com/","itemOffered":{"@type":"Service","name":"Diagnóstico de Automação para Empresas","url":"https://diagnostico.andersondom.com/"}}]},{"@type":"Person","@id":"https://andersondom.com/#anderson","name":"Anderson Fernando Domingos","jobTitle":"Engenheiro de Software Sênior","url":"https://andersondom.com/sobre","image":"https://andersondom.com/assets/images/anderson-domingos.jpg","telephone":"+55 43 99190-3568","address":{"@type":"PostalAddress","addressLocality":"Londrina","addressRegion":"PR","addressCountry":"BR"},"sameAs":["https://www.linkedin.com/in/anderson-dom","https://www.instagram.com/andersondom.dev/","https://github.com/andersonfdom","https://www.youtube.com/@andersonfdomingos"],"knowsAbout":["Java","Spring Boot",".NET","React","Angular","APIs REST","Apache Kafka","AWS","Kubernetes","PostgreSQL"]}]}</script>
${extraStructuredData}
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

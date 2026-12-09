import { useEffect } from 'react'

export const defaultDescription = 'Site que não gera contato, operação em planilhas ou sistema lento? Anderson Domingos cria sites, lojas e sistemas, integra ferramentas e moderniza aplicações. Chame no WhatsApp.'

type SeoProps = {
  title: string
  description?: string
  path?: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
}

function setMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([name, value]) => element?.setAttribute(name, value))
}

export function Seo({ title, description = defaultDescription, path = '/', image = '/assets/images/anderson-domingos.jpg', type = 'website', noindex = false }: SeoProps) {
  useEffect(() => {
    const fullTitle = path === '/' ? `${title} | Engenharia de software e negócios` : `${title} | Anderson Domingos`
    const url = `https://andersondom.com${path}`
    const fullImage = image.startsWith('http') ? image : `https://andersondom.com${image}`
    document.title = fullTitle
    document.documentElement.lang = 'pt-BR'
    setMeta('meta[name="description"]', { name: 'description', content: description })
    setMeta('meta[name="robots"]', { name: 'robots', content: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' })
    setMeta('meta[name="theme-color"]', { name: 'theme-color', content: '#07182e' })
    const openGraph = { 'og:locale': 'pt_BR', 'og:type': type, 'og:title': fullTitle, 'og:description': description, 'og:url': url, 'og:image': fullImage, 'og:site_name': 'Anderson Domingos' }
    Object.entries(openGraph).forEach(([property, content]) => setMeta(`meta[property="${property}"]`, { property, content }))
    setMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle })
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description })
    setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: fullImage })
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [title, description, path, image, type, noindex])
  return null
}

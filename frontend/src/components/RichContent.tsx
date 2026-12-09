import { createElement } from 'react'
import type { ReactNode } from 'react'

const allowedTags = new Set(['P', 'BR', 'STRONG', 'EM', 'UL', 'OL', 'LI', 'H2', 'H3', 'H4', 'BLOCKQUOTE', 'PRE', 'CODE', 'FIGURE', 'FIGCAPTION', 'IMG', 'A', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD', 'HR'])
const blockedTags = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'SVG', 'MATH'])
const allowedAttributes: Record<string, Set<string>> = {
  A: new Set(['href', 'title', 'target', 'rel']),
  IMG: new Set(['src', 'alt', 'width', 'height', 'loading']),
  TD: new Set(['colspan', 'rowspan']),
  TH: new Set(['colspan', 'rowspan', 'scope']),
}

function sanitizeChildren(node: Node, keyPrefix: string): ReactNode[] {
  return Array.from(node.childNodes, (child, index) => sanitizeNode(child, `${keyPrefix}.${index}`)).filter((child) => child !== null)
}

function sanitizeNode(node: Node, key: string): ReactNode {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent
  if (node.nodeType !== Node.ELEMENT_NODE) return null
  const element = node as HTMLElement
  const tag = element.tagName
  if (blockedTags.has(tag)) return null
  if (!allowedTags.has(tag)) return sanitizeChildren(element, key)
  const attributes: Record<string, string> = {}
  const tagAttributes = allowedAttributes[tag] ?? new Set<string>()
  for (const attribute of Array.from(element.attributes)) {
    if (!tagAttributes.has(attribute.name)) continue
    const value = attribute.value.trim()
    if (attribute.name === 'href' || attribute.name === 'src') {
      try {
        const url = new URL(value, 'https://andersondom.com')
        const protocols = attribute.name === 'href' ? ['http:', 'https:', 'mailto:'] : ['http:', 'https:']
        if (!protocols.includes(url.protocol)) continue
        attributes[attribute.name] = value
      } catch {
        continue
      }
    } else {
      attributes[attribute.name] = value
    }
  }
  if (tag === 'A' && (attributes.target === '_blank' || attributes.href?.startsWith('http'))) {
    attributes.rel = 'noopener noreferrer'
  }
  return createElement(tag.toLowerCase(), { key, ...attributes }, ...sanitizeChildren(element, key))
}

export function RichContent({ html }: { html: string }) {
  const template = document.createElement('template')
  template.innerHTML = html
  return <>{sanitizeChildren(template.content, 'content')}</>
}

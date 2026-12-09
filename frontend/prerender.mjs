import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { JSDOM } from 'jsdom'

const dist = resolve(import.meta.dirname, 'dist')
const shell = new JSDOM(await readFile(resolve(dist, 'index.html'), 'utf8'), {
  url: 'https://andersondom.com/',
})
const script = shell.window.document.querySelector('script[type="module"][src]')?.getAttribute('src')
const styles = Array.from(shell.window.document.querySelectorAll('link[rel="stylesheet"]'), (link) => link.getAttribute('href'))
if (!script || styles.some((href) => !href)) throw new Error('Build assets were not found in index.html')

Object.assign(globalThis, {
  window: shell.window,
  document: shell.window.document,
  Node: shell.window.Node,
  HTMLElement: shell.window.HTMLElement,
})

const { renderPage, staticPaths } = await import(pathToFileURL(resolve(dist, '.ssr/ssr.js')).href)
for (const path of [...staticPaths, '/404']) {
  const result = renderPage(path, { script, styles })
  const expectedStatus = path === '/404' ? 404 : 200
  if (result.status !== expectedStatus) throw new Error(`Unexpected status for ${path}: ${result.status}`)
  if (path !== '/404' && result.html.includes('ERRO 404')) throw new Error(`Prerendered page contains a 404: ${path}`)
  const output = path === '/' ? 'index.html' : path === '/404' ? '404.html' : `${path.slice(1)}/index.html`
  const target = resolve(dist, output)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, result.html, 'utf8')
}

await rm(resolve(dist, '.ssr'), { recursive: true, force: true })
console.log(`Prerendered ${staticPaths.length + 1} HTML pages.`)

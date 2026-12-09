import { render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom'
import { ScrollManager } from './ScrollManager'

function NavigationFixture() {
  return (
    <MemoryRouter initialEntries={['/sobre']}>
      <ScrollManager />
      <nav>
        <Link to="/#servicos">Serviços</Link>
        <Link to="/#resultados">Resultados</Link>
        <Link to="/blog">Blog</Link>
      </nav>
      <Routes>
        <Route path="/" element={<><section id="servicos">Serviços</section><section id="resultados">Resultados</section></>} />
        <Route path="/sobre" element={<p>Sobre</p>} />
        <Route path="/blog" element={<p>Blog</p>} />
      </Routes>
    </MemoryRouter>
  )
}

describe('navegação e rolagem', () => {
  const scrollIntoView = vi.fn()
  const scrollTo = vi.fn()

  beforeEach(() => {
    scrollIntoView.mockClear()
    scrollTo.mockClear()
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: scrollIntoView })
    Object.defineProperty(window, 'scrollTo', { configurable: true, value: scrollTo })
    Object.defineProperty(window, 'requestAnimationFrame', { configurable: true, value: (callback: FrameRequestCallback) => { callback(0); return 1 } })
    Object.defineProperty(window, 'cancelAnimationFrame', { configurable: true, value: vi.fn() })
  })

  it('rola até a âncora ao navegar de outra página', async () => {
    const { default: userEvent } = await import('@testing-library/user-event')
    const user = userEvent.setup()
    render(<NavigationFixture />)

    await user.click(screen.getByRole('link', { name: 'Serviços' }))

    await waitFor(() => expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' }))
    expect(scrollIntoView.mock.instances[0]).toBe(document.getElementById('servicos'))
  })

  it('rola até a nova âncora sem sair da homepage', async () => {
    const { default: userEvent } = await import('@testing-library/user-event')
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/#servicos']}>
        <ScrollManager />
        <Link to="/#resultados">Resultados</Link>
        <Routes>
          <Route path="/" element={<><section id="servicos">Serviços</section><section id="resultados">Resultados</section></>} />
        </Routes>
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('link', { name: 'Resultados' }))

    await waitFor(() => expect(scrollIntoView).toHaveBeenCalledTimes(2))
    expect(scrollIntoView.mock.instances[1]).toBe(document.getElementById('resultados'))
  })

  it('repete a rolagem quando o link da âncora atual é clicado novamente', async () => {
    const { default: userEvent } = await import('@testing-library/user-event')
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/#servicos']}>
        <ScrollManager />
        <Link to="/#servicos">Serviços</Link>
        <Routes>
          <Route path="/" element={<section id="servicos">Serviços</section>} />
        </Routes>
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('link', { name: 'Serviços' }))

    await waitFor(() => expect(scrollIntoView).toHaveBeenCalledTimes(2))
  })

  it('volta ao topo ao trocar para uma página sem âncora', async () => {
    const { default: userEvent } = await import('@testing-library/user-event')
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/#resultados']}>
        <ScrollManager />
        <Link to="/blog">Blog</Link>
        <Routes>
          <Route path="/" element={<section id="resultados">Resultados</section>} />
          <Route path="/blog" element={<p>Blog</p>} />
        </Routes>
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('link', { name: 'Blog' }))

    await waitFor(() => expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' }))
  })
})

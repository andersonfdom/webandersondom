import { describe, expect, it, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Analytics } from './Analytics'
import { handleAnalyticsClick } from './analytics'

describe('Google Analytics', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.gtag = vi.fn()
  })

  it('mede clique no WhatsApp sem enviar a mensagem da URL', () => {
    render(
      <section id="hero">
        <a href="https://wa.me/5543991903568?text=Nome%3A%20Maria%20Silva">Chamar no WhatsApp</a>
      </section>,
    )
    const link = screen.getByRole('link', { name: /Chamar no WhatsApp/ })
    link.addEventListener('click', (event) => { event.preventDefault(); handleAnalyticsClick(event) })
    link.click()

    expect(window.gtag).toHaveBeenCalledWith(
      'event',
      'clique_whatsapp',
      expect.objectContaining({
        link_url: 'https://wa.me/5543991903568',
        origem: 'hero',
      }),
    )
    expect(JSON.stringify(vi.mocked(window.gtag!).mock.calls)).not.toContain('Maria')
  })

  it('mede clique para o diagnóstico', () => {
    render(<a href="https://diagnostico.andersondom.com/?origem=teste">Fazer diagnóstico</a>)
    const link = screen.getByRole('link', { name: /Fazer diagnóstico/ })
    link.addEventListener('click', (event) => { event.preventDefault(); handleAnalyticsClick(event) })
    link.click()

    expect(window.gtag).toHaveBeenCalledWith(
      'event',
      'clique_diagnostico',
      expect.objectContaining({ link_url: 'https://diagnostico.andersondom.com/' }),
    )
  })

  it('permite recusar cookies sem bloquear a navegação', async () => {
    const { default: userEvent } = await import('@testing-library/user-event')
    const user = userEvent.setup()
    render(<MemoryRouter><Analytics /></MemoryRouter>)

    await user.click(await screen.findByRole('button', { name: 'Recusar' }))

    expect(window.localStorage.getItem('andersondom-consent-v1')).toBe('refused')
    expect(window.gtag).toHaveBeenCalledWith(
      'consent',
      'update',
      expect.objectContaining({ analytics_storage: 'denied' }),
    )
    expect(screen.queryByLabelText('Preferências de cookies')).not.toBeInTheDocument()
  })
})

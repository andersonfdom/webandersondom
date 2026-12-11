import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { DiagnosticPage } from './DiagnosticPage'

describe('DiagnosticPage', () => {
  it('presents the free diagnostic, embedded tool and WhatsApp CTA', () => {
    render(<MemoryRouter><DiagnosticPage /></MemoryRouter>)
    expect(screen.getByRole('heading', { name: /descubra o seu gargalo/i })).toBeInTheDocument()
    expect(screen.getByTitle('Diagnóstico de Automação para Empresas')).toHaveAttribute('src', 'https://diagnostico.andersondom.com/')
    expect(screen.getAllByRole('link', { name: /whatsapp/i }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: /abrir diagnóstico em tela cheia/i })).toHaveAttribute('href', 'https://diagnostico.andersondom.com/')
  })
})

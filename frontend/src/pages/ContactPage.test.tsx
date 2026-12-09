import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ContactPage } from './ContactPage'

describe('formulário de contato', () => {
  it('prepara uma mensagem sem enviar dados para o servidor', async () => {
    const { default: userEvent } = await import('@testing-library/user-event')
    const user = userEvent.setup()
    render(<MemoryRouter initialEntries={['/contato']}><ContactPage /></MemoryRouter>)
    await user.type(screen.getByLabelText(/Seu nome/), 'Maria Silva')
    await user.type(screen.getByLabelText(/Empresa/), 'Empresa Teste')
    await user.selectOptions(screen.getByLabelText(/Como posso ajudar/), 'Automações e integrações')
    await user.type(screen.getByLabelText(/Qual é o seu desafio/), 'Preciso integrar o CRM ao sistema de faturamento da empresa.')
    await user.selectOptions(screen.getByLabelText(/Quando pretende começar/), 'Nos próximos 30 dias')
    await user.click(screen.getByRole('button', { name: /Preparar conversa no WhatsApp/ }))
    expect(screen.getByRole('heading', { name: 'Sua mensagem está pronta.' })).toBeInTheDocument()
    expect(screen.getByText(/Nome: Maria Silva/)).toHaveTextContent('Empresa: Empresa Teste')
    expect(screen.getByRole('link', { name: /Abrir conversa no WhatsApp/ })).toHaveAttribute('href', expect.stringContaining('wa.me/5543991903568'))
  })

  it('preserva o serviço escolhido na homepage', () => {
    render(<MemoryRouter initialEntries={['/contato?servico=Consultoria%20t%C3%A9cnica']}><ContactPage /></MemoryRouter>)
    expect(screen.getByLabelText(/Como posso ajudar/)).toHaveValue('Consultoria técnica')
  })

  it('oferece os seis serviços principais e preserva a seleção recebida', () => {
    render(<MemoryRouter initialEntries={['/contato?servico=Sistemas%20web%20personalizados']}><ContactPage /></MemoryRouter>)
    const select = screen.getByLabelText(/Como posso ajudar/)
    expect(select).toHaveValue('Sistemas web personalizados')
    expect(select).toHaveTextContent('Criação de sites profissionais')
    expect(select).toHaveTextContent('Landing pages para vendas')
    expect(select).toHaveTextContent('Lojas virtuais')
    expect(select).toHaveTextContent('Automações e integrações')
    expect(select).toHaveTextContent('Manutenção e suporte')
  })
})

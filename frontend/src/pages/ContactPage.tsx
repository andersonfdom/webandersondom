import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { site, whatsappUrl } from '../components/Footer'
import { Icon } from '../components/Icon'
import { Seo } from '../components/Seo'
import { trackEvent } from '../components/analytics'

const serviceOptions = [
  'Criação de sites profissionais',
  'Landing pages para vendas',
  'Lojas virtuais',
  'Automações e integrações',
  'Manutenção e suporte',
  'Sistemas web personalizados',
  'Modernização e performance',
  'Consultoria técnica',
  'Ainda não sei — quero entender',
]

type Brief = { name: string; company: string; service: string; message: string; timing: string }

function buildMessage(brief: Brief) {
  const lines = ['Olá, Anderson! Gostaria de conversar sobre um projeto.', '', `Nome: ${brief.name.trim()}`]
  if (brief.company.trim()) lines.push(`Empresa: ${brief.company.trim()}`)
  lines.push(`Interesse: ${brief.service}`, '', `Meu desafio: ${brief.message.trim()}`)
  if (brief.timing) lines.push('', `Quando pretendo começar: ${brief.timing}`)
  return lines.join('\n')
}

export function ContactPage() {
  const [searchParams] = useSearchParams()
  const selectedService = searchParams.get('servico') ?? ''
  const [brief, setBrief] = useState<Brief>({ name: '', company: '', service: serviceOptions.includes(selectedService) ? selectedService : '', message: '', timing: '' })
  const [prepared, setPrepared] = useState<string | null>(null)
  const resultTitle = useRef<HTMLHeadingElement>(null)
  const nameInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (serviceOptions.includes(selectedService)) setBrief((current) => ({ ...current, service: selectedService }))
  }, [selectedService])

  useEffect(() => {
    if (prepared) resultTitle.current?.focus()
  }, [prepared])

  const update = (field: keyof Brief, value: string) => setBrief((current) => ({ ...current, [field]: value }))

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (brief.name.trim().length < 2) {
      nameInput.current?.setCustomValidity('Informe seu nome com pelo menos 2 caracteres.')
      nameInput.current?.reportValidity()
      return
    }
    if (brief.message.trim().length < 20) {
      const message = event.currentTarget.elements.namedItem('mensagem') as HTMLTextAreaElement
      message.setCustomValidity('Descreva seu desafio com pelo menos 20 caracteres.')
      message.reportValidity()
      return
    }
    trackEvent('envio_contato', { origem: 'formulario_contato', servico: brief.service })
    setPrepared(buildMessage(brief))
  }

  return (
    <main id="main">
      <Seo title="Contato para sites, sistemas e automação" description="Fale com Anderson Domingos sobre site profissional, loja virtual, sistema web, automação, integração ou modernização. Londrina/PR e atendimento remoto em todo o Brasil pelo WhatsApp." path="/contato" />
      <section className="page-hero contact-hero"><div className="container"><span className="eyebrow">VAMOS CONSTRUIR O PRÓXIMO PASSO</span><h1>Um desafio na sua empresa.<br /><span>Uma conversa para começar.</span></h1><p>Você não precisa chegar com o escopo pronto.<br />Conte o que está travando e o que gostaria de melhorar.</p><div className="hero-actions"><a className="button button-whatsapp button-large" href={whatsappUrl('Olá, Anderson! Quero explicar um desafio da minha empresa.')} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Chamar agora no WhatsApp</a><a className="text-link" href={site.diagnosticUrl}>Antes, fazer diagnóstico gratuito <Icon name="arrow" /></a></div></div></section>
      <section className="section contact-section"><div className="container contact-grid">
        <div className="contact-info">
          <div className="contact-person"><img src={site.photo} width="80" height="80" alt="Anderson Domingos, engenheiro de software" loading="lazy" decoding="async" /><div><strong>Anderson Domingos</strong><span>Seu contato, do início à entrega.</span></div></div>
          <h2>Prefere ir direto ao ponto?</h2><p>Me chame no WhatsApp ou envie um e-mail. Escolha o canal que funciona melhor para você.</p>
          <a className="contact-channel" href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><span className="service-icon"><Icon name="chat" /></span><span><strong>WhatsApp Business</strong><small>{site.whatsappDisplay} · seg–sex, 9h–18h</small></span><Icon name="diagonal" /></a>
          <a className="contact-channel" href={site.diagnosticUrl}><span className="service-icon"><Icon name="chart" /></span><span><strong>Diagnóstico gratuito</strong><small>Descubra gargalos e o próximo passo em poucos minutos</small></span><Icon name="diagonal" /></a>
          <a className="contact-channel" href={`mailto:${site.email}`}><span className="service-icon"><Icon name="mail" /></span><span><strong>E-mail</strong><small>{site.email}</small></span><Icon name="diagonal" /></a>
          <div className="contact-location"><Icon name="pin" /><span>{site.address}<br />Atendimento remoto em todo o Brasil.</span></div>
          <div className="contact-location"><Icon name="clock" /><span>{site.hours}<br />Contato direto com Anderson.</span></div>
          <div className="contact-expectations"><h3>O que acontece depois?</h3><ol><li>Entendemos o problema e o contexto.</li><li>Avaliamos se posso ajudar e por onde começar.</li><li>Alinhamos uma proposta para o próximo passo.</li></ol></div>
        </div>
        <div className="brief-panel">
          <span className="eyebrow">UM POUCO DE CONTEXTO AJUDA</span><h2>Conte sobre seu projeto.</h2><p>Preencha um resumo e leve a conversa pronta para o WhatsApp.</p>
          {prepared === null ? (
            <form id="project-brief" onSubmit={submit}>
              <div className="form-row">
                <div className="form-field"><label htmlFor="brief-name">Seu nome <span>*</span></label><input ref={nameInput} id="brief-name" name="nome" autoComplete="name" required minLength={2} maxLength={100} placeholder="Como posso chamar você?" value={brief.name} onChange={(event) => { update('name', event.target.value); event.target.setCustomValidity('') }} /></div>
                <div className="form-field"><label htmlFor="brief-company">Empresa <small>(opcional)</small></label><input id="brief-company" name="empresa" autoComplete="organization" maxLength={120} placeholder="Nome da sua empresa" value={brief.company} onChange={(event) => update('company', event.target.value)} /></div>
              </div>
              <div className="form-field"><label htmlFor="brief-service">Como posso ajudar? <span>*</span></label><select id="brief-service" name="servico" required value={brief.service} onChange={(event) => update('service', event.target.value)}><option value="">Selecione uma opção</option>{serviceOptions.map((option) => <option key={option}>{option}</option>)}</select></div>
              <div className="form-field"><label htmlFor="brief-message">Qual é o seu desafio? <span>*</span></label><textarea id="brief-message" name="mensagem" rows={5} required minLength={20} maxLength={2000} placeholder="Como funciona hoje? O que está atrapalhando? O que você gostaria de melhorar?" value={brief.message} onChange={(event) => { update('message', event.target.value); event.target.setCustomValidity('') }} /><small>De 20 a 2.000 caracteres. Não inclua senhas ou dados sensíveis.</small></div>
              <div className="form-field"><label htmlFor="brief-timing">Quando pretende começar? <small>(opcional)</small></label><select id="brief-timing" name="prazo" value={brief.timing} onChange={(event) => update('timing', event.target.value)}><option value="">Ainda estou avaliando</option><option>Assim que possível</option><option>Nos próximos 30 dias</option><option>Nos próximos 3 meses</option><option>Estou planejando para mais adiante</option></select></div>
              <p className="form-privacy">Este formulário só prepara uma mensagem no seu navegador. Nada é enviado ou salvo no site. Na próxima etapa, você escolhe abrir o WhatsApp e enviar. <Link to="/privacidade">Entenda a privacidade.</Link></p>
              <button className="button button-full button-whatsapp" type="submit"><Icon name="chat" /> Preparar conversa no WhatsApp</button><p className="form-required">* Campos obrigatórios · Sem compromisso de contratação</p>
            </form>
          ) : (
            <div id="brief-result" className="brief-result"><h3 ref={resultTitle} tabIndex={-1}>Sua mensagem está pronta.</h3><p>Revise o resumo abaixo. Ao continuar, o WhatsApp abrirá com a mensagem — o envio final é feito por você.</p><pre>{prepared}</pre><a className="button button-full button-whatsapp" href={whatsappUrl(prepared)} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Abrir conversa no WhatsApp</a><button type="button" className="text-link brief-edit" onClick={() => { setPrepared(null); window.setTimeout(() => nameInput.current?.focus(), 0) }}>Editar resumo</button></div>
          )}
        </div>
      </div></section>
    </main>
  )
}

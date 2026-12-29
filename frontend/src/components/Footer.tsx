import { Link } from 'react-router-dom'
import { Brand } from './Header'
import { Icon } from './Icon'

export { site, whatsappUrl } from './site'
import { site, whatsappUrl } from './site'

export function Footer() {
  return (
    <>
    <footer className="site-footer">
      <div className="container footer-main">
        <div>
          <Brand footer />
          <p>Tecnologia que resolve. Negócios que evoluem.<br />Sites, lojas, sistemas, integrações, automações e modernização com contato direto.</p>
        </div>
        <div className="footer-links">
          <span className="footer-label">EXPLORE</span>
          <Link to="/#servicos">Serviços</Link>
          <Link to="/#resultados">Resultados</Link>
          <Link to="/#portfolio">Portfólio</Link>
          <a href={site.diagnosticUrl}>Diagnóstico gratuito</a>
          <Link to="/sobre">Sobre mim</Link>
          <Link to="/blog">Blog</Link>
        </div>
        <div className="footer-links">
          <span className="footer-label">VAMOS NOS CONECTAR</span>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp Business <Icon name="diagonal" /></a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Icon name="diagonal" /></a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram <Icon name="diagonal" /></a>
          <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub <Icon name="diagonal" /></a>
          <a href={site.youtube} target="_blank" rel="noopener noreferrer">YouTube <Icon name="diagonal" /></a>
          <a href={`mailto:${site.email}`}>E-mail <Icon name="diagonal" /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>{`© ${new Date().getFullYear()} Anderson Domingos. Todos os direitos reservados.`}</span>
        <Link to="/privacidade">Privacidade</Link>
        <span><Icon name="pin" /> {site.address}</span>
        <span><Icon name="clock" /> {site.hours} · Atendimento remoto em todo o Brasil</span>
      </div>
    </footer>
    <a className="whatsapp-float" href={whatsappUrl('Olá, Anderson! Vim pelo site e gostaria de conversar sobre um projeto para minha empresa.')} target="_blank" rel="noopener noreferrer" aria-label="Chamar Anderson Domingos no WhatsApp Business">
      <Icon name="chat" /><span>WhatsApp</span>
    </a>
    </>
  )
}

export function CallToAction() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="container cta-panel">
        <div>
          <span className="eyebrow light">SUA EMPRESA NÃO PRECISA ESPERAR O SISTEMA PERFEITO</span>
          <h2 id="cta-title">Conte o que está travando.<br />Eu ajudo a definir o próximo passo.</h2>
          <p>Site que não gera contato, planilha copiada à mão, sistemas desconectados ou aplicação lenta: comece explicando o problema, sem precisar ter o escopo pronto.</p>
        </div>
        <div className="cta-actions">
          <a className="button button-whatsapp button-large" href={whatsappUrl('Olá, Anderson! Vim pelo site. Quero explicar um desafio da minha empresa e entender o próximo passo.')} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Chamar no WhatsApp</a>
          <a className="cta-secondary" href={site.diagnosticUrl}>Fazer diagnóstico gratuito <Icon name="arrow" /></a>
          <span>Contato direto comigo, seg–sex das 9h às 18h. Sem intermediários.</span>
        </div>
      </div>
    </section>
  )
}

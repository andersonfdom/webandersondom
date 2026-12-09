import { Link } from 'react-router-dom'
import { Brand } from './Header'
import { Icon } from './Icon'

export const site = {
  name: 'Anderson Domingos',
  url: 'https://andersondom.com',
  email: 'anderson@andersondom.com',
  whatsapp: '5543991903568',
  linkedin: 'https://www.linkedin.com/in/anderson-dom',
  photo: '/assets/images/anderson-domingos.jpg',
}

export function whatsappUrl(message = 'Olá, Anderson! Gostaria de conversar sobre um projeto.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div>
          <Brand footer />
          <p>Engenharia de software com visão de negócio.<br />Do problema certo à solução que faz sentido.</p>
        </div>
        <div className="footer-links">
          <span className="footer-label">EXPLORE</span>
          <Link to="/#servicos">Serviços</Link>
          <Link to="/#resultados">Resultados</Link>
          <Link to="/#portfolio">Portfólio</Link>
          <Link to="/sobre">Sobre mim</Link>
          <Link to="/blog">Blog</Link>
        </div>
        <div className="footer-links">
          <span className="footer-label">VAMOS NOS CONECTAR</span>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp <Icon name="diagonal" /></a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Icon name="diagonal" /></a>
          <a href={`mailto:${site.email}`}>E-mail <Icon name="diagonal" /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Anderson Domingos. Todos os direitos reservados.</span>
        <Link to="/privacidade">Privacidade</Link>
        <span><Icon name="pin" /> Londrina, PR · Atendimento remoto</span>
      </div>
    </footer>
  )
}

export function CallToAction() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="container cta-panel">
        <div>
          <span className="eyebrow light">VAMOS TIRAR SUA IDEIA DO PAPEL?</span>
          <h2 id="cta-title">Seu próximo passo começa<br />com uma boa conversa.</h2>
          <p>Conte o que sua empresa precisa. Vamos entender o desafio<br className="desktop-break" /> e encontrar um caminho que faça sentido.</p>
        </div>
        <div className="cta-actions">
          <Link className="button button-white" to="/contato">Conversar sobre meu projeto <Icon name="diagonal" /></Link>
          <span>Contato direto comigo. Sem intermediários.</span>
        </div>
      </div>
    </section>
  )
}

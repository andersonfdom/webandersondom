import { Link } from 'react-router-dom'
import { CallToAction } from '../components/Footer'
import { Icon } from '../components/Icon'
import { PostCard } from '../components/PostCard'
import { Seo } from '../components/Seo'
import { site } from '../components/Footer'
import articles from '../data/articles.json'

const services = [
  { icon: 'window' as const, number: '01', name: 'Criação de sites profissionais', lead: 'Sua empresa bem apresentada.\nSeu cliente encontra o caminho.', description: 'Sites institucionais com identidade, conteúdo claro e estrutura pensada para gerar credibilidade e oportunidades.', deliverables: ['Design responsivo', 'SEO técnico', 'Conteúdo e identidade'], interest: 'Criação de sites profissionais' },
  { icon: 'chart' as const, number: '02', name: 'Landing pages para vendas', lead: 'Uma página. Um objetivo.\nMais chances de converter.', description: 'Páginas focadas em uma oferta, com mensagem direta e chamadas para ação que conduzem o visitante ao próximo passo.', deliverables: ['Foco em conversão', 'Copy e chamadas', 'Integrações e métricas'], interest: 'Landing pages para vendas' },
  { icon: 'cart' as const, number: '03', name: 'Lojas virtuais', lead: 'Seu catálogo aberto.\nSuas vendas sem fronteiras.', description: 'E-commerce com experiência de compra simples, catálogo organizado e integrações para pagamento, entrega e gestão.', deliverables: ['Catálogo e checkout', 'Pagamentos e frete', 'Gestão de pedidos'], interest: 'Lojas virtuais' },
  { icon: 'connect' as const, number: '04', name: 'Automações e integrações', lead: 'Menos tarefas manuais.\nMais ferramentas conversando.', description: 'APIs e automações que conectam plataformas, reduzem retrabalho e mantêm as informações fluindo pela operação.', deliverables: ['Integração entre sistemas', 'Rotinas automatizadas', 'APIs e dados'], interest: 'Automações e integrações' },
  { icon: 'support' as const, number: '05', name: 'Manutenção e suporte', lead: 'Seu projeto acompanhado.\nSua operação protegida.', description: 'Correções, atualizações, melhorias de desempenho e acompanhamento técnico para o site evoluir com segurança.', deliverables: ['Correções e atualizações', 'Performance e segurança', 'Suporte recorrente'], interest: 'Manutenção e suporte' },
  { icon: 'code' as const, number: '06', name: 'Sistemas web personalizados', lead: 'Sua operação cresceu.\nO sistema precisa acompanhar.', description: 'Aplicações e ferramentas internas alinhadas aos seus processos, do backend à interface, sem forçar o negócio a se adaptar.', deliverables: ['Regras do seu negócio', 'Painéis e relatórios', 'Backend e interface'], interest: 'Sistemas web personalizados' },
]

const complementaryServices = [
  { name: 'Modernização e performance', interest: 'Modernização e performance' },
  { name: 'Consultoria técnica', interest: 'Consultoria técnica' },
]

const projects = [
  { name: 'NewCenter Cursos', shortName: 'NewCenter', domain: 'newcentercursos.com', category: 'Educação', type: 'Site institucional', description: 'Apresentação de cursos presenciais e online, unidades e canais de matrícula para a NewCenter.', tags: ['Cursos', 'Matrículas'], url: 'https://www.newcentercursos.com/', theme: 'coral', featured: true },
  { name: 'Múltipla Escolha Educação', shortName: 'Múltipla Escolha', domain: 'multiplaescolhaedu.com.br', category: 'Educação', type: 'Portal EAD', description: 'Portal de cursos EAD com catálogo, conteúdo institucional, blog e integrações para matrícula e parceiros.', tags: ['Catálogo EAD', 'Integrações'], url: 'https://multiplaescolhaedu.com.br/', theme: 'blue', featured: true },
  { name: 'Múltipla Escolha Viagens', shortName: 'Múltipla Viagens', domain: 'multiplaescolhaviagens.com', category: 'Turismo', type: 'Site institucional', description: 'Site de turismo com destinos, pacotes de viagem e contato para um atendimento personalizado.', tags: ['Pacotes', 'Destinos'], url: 'https://multiplaescolhaviagens.com/', theme: 'orange' },
  { name: 'Opportunity EAD', shortName: 'Opportunity', domain: 'opportunityead.com', category: 'Educação', type: 'Plataforma EAD', description: 'Plataforma de educação a distância com catálogo, planos, formulários e áreas para representantes e franqueados.', tags: ['Plataforma', 'Formulários'], url: 'https://opportunityead.com/', theme: 'green' },
  { name: 'Instrutor Elinho', shortName: 'Instrutor Elinho', domain: 'instrutorelinho.com.br', category: 'Serviços', type: 'Landing page', description: 'Página para aulas de habilitação nas categorias A e B, com pacotes, perguntas frequentes e contato pelo WhatsApp.', tags: ['Habilitação', 'WhatsApp'], url: 'https://instrutorelinho.com.br/', theme: 'gold' },
]

const faqs = [
  ['Você atende empresas de qualquer cidade?', 'Sim. O atendimento pode ser feito de forma remota, com reuniões online e comunicação direta. Estou em Londrina, no Paraná, e o formato de trabalho é alinhado conforme o projeto.'],
  ['Preciso ter o escopo do projeto pronto?', 'Não. Você pode começar explicando o problema, como funciona sua operação e o que gostaria de melhorar. A partir disso, podemos avaliar se uma etapa de diagnóstico é necessária para definir o escopo.'],
  ['Você trabalha com sistemas que já existem?', 'Sim. Integração, manutenção evolutiva, modernização e investigação de performance fazem parte da minha experiência. A viabilidade depende de uma avaliação da tecnologia, do código e do contexto do sistema.'],
  ['Quanto custa e quanto tempo leva?', 'Investimento e prazo dependem do escopo, das integrações e da complexidade. A proposta é definida depois de entender o seu cenário, com entregas e condições alinhadas antes do início.'],
  ['Como funciona o suporte depois da entrega?', 'Suporte, manutenção, documentação e acompanhamento são combinados na proposta. Assim, você sabe o que está incluído e o que pode ser contratado como uma nova etapa.'],
]

export function HomePage() {
  return (
    <main id="main">
      <Seo title="Anderson Domingos" path="/" />
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><span className="status-dot" /> TECNOLOGIA COM PROPÓSITO</span>
            <h1>Tecnologia que<br />resolve. <span>Negócios<br />que evoluem.</span></h1>
            <p className="hero-description">Desenvolvo sites, lojas e sistemas, conecto ferramentas e modernizo aplicações para sua empresa ganhar eficiência — com menos complexidade e mais resultado.</p>
            <div className="hero-actions"><Link className="button" to="/contato">Vamos falar do seu projeto <Icon name="diagonal" /></Link><a className="text-link" href="#servicos">Conheça os serviços <Icon name="arrow" /></a></div>
            <div className="hero-note"><Icon name="check" /><span>Visão de negócio. Experiência de ponta a ponta.</span></div>
          </div>
          <div className="hero-visual">
            <span className="visual-coordinate coordinate-top" aria-hidden="true">&lt;ideia&gt;</span>
            <div className="profile-card">
              <div className="profile-card-top"><span className="tiny-label">SEU PARCEIRO EM TECNOLOGIA</span><span className="profile-spark"><Icon name="code" /></span></div>
              <div className="portrait-ring"><img src={site.photo} width="200" height="200" alt="Anderson Domingos, engenheiro de software" fetchPriority="high" /></div>
              <h2>Anderson Domingos<span>Engenheiro de Software Sênior</span></h2>
              <div className="profile-tags"><span>Backend &amp; APIs</span><span>Sites &amp; plataformas</span></div>
              <div className="profile-bottom"><span className="status-dot" /> Uma conversa. Novas possibilidades. <Icon name="diagonal" /></div>
            </div>
            <div className="experience-stamp"><span>12<span>+</span></span><div>anos transformando<br />desafios em soluções</div></div>
            <span className="visual-coordinate coordinate-bottom" aria-hidden="true">&lt;/solução&gt;</span>
          </div>
        </div>
        <div className="container experience-strip">
          <p>EXPERIÊNCIA CONSTRUÍDA<br />EM GRANDES EMPRESAS</p>
          <div className="company-names" aria-label="Empresas da trajetória profissional"><span className="company-hitss">HITSS</span><span className="company-ey">EY</span><span className="company-sinqia">sinqia<span>.</span></span><span className="company-tcs">tcs<span>tata consultancy services</span></span></div>
          <Link to="/sobre">Conheça minha trajetória <Icon name="diagonal" /></Link>
        </div>
      </section>
      <section id="servicos" className="section services-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">COMO POSSO AJUDAR</span><h2>Do primeiro site<br />à próxima evolução.</h2></div><p>Soluções digitais para apresentar, vender,<br />conectar e organizar o seu negócio.</p></div>
          <div className="services-grid">{services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-top"><span className="service-icon"><Icon name={service.icon} /></span><span>{service.number}</span></div>
              <h3>{service.name}</h3><p className="service-lead">{service.lead}</p><p>{service.description}</p>
              <ul className="service-deliverables">{service.deliverables.map((item) => <li key={item}><Icon name="check" />{item}</li>)}</ul>
              <Link className="text-link" to={`/contato?servico=${encodeURIComponent(service.interest)}`}>Conversar sobre isso <span className="screen-reader-text">: {service.name}</span><Icon name="arrow" /></Link>
            </article>
          ))}</div>
          <div className="complementary-services"><span>Também posso ajudar com</span><div>{complementaryServices.map((service) => <Link key={service.interest} to={`/contato?servico=${encodeURIComponent(service.interest)}`}>{service.name}<Icon name="diagonal" /></Link>)}</div></div>
          <div className="services-note"><Icon name="chat" /><p>Não sabe por onde começar? <Link to="/contato">Vamos entender o seu cenário juntos.</Link></p></div>
        </div>
      </section>
      <section className="section affiliate-section" aria-labelledby="affiliate-title">
        <div className="container affiliate-panel">
          <div className="affiliate-copy">
            <span className="eyebrow">PRECISA COLOCAR UM SITE NO AR?</span>
            <h2 id="affiliate-title">Hospedagem com estrutura para o seu próximo passo.</h2>
            <p>Conheça a SuperDomínios, provedora de hospedagem, domínios e ferramentas para publicar seu site.</p>
            <span className="affiliate-note">Link de afiliado. Se você contratar por esta indicação, posso receber uma comissão, sem custo adicional para você.</span>
          </div>
          <a className="affiliate-banner" href="https://painel.superdominios.org/aff.php?aff=8785" target="_blank" rel="sponsored noopener noreferrer" aria-label="Conhecer a hospedagem da SuperDomínios">
            <picture>
              <source media="(max-width: 700px)" srcSet="/assets/images/superdominios-336x280.png" />
              <img src="/assets/images/superdominios-728x90.png" width="728" height="90" alt="SuperDomínios: hospedagem de sites ilimitada, criador de sites e loja virtual" loading="lazy" />
            </picture>
          </a>
        </div>
      </section>
      <section id="resultados" className="section results-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow light">EXPERIÊNCIA QUE FAZ DIFERENÇA</span><h2>Mais do que código.<br />Impacto na operação.</h2></div><p>Resultados de projetos em que atuei<br />ao longo da minha trajetória profissional.</p></div>
          <div className="results-grid">
            <article><span className="result-context">PERFORMANCE · LOGÍSTICA</span><strong>75<span>%</span></strong><h3>menos tempo de carregamento</h3><p>Páginas críticas de aproximadamente 8 para 2 segundos na Trucks Control.</p><div className="result-bar"><span /></div></article>
            <article><span className="result-context">EFICIÊNCIA · TRIBUTÁRIO</span><strong className="result-flow">4h <Icon name="arrow" /> 15min</strong><h3>de processamento de rotinas</h3><p>Redução de aproximadamente 4 horas para 15 minutos na IRTRADE.</p><div className="result-bar second"><span /></div></article>
            <article><span className="result-context">ESTABILIDADE · ÓLEO E GÁS</span><strong>30<span>%</span></strong><h3>menos incidentes críticos</h3><p>Contribuição na investigação e resolução de incidentes na Hitss Brasil.</p><div className="result-bar third"><span /></div></article>
          </div>
          <p className="results-disclaimer">Números aproximados, conforme minha experiência profissional. São resultados de contextos específicos, não uma promessa para novos projetos.</p>
        </div>
      </section>
      <section id="portfolio" className="section portfolio-section" aria-labelledby="portfolio-title">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">PORTFÓLIO</span><h2 id="portfolio-title">Projetos reais.<br />Ideias no ar.</h2></div><p>Uma seleção de sites e plataformas<br />desenvolvidos para diferentes segmentos.</p></div>
          <div className="portfolio-grid">{projects.map((project) => (
            <a className={`portfolio-card${project.featured ? ' portfolio-card-featured' : ''}`} key={project.domain} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar ${project.name} (abre em nova aba)`}>
              <div className={`portfolio-preview portfolio-theme-${project.theme}`} aria-hidden="true">
                <div className="preview-browser"><span className="preview-dots"><i /><i /><i /></span><span>{project.domain}</span><Icon name="diagonal" /></div>
                <div className="preview-canvas">
                  <span className="preview-category">{project.category}</span>
                  <strong>{project.shortName}</strong>
                  <span className="preview-type">{project.type}</span>
                  <div className="preview-lines"><i /><i /><i /></div>
                  <span className="preview-cta">Conheça <Icon name="arrow" /></span>
                  <div className="preview-orbit" />
                </div>
              </div>
              <div className="portfolio-card-body">
                <div className="portfolio-card-heading"><div><span>{project.type}</span><h3>{project.name}</h3></div><Icon name="diagonal" /></div>
                <p>{project.description}</p>
                <div className="portfolio-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </a>
          ))}</div>
          <p className="portfolio-note">Os projetos abrem em uma nova aba. As prévias são composições visuais em CSS.</p>
        </div>
      </section>
      <section className="section about-preview">
        <div className="container about-grid">
          <div className="about-editorial"><span className="eyebrow">MUITO PRAZER, ANDERSON</span><h2>Um olhar técnico.<br />Uma conversa<br /><span>de pessoa para pessoa.</span></h2><p>Sou engenheiro de software sênior, com mais de 12 anos de experiência em sistemas corporativos. Já trabalhei com desafios dos setores financeiro, tributário, de logística e de óleo e gás.</p><p>Meu trabalho é traduzir problemas complexos em soluções que façam sentido para quem usa, para quem mantém e para o negócio.</p><Link className="text-link" to="/sobre">Conheça minha trajetória <Icon name="arrow" /></Link></div>
          <div className="expertise-panel">
            <span className="tiny-label">EXPERIÊNCIA PARA IR ALÉM DA ENTREGA</span>
            <div className="expertise-item"><span>01</span><div><h3>Do legado ao próximo passo</h3><p>Modernização com atenção às regras de negócio e à continuidade da operação.</p></div></div>
            <div className="expertise-item"><span>02</span><div><h3>Qualidade desde a base</h3><p>Testes, observabilidade e boas práticas para construir software que possa evoluir.</p></div></div>
            <div className="expertise-item"><span>03</span><div><h3>Tecnologia com contexto</h3><p>Pós-graduações em Engenharia de Software e Inteligência Artificial na Prática.</p></div></div>
            <div className="tech-stack"><span>Java</span><span>Spring Boot</span><span>.NET</span><span>React</span><span>AWS</span></div>
          </div>
        </div>
      </section>
      <section className="section process-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">DO PRIMEIRO CONTATO À EVOLUÇÃO</span><h2>Clareza em cada etapa.</h2></div><p>Você acompanha as decisões.<br />O projeto avança com direção.</p></div>
          <div className="process-grid">
            <article><span className="step-number">01</span><h3>Entender</h3><p>Conversamos sobre seu negócio, o problema e o que precisa mudar.</p></article>
            <article><span className="step-number">02</span><h3>Planejar</h3><p>Alinhamos escopo, prioridades, investimento e entregas antes de começar.</p></article>
            <article><span className="step-number">03</span><h3>Construir</h3><p>Desenvolvimento com comunicação direta, validações e testes.</p></article>
            <article><span className="step-number">04</span><h3>Evoluir</h3><p>Entrega, documentação e próximos passos de acordo com o escopo combinado.</p></article>
          </div>
        </div>
      </section>
      <section className="section blog-preview">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">IDEIAS QUE AJUDAM A DECIDIR</span><h2>Tecnologia sem ruído.</h2></div><Link className="text-link" to="/blog">Todos os artigos <Icon name="arrow" /></Link></div>
          <div className="posts-grid">{articles.slice(0, 3).map((article) => <PostCard key={article.id} article={article} />)}</div>
        </div>
      </section>
      <section className="section faq-section">
        <div className="container faq-grid">
          <div><span className="eyebrow">ANTES DE COMEÇAR</span><h2>Boas perguntas.<br />Respostas diretas.</h2><p>Ficou com outra dúvida?<br /><Link to="/contato">Vamos conversar.</Link></p></div>
          <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </div>
      </section>
      <CallToAction />
    </main>
  )
}

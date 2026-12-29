import { Link } from 'react-router-dom'
import { CallToAction } from '../components/Footer'
import { Icon } from '../components/Icon'
import { PostCard } from '../components/PostCard'
import { Seo } from '../components/Seo'
import { site, whatsappUrl } from '../components/Footer'
import articles from '../data/articles.json'

const services = [
  { icon: 'window' as const, number: '01', name: 'Criação de sites profissionais', lead: 'Sua empresa bem apresentada.\nSeu cliente encontra o caminho.', description: 'Sites institucionais com identidade, conteúdo claro e estrutura pensada para gerar credibilidade e oportunidades.', deliverables: ['Design responsivo', 'SEO técnico', 'Conteúdo e identidade'], interest: 'Criação de sites profissionais' },
  { icon: 'chart' as const, number: '02', name: 'Lojas e catálogos no WhatsApp', lead: 'Cliente escolhe.\nPedido chega pronto.', description: 'Catálogo online com produtos, preços e botão que monta o pedido e envia direto para o seu WhatsApp.', deliverables: ['Produtos e preços organizados', 'Pedido montado no WhatsApp', 'Link para Instagram e Google'], interest: 'loja/catálogo no WhatsApp' },
  { icon: 'cart' as const, number: '03', name: 'Sistemas web sob medida', lead: 'Sua operação cresceu.\nO sistema precisa acompanhar.', description: 'Aplicações e ferramentas internas alinhadas aos seus processos, do backend à interface, sem forçar o negócio a se adaptar.', deliverables: ['Regras do seu negócio', 'Painéis e relatórios', 'Backend e interface'], interest: 'sistema web sob medida' },
  { icon: 'connect' as const, number: '04', name: 'Integrações e APIs', lead: 'Menos tarefas manuais.\nMais ferramentas conversando.', description: 'APIs e automações que conectam plataformas, reduzem retrabalho e mantêm as informações fluindo pela operação.', deliverables: ['Integração entre sistemas', 'Rotinas automatizadas', 'APIs e dados'], interest: 'integrações e APIs' },
  { icon: 'support' as const, number: '05', name: 'Automações', lead: 'Menos tarefa manual.\nMais tempo para vender.', description: 'Rotinas que reduzem retrabalho: avisos, follow-up, organização de pedidos e tarefas repetitivas com regra clara.', deliverables: ['Rotinas automatizadas', 'Avisos e follow-up', 'Menos retrabalho'], interest: 'automações' },
  { icon: 'code' as const, number: '06', name: 'Modernização de aplicações', lead: 'Sistema lento ou antigo.\nEvolução sem big bang.', description: 'Correções, performance, segurança e evolução gradual de aplicações existentes, preservando regras de negócio.', deliverables: ['Performance e segurança', 'Evolução gradual', 'Suporte técnico'], interest: 'modernização de aplicações' },
]

const pains = [
  { icon: 'window' as const, title: 'Minha empresa só existe no Instagram e no WhatsApp', text: 'Quem procura no Google não encontra um site próprio, não confere serviços e preços e acaba chamando o concorrente.', message: 'Olá, Anderson! Minha empresa só está no Instagram e no WhatsApp. Quero um site/catálogo próprio.' },
  { icon: 'cart' as const, title: 'Meu catálogo é foto, PDF e print', text: 'O cliente pede preço um por um, você manda foto solta e a venda esfria antes de virar pedido.', message: 'Olá, Anderson! Meu catálogo hoje é foto/PDF no WhatsApp. Quero organizar isso em um catálogo online.' },
  { icon: 'chat' as const, title: 'Pedido perdido em 200 conversas', text: 'Orçamento sem retorno, pedido sem status e cliente esperando resposta que ficou enterrada no WhatsApp.', message: 'Olá, Anderson! Estou perdendo pedidos e orçamentos nas conversas do WhatsApp. Quero organizar a entrada.' },
  { icon: 'connect' as const, title: 'Planilha, retrabalho e sistema lento', text: 'Copiar dados à mão, sistemas que não conversam e telas demoradas consomem o dia da equipe.', message: 'Olá, Anderson! Minha operação vive em planilha/retrabalho ou sistema lento. Quero entender o primeiro passo.' },
]

const complementaryServices = [
  { name: 'Landing pages para vendas', interest: 'landing page para vendas' },
  { name: 'Manutenção, suporte e performance', interest: 'manutenção, suporte e performance' },
]

const projects = [
  { name: 'Catálogo com cestinha e romaneio — demonstração', shortName: 'Cestinha + romaneio', domain: 'demonstração clicável', category: 'Demonstração', type: 'Demonstração de fluxo', description: 'Veja o fluxo funcionando: cliente escolhe produtos, ajusta quantidades, a cestinha soma e o pedido vai pronto para o WhatsApp. Demonstração, não é case de cliente pagante.', tags: ['Cestinha', 'Soma automática', 'Romaneio no WhatsApp'], url: 'https://andersonfdom.github.io/webandersondom/demos/audaz-makeup/', theme: 'green' },
  { name: 'Catálogo de produtos com preço — demonstração', shortName: 'Catálogo com preço', domain: 'demonstração clicável', category: 'Demonstração', type: 'Demonstração de fluxo', description: 'Exemplo clicável de vitrine simples: produto, preço visível e chamada para o WhatsApp sem depender de foto solta no direct. Demonstração, sem depoimento ou resultado inventado.', tags: ['Preço visível', 'Link único', 'WhatsApp'], url: 'https://andersonfdom.github.io/webandersondom/demos/ciamix/', theme: 'blue' },
  { name: 'Diagnóstico de Automação', shortName: 'Diagnóstico', domain: 'diagnostico.andersondom.com', category: 'Ferramenta gratuita', type: 'Triagem online', description: 'Quiz de 10 perguntas para estimar horas perdidas, gargalos e primeiro passo antes de investir em sistema, integração ou automação.', tags: ['10 perguntas', 'Primeiro passo'], url: 'https://diagnostico.andersondom.com/', theme: 'gold' },
]

const faqs = [
  ['Você atende empresas de qualquer cidade?', 'Sim. O atendimento pode ser feito de forma remota, com reuniões online e comunicação direta. Estou em Londrina, no Paraná, e o formato de trabalho é alinhado conforme o projeto.'],
  ['Preciso ter o escopo do projeto pronto?', 'Não. Comece pela triagem gratuita de até 15 minutos ou pelo Diagnóstico de Automação online. Você explica o problema e eu ajudo a definir o primeiro passo, sem compromisso.'],
  ['Você trabalha com sistemas que já existem?', 'Sim. Integração, manutenção evolutiva, modernização e investigação de performance fazem parte da minha experiência. A viabilidade depende de uma avaliação da tecnologia, do código e do contexto do sistema.'],
  ['Quanto custa e quanto tempo leva?', 'Site + catálogo pelo WhatsApp a partir de R$ 500, em até 7 dias, no escopo enxuto combinado. Sistemas, integrações, automações e modernização são orçados pelo escopo. Antes de fechar, você pode fazer uma triagem gratuita de até 15 minutos para entender o primeiro passo.'],
  ['Posso chamar direto no WhatsApp?', 'Sim. O WhatsApp Business é o canal mais direto para explicar o desafio e entender o próximo passo. Atendo de segunda a sexta, das 9h às 18h, de Londrina/PR e remotamente para todo o Brasil.'],
  ['Como funciona o suporte depois da entrega?', 'Suporte, manutenção, documentação e acompanhamento são combinados na proposta. Assim, você sabe o que está incluído e o que pode ser contratado como uma nova etapa.'],
]

export function HomePage() {
  return (
    <main id="main">
      <Seo title="Catálogo no WhatsApp, site para loja e sistemas sob medida | Anderson Domingos" description="Catálogo no WhatsApp e site para loja a partir de R$ 500, além de sistemas sob medida, integrações, automações e modernização. Londrina/PR e atendimento remoto nacional." path="/" />
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><span className="status-dot" /> LONDRINA/PR · ATENDIMENTO REMOTO EM TODO O BRASIL</span>
            <h1>Sua empresa vende pelo WhatsApp, mas perde pedido em foto solta e conversa?</h1>
            <p className="hero-description"><strong>Tecnologia que resolve. Negócios que evoluem.</strong> Sou Anderson Domingos, engenheiro de software. Organizo sites, lojas, sistemas, integrações, automações e modernização para sua empresa vender e operar sem retrabalho — direto com quem constrói.</p><div className="hero-offer"><strong>Site + catálogo pelo WhatsApp a partir de R$ 500</strong>{` `}<span>em até 7 dias · pagamento só após aprovar a prévia · triagem gratuita de até 15 minutos</span></div>
            <div className="hero-actions"><a className="button button-whatsapp button-large" href={whatsappUrl('Olá, Anderson! Quero uma prévia gratuita do catálogo/site da minha empresa no WhatsApp. Pode me mostrar como ficaria?')} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Quero prévia gratuita no WhatsApp</a><a className="button button-outline button-large" href="https://diagnostico.andersondom.com/" target="_blank" rel="noopener noreferrer">Diagnóstico gratuito <Icon name="arrow" /></a></div>
            <ul className="hero-trust"><li><Icon name="check" /> Direto com Anderson, sem intermediários</li><li><Icon name="check" /> Londrina/PR · remoto para todo o Brasil</li><li><Icon name="check" /> Não precisa ter o escopo pronto</li></ul>
          </div>
          <div className="hero-visual">
            <figure className="hero-photo">
              <img src={site.photoReal} width="800" height="1000" alt="Anderson Domingos, engenheiro de software, foto profissional" fetchPriority="high" />
              <figcaption><span className="status-dot" /><div><strong>Anderson Domingos</strong>{` `}<span>Engenheiro de Software · 12+ anos</span></div><a href={whatsappUrl('Olá, Anderson! Vim pelo site e quero conversar sobre um projeto.')} target="_blank" rel="noopener noreferrer" aria-label="Chamar Anderson no WhatsApp"><Icon name="chat" /></a></figcaption>
            </figure>
            <div className="experience-stamp"><span>12<span>+</span></span><div>anos transformando<br />desafios em soluções</div></div>
          </div>
        </div>
        <div className="container experience-strip">
          <p>EXPERIÊNCIA CONSTRUÍDA<br />EM GRANDES EMPRESAS</p>
          <div className="company-names" aria-label="Empresas da trajetória profissional"><span className="company-hitss">HITSS</span><span className="company-ey">EY</span><span className="company-sinqia">sinqia<span>.</span></span><span className="company-tcs">tcs<span>tata consultancy services</span></span></div>
          <Link to="/sobre">Conheça minha trajetória <Icon name="diagonal" /></Link>
        </div>
      </section>
      <section className="section tracks-section" aria-labelledby="tracks-title">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">ESCOLHA SUA TRILHA</span><h2 id="tracks-title">Vender melhor ou<br />operar sem retrabalho?</h2></div><p>Dois caminhos, mesmo contato direto.<br />Sites, lojas, sistemas, integrações, automações e modernização.</p></div>
          <div className="tracks-grid">
            <article className="track-card track-card-sales">
              <span className="track-label">PARA VENDER PELO WHATSAPP</span>
              <h3>Site para loja + catálogo no WhatsApp</h3>
              <p>Cliente vê produto e preço, monta a cestinha, o total soma sozinho e o romaneio chega pronto no seu WhatsApp.</p>
              <ul><li><Icon name="check" /> A partir de R$ 500, em até 7 dias</li><li><Icon name="check" /> Pagamento só após aprovar a prévia</li><li><Icon name="check" /> Sem mensalidade obrigatória</li></ul>
              <a className="button button-whatsapp" href={whatsappUrl('Olá, Anderson! Quero uma prévia gratuita do catálogo/site da minha empresa no WhatsApp.')} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Quero prévia gratuita no WhatsApp</a>
            </article>
            <article className="track-card">
              <span className="track-label">PARA SISTEMAS/OPERAÇÃO</span>
              <h3>Sistema sob medida, integração e modernização</h3>
              <p>Para operação em planilha, retrabalho, sistema lento ou ferramentas que não conversam. Escopo e investimento definidos antes de começar.</p>
              <ul><li><Icon name="check" /> Sistemas, APIs e automações</li><li><Icon name="check" /> Modernização sem parar a operação</li><li><Icon name="check" /> Triagem gratuita de até 15 minutos</li></ul>
              <a className="button button-outline" href={whatsappUrl('Olá, Anderson! Quero avaliar sistema sob medida, integração, automação ou modernização para minha empresa.')} target="_blank" rel="noopener noreferrer">Avaliar minha operação <Icon name="arrow" /></a>
            </article>
          </div>
        </div>
      </section>
      <section id="dores" className="section pains-section" aria-labelledby="pains-title">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">COMECE PELO PROBLEMA</span><h2 id="pains-title">O que está travando<br />sua empresa hoje?</h2></div><p>Escolha a situação mais parecida com a sua.<br />A conversa já começa no WhatsApp, com contexto.</p></div>
          <div className="pains-grid">{pains.map((pain) => (
            <a className="pain-card" key={pain.title} href={whatsappUrl(pain.message)} target="_blank" rel="noopener noreferrer">
              <span className="service-icon"><Icon name={pain.icon} /></span>
              <h3>{pain.title}</h3><p>{pain.text}</p>
              <span className="text-link">Conversar sobre isso <Icon name="arrow" /></span>
            </a>
          ))}</div>
        </div>
      </section>
      <section id="oferta" className="section offer-section" aria-labelledby="offer-title">
        <div className="container offer-grid">
          <div className="offer-copy">
            <span className="eyebrow light">OFERTA DE ENTRADA</span>
            <h2 id="offer-title">Site + catálogo pelo WhatsApp<br /><span>a partir de R$ 500, em até 7 dias.</span></h2>
            <p>Para empresa que hoje vende só pelo Instagram, foto solta e conversa. O cliente vê produtos e preços, monta o pedido e chama no seu WhatsApp já com tudo organizado.</p>
            <ul className="offer-list">
              <li><Icon name="check" /> Página profissional com sua marca e serviços</li>
              <li><Icon name="check" /> Catálogo com busca, categorias e preços</li>
              <li><Icon name="check" /> Pedido montado enviado ao WhatsApp da empresa</li>
              <li><Icon name="check" /> Link pronto para Instagram, Google e QR code</li>
              <li><Icon name="check" /> Domínio no nome da empresa e 30 dias de ajuste simples</li>
              <li><Icon name="check" /> Pagamento só após aprovar a prévia, sem mensalidade obrigatória</li>
            </ul>
            <p className="offer-note"><strong>Não entra neste escopo:</strong> loja com pagamento online, sistema sob medida, tráfego pago e produção de fotos. Isso é orçado à parte, se fizer sentido.</p>
            <div className="hero-actions">
              <a className="button button-whatsapp button-large" href={whatsappUrl('Olá, Anderson! Quero ver se o catálogo de R$ 500 serve para minha empresa. Pode me explicar o escopo?')} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Ver se o catálogo de R$ 500 serve para minha empresa</a>
              <a className="text-link light-link" href="https://diagnostico.andersondom.com/" target="_blank" rel="noopener noreferrer">Fazer diagnóstico gratuito <Icon name="arrow" /></a>
            </div>
            <p className="offer-note">Escopo enxuto combinado antes de começar. Não sabe se serve para você? Triagem gratuita de até 15 minutos no WhatsApp.</p>
          </div>
          <div className="catalog-demo" aria-label="Demonstração visual de catálogo online">
            <div className="demo-phone">
              <div className="demo-head"><span className="demo-logo">AD</span><div><strong>Catálogo da sua empresa</strong><span>demonstração · produtos de exemplo</span></div></div>
              <div className="demo-search">Buscar produto ou serviço…</div>
              <div className="demo-chips"><span className="active">Todos</span><span>Mais vendidos</span><span>Promoções</span></div>
              {[['Produto em destaque','R$ 49,90'],['Serviço mais pedido','R$ 89,90'],['Kit completo','R$ 149,90']].map(([name,price])=>(
                <div className="demo-item" key={name}><span className="demo-thumb" aria-hidden="true" /><div><strong>{name}</strong><span>{price}</span></div><span className="demo-add">Adicionar</span></div>
              ))}
              <div className="demo-cart"><span>3 itens selecionados</span><strong>Enviar pedido no WhatsApp</strong></div>
            </div>
            <p>Demonstração ilustrativa, sem cliente inventado. Na prática: cliente vê preço sem esperar resposta, pedido chega organizado no WhatsApp e o catálogo fica num link só para Instagram, Google e QR code. Seu catálogo usa seus produtos, preços e fotos reais.</p>
          </div>
        </div>
      </section>
      <section id="servicos" className="section services-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">COMO POSSO AJUDAR</span><h2>Do primeiro site<br />à próxima evolução.</h2></div><p>Soluções para apresentar, vender, conectar<br />e organizar — sem complexidade desnecessária.</p></div>
          <div className="services-grid">{services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-top"><span className="service-icon"><Icon name={service.icon} /></span><span>{service.number}</span></div>
              <h3>{service.name}</h3><p className="service-lead">{service.lead}</p><p>{service.description}</p>
              <ul className="service-deliverables">{service.deliverables.map((item) => <li key={item}><Icon name="check" />{item}</li>)}</ul>
              <a className="text-link service-cta" href={whatsappUrl(`Olá, Anderson! Tenho interesse em ${service.interest.toLowerCase()} para minha empresa. Pode me ajudar a entender o próximo passo?`)} target="_blank" rel="noopener noreferrer">Pedir conversa no WhatsApp <span className="screen-reader-text">sobre {service.name}</span><Icon name="arrow" /></a>
            </article>
          ))}</div>
          <div className="complementary-services"><span>Também posso ajudar com</span><div>{complementaryServices.map((service) => <a key={service.interest} href={whatsappUrl(`Olá, Anderson! Tenho interesse em ${service.interest.toLowerCase()} para minha empresa.`)} target="_blank" rel="noopener noreferrer">{service.name}<Icon name="diagonal" /></a>)}</div></div>
          <div className="services-note"><Icon name="chat" /><p>Não sabe por onde começar? <a href={whatsappUrl('Olá, Anderson! Não sei exatamente qual serviço preciso. Posso explicar meu cenário?')} target="_blank" rel="noopener noreferrer">Explique seu cenário no WhatsApp.</a></p></div>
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
          <div className="section-cta"><a className="button button-whatsapp" href={whatsappUrl('Olá, Anderson! Quero avaliar performance, integração ou modernização na minha empresa.')} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Avaliar meu cenário</a></div>
        </div>
      </section>
      <section id="portfolio" className="section portfolio-section" aria-labelledby="portfolio-title">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">PROVA PRÁTICA</span><h2 id="portfolio-title">Veja antes<br />de decidir.</h2></div><p>Demonstrações clicáveis e rotuladas,<br />sem cliente ou depoimento inventado.</p></div>
          <div className="portfolio-grid">{projects.map((project) => (
            <a className="portfolio-card" key={project.name} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar ${project.name} (abre em nova aba)`}>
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
          <p className="portfolio-note">Antes: foto solta, preço no direct e pedido enterrado na conversa. Depois: cliente vê preço, monta pedido e chama no WhatsApp com contexto. Demonstração ilustrativa; o seu usa produtos, preços e fotos reais da sua empresa.</p>
          <div className="section-cta"><a className="button button-whatsapp" href={whatsappUrl('Olá, Anderson! Vi seu portfólio e quero conversar sobre um site ou plataforma para minha empresa.')} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Quero um projeto assim</a></div>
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
            <div className="tech-stack"><span>Java</span><span>Spring Boot</span><span>.NET/C#</span><span>React</span><span>Angular</span><span>APIs REST</span><span>Kafka</span><span>AWS</span><span>Kubernetes</span><span>PostgreSQL</span></div>
          </div>
        </div>
      </section>
      <section className="section process-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">DO PRIMEIRO CONTATO À EVOLUÇÃO</span><h2>Clareza em cada etapa.</h2></div><p>Você acompanha as decisões.<br />O projeto avança com direção.</p></div>
          <div className="process-grid">
            <article><span className="step-number">01</span><h3>Triagem gratuita</h3><p>Até 15 minutos no WhatsApp, ou pelo diagnóstico online, para entender o problema e o primeiro passo.</p></article>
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
          <div><span className="eyebrow">ANTES DE COMEÇAR</span><h2>Boas perguntas.<br />Respostas diretas.</h2><p>Ficou com outra dúvida?<br /><a href={whatsappUrl('Olá, Anderson! Tenho uma dúvida sobre um projeto para minha empresa.')} target="_blank" rel="noopener noreferrer">Pergunte direto no WhatsApp.</a></p></div>
          <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </div>
      </section>
      <CallToAction />
    </main>
  )
}

import { Link } from 'react-router-dom'
import { CallToAction, site, whatsappUrl } from '../components/Footer'
import { Icon } from '../components/Icon'
import { Seo } from '../components/Seo'

const career = [
  ['2025 — atual', 'Hitss Brasil', 'Analista Desenvolvedor Web IV', 'Desenvolvimento e modernização de sistemas de óleo e gás com Java, Spring Boot, APIs, Kafka e AWS. Qualidade, observabilidade e investigação de incidentes.'],
  ['2023 — 2025', 'EY', 'Especialista II em Desenvolvimento de Soluções de TI', 'Evolução de aplicações corporativas, modernização de sistemas legados, integrações e automação de entregas.'],
  ['2022 — 2023', 'Sinqia', 'Desenvolvedor Sênior', 'Modernização de sistemas financeiros, migração de funcionalidades de VB6 para ASP.NET Core e Angular, preservando regras de negócio.'],
  ['2021 — 2022', 'Tata Consultancy Services', 'Analista Desenvolvedor Sênior', 'Sustentação de sistemas com C#, ASP.NET Core, AngularJS e SQL Server, com correção de incidentes e documentação.'],
  ['2020 — 2021', 'Trucks Control', 'Analista Programador Web Pleno', 'Desenvolvimento de plataforma de logística e otimização do carregamento de páginas críticas.'],
  ['2020', 'IRTRADE Assessoria Tributária', 'Desenvolvedor Pleno', 'Modernização de sistemas tributários e redução do tempo de processamento de rotinas.'],
  ['2014 — 2020', 'Exactus Software & Medsafe Solution', 'Programador', 'Sistemas ERP e aplicações web, manutenção de regras de negócio e evolução de rotinas SQL.'],
]

export function AboutPage() {
  return (
    <main id="main">
      <Seo title="Sobre Anderson Domingos, engenheiro de software sênior" description="Conheça Anderson Domingos, engenheiro de software sênior em Londrina/PR, com mais de 12 anos em sistemas corporativos, APIs, integração de sistemas, automação e modernização. Atendimento remoto no Brasil." path="/sobre" />
      <section className="page-hero"><div className="container about-page-hero"><div><span className="eyebrow">TECNOLOGIA É FEITA POR PESSOAS</span><h1>Prazer, Anderson.<br /><span>Seu parceiro técnico.</span></h1><p>Engenheiro de software sênior, 12+ anos de experiência.<br />Você fala direto com quem entende o problema e constrói a solução.</p><div className="hero-actions"><a className="button button-whatsapp" href={whatsappUrl('Olá, Anderson! Vi sua trajetória no site e quero conversar sobre um projeto.')} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Chamar no WhatsApp</a><Link className="text-link" to="/diagnostico">Fazer diagnóstico gratuito <Icon name="arrow" /></Link><a className="text-link" href="#trajetoria">Ver trajetória <Icon name="arrow" /></a></div></div><img className="about-portrait" src={site.photo} width="200" height="200" alt="Anderson Domingos, engenheiro de software sênior em Londrina/PR" fetchPriority="high" decoding="async" /></div></section>
      <section className="section"><div className="container about-grid">
        <div className="entry-content about-intro">
          <h2>Software precisa fazer sentido para o negócio.</h2>
          <p>Sou Anderson Fernando Domingos, engenheiro de software sênior em Londrina, no Paraná. Minha experiência reúne desenvolvimento, integração e modernização de sistemas corporativos nos setores de óleo e gás, financeiro, tributário e logística.</p>
          <p>Ao longo de mais de 12 anos, trabalhei tanto na evolução de sistemas legados quanto na construção de aplicações com Java, Spring Boot, .NET e tecnologias web. Essa vivência me ensinou a olhar além do código: entender a operação é parte essencial de escolher uma boa solução.</p>
          <p>Atuo com foco em qualidade de software, desempenho, observabilidade e entregas que possam evoluir. A proposta é trabalhar com clareza de escopo, comunicação direta e atenção ao que realmente precisa mudar no seu cenário.</p>
          <a className="button button-whatsapp" href={whatsappUrl('Olá, Anderson! Quero explicar um desafio da minha empresa.')} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Explicar meu desafio</a>
        </div>
        <div className="expertise-panel"><span className="eyebrow">REPERTÓRIO TÉCNICO</span><h2>Profundidade no backend.<br />Visão do todo.</h2><h3>Backend &amp; arquitetura</h3><p>Java, Spring Boot, APIs REST, microsserviços, Kafka e .NET/C#.</p><h3>Interfaces &amp; experiência</h3><p>React, Angular, TypeScript e JavaScript.</p><h3>Cloud, dados &amp; qualidade</h3><p>AWS, Docker, Kubernetes, PostgreSQL, Oracle, SQL Server, testes e CI/CD.</p><div className="tech-stack"><span>Visão de negócio</span><span>Comunicação direta</span></div></div>
      </div></section>
      <section id="trajetoria" className="section career-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">UMA TRAJETÓRIA EM EVOLUÇÃO</span><h2>Experiência em cenários reais.</h2></div><p>Empresas e projetos que fazem parte<br />da minha história profissional.</p></div><div className="career-list">{career.map(([period, company, role, description]) => <article className="career-item" key={`${period}-${company}`}><span>{period}</span><div><h3>{company}</h3><strong>{role}</strong><p>{description}</p></div><Icon name="diagonal" /></article>)}</div><p className="career-note">Experiências anteriores em desenvolvimento e suporte complementam essa trajetória desde 2007.</p></div></section>
      <section className="section"><div className="container"><span className="eyebrow">APRENDER PARA CONTINUAR EVOLUINDO</span><h2>Formação que soma à prática.</h2><div className="education-grid"><article><span>2024 · PÓS-GRADUAÇÃO</span><h3>Inteligência Artificial na Prática</h3><p>Faculdade Metropolitana</p></article><article><span>2015 · PÓS-GRADUAÇÃO</span><h3>Engenharia de Software com UML</h3><p>UniFil</p></article><article><span>2011 · GRADUAÇÃO</span><h3>Análise e Desenvolvimento de Sistemas</h3><p>UNOPAR</p></article></div></div></section>
      <CallToAction />
    </main>
  )
}

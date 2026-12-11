import { Link } from 'react-router-dom'
import { CallToAction } from '../components/Footer'
import { Icon } from '../components/Icon'
import { Seo } from '../components/Seo'
import { site, whatsappUrl } from '../components/site'

const steps = [
  {
    number: '01',
    title: 'Responda 10 perguntas',
    text: 'Segmento, equipe, planilhas, pedidos, atendimento, ERP/notas, site, integrações e tempo gasto em tarefas manuais.',
  },
  {
    number: '02',
    title: 'Veja onde está o gargalo',
    text: 'O resultado estima horas perdidas por mês, mostra a maturidade digital e aponta os 3 pontos que mais merecem atenção.',
  },
  {
    number: '03',
    title: 'Escolha o primeiro passo',
    text: 'Você recebe uma recomendação inicial — site, loja, sistema, integração, automação ou modernização — para começar enxuto.',
  },
]

const receives = [
  'Estimativa transparente de horas manuais por mês',
  'Nível de maturidade digital: inicial, intermediário ou avançado',
  'Três gargalos principais da operação',
  'Primeiro passo recomendado, sem reescrever tudo de uma vez',
  'Caminho direto para uma triagem gratuita de até 15 minutos',
]

const faqs = [
  ['O diagnóstico é gratuito?', 'Sim. Você responde online, sem cadastro para começar, e vê o resultado na hora.'],
  ['Ele substitui uma análise técnica completa?', 'Não. É uma leitura inicial e orientativa para priorizar. Escopo, investimento e prazo de um projeto só são fechados depois de entender o contexto real da empresa.'],
  ['Preciso já saber qual sistema quero?', 'Não. O diagnóstico foi feito justamente para quem sente retrabalho, atraso ou falta de controle, mas ainda não sabe se precisa de site, automação, integração ou sistema novo.'],
  ['O que acontece depois do resultado?', 'Se fizer sentido, você chama no WhatsApp Business e pede uma triagem gratuita de até 15 minutos para validar o gargalo e definir o menor primeiro passo.'],
]

export function DiagnosticPage() {
  return (
    <main id="main">
      <Seo
        title="Diagnóstico de Automação para Empresas"
        description="Descubra em poucos minutos onde planilhas, retrabalho e sistemas desconectados estão custando tempo para sua empresa. Diagnóstico gratuito com gargalos, estimativa de horas perdidas e próximo passo."
        path="/diagnostico"
      />
      <section className="diagnostic-hero">
        <div className="container diagnostic-hero-grid">
          <div>
            <span className="eyebrow light">DIAGNÓSTICO GRATUITO · AUTOMAÇÃO PARA EMPRESAS</span>
            <h1>Planilha copiada à mão<br />é custo escondido.<br /><span>Descubra o seu gargalo.</span></h1>
            <p>Se pedidos, orçamentos, atendimento e controles vivem soltos entre planilhas, WhatsApp e sistemas que não conversam, sua equipe perde horas toda semana. Faça o diagnóstico e veja por onde começar.</p>
            <div className="diagnostic-actions">
              <a className="button button-gold button-large" href="#fazer-diagnostico">Começar agora <Icon name="arrow" /></a>
              <a className="button button-whatsapp button-large" href={whatsappUrl('Olá, Anderson! Quero fazer o diagnóstico de automação da minha empresa e entender o próximo passo.')} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Falar no WhatsApp</a>
            </div>
            <ul className="diagnostic-trust">
              <li><Icon name="check" /> Gratuito e online</li>
              <li><Icon name="check" /> 10 perguntas rápidas</li>
              <li><Icon name="check" /> Sem promessa milagrosa</li>
            </ul>
          </div>
          <aside className="diagnostic-hero-card" aria-label="Resumo do diagnóstico">
            <span className="tiny-label">O QUE VOCÊ RECEBE</span>
            <ul>
              {receives.map((item) => <li key={item}><Icon name="check" />{item}</li>)}
            </ul>
            <p>Tecnologia que resolve. Negócios que evoluem.</p>
          </aside>
        </div>
      </section>

      <section className="section diagnostic-steps-section" aria-labelledby="diagnostic-steps-title">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow">COMO FUNCIONA</span><h2 id="diagnostic-steps-title">Clareza antes<br />de investir.</h2></div>
            <p>Primeiro entender a dor e o impacto.<br />Depois escolher a menor entrega que resolve.</p>
          </div>
          <div className="diagnostic-steps">
            {steps.map((step) => (
              <article key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="fazer-diagnostico" className="section diagnostic-frame-section" aria-labelledby="diagnostic-frame-title">
        <div className="container">
          <div className="diagnostic-frame-heading">
            <div>
              <span className="eyebrow">FAÇA AGORA</span>
              <h2 id="diagnostic-frame-title">Diagnóstico de Automação<br />para Empresas</h2>
            </div>
            <p>Se a ferramenta não carregar aqui, abra em tela cheia em <a href={site.diagnosticUrl} target="_blank" rel="noopener noreferrer">diagnostico.andersondom.com</a>.</p>
          </div>
          <div className="diagnostic-frame-shell">
            <iframe
              className="diagnostic-frame"
              src={site.diagnosticUrl}
              title="Diagnóstico de Automação para Empresas"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <div className="diagnostic-fallback">
            <p>Prefere abrir fora do site ou teve algum problema no carregamento?</p>
            <div>
              <a className="button button-gold" href={site.diagnosticUrl} target="_blank" rel="noopener noreferrer">Abrir diagnóstico em tela cheia <Icon name="diagonal" /></a>
              <a className="button button-whatsapp" href={whatsappUrl('Olá, Anderson! Fiz ou quero fazer o diagnóstico de automação. Pode me ajudar a interpretar o próximo passo?')} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Pedir triagem no WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section diagnostic-faq-section" aria-labelledby="diagnostic-faq-title">
        <div className="container faq-grid">
          <div>
            <span className="eyebrow">ANTES DE COMEÇAR</span>
            <h2 id="diagnostic-faq-title">Perguntas diretas.<br />Respostas honestas.</h2>
            <p>Quer conversar antes? <Link to="/contato">Prepare um resumo</Link> ou chame direto no WhatsApp Business.</p>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </main>
  )
}

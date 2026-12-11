import { Link } from 'react-router-dom'
import { Icon } from './Icon'
import { site, whatsappUrl } from './site'

const highlights = [
  'Estimativa de horas perdidas por mês',
  'Nível de maturidade digital da operação',
  'Os 3 gargalos que mais merecem atenção',
  'Primeiro passo enxuto, sem trocar tudo de uma vez',
]

export function DiagnosticPromo() {
  return (
    <section id="diagnostico" className="section diagnostic-promo-section" aria-labelledby="diagnostic-promo-title">
      <div className="container diagnostic-promo">
        <div className="diagnostic-promo-copy">
          <span className="eyebrow light">DIAGNÓSTICO GRATUITO · POUCOS MINUTOS</span>
          <h2 id="diagnostic-promo-title">Sua empresa perde quantas horas<br />com planilha e retrabalho?</h2>
          <p>Responda 10 perguntas sobre pedidos, atendimento, sistemas e tarefas manuais. Você recebe uma leitura inicial dos gargalos e do próximo passo mais sensato — sem compromisso e sem promessa milagrosa.</p>
          <ul className="diagnostic-highlights">
            {highlights.map((item) => <li key={item}><Icon name="check" />{item}</li>)}
          </ul>
          <div className="diagnostic-actions">
            <Link className="button button-gold button-large" to="/diagnostico">Começar diagnóstico gratuito <Icon name="arrow" /></Link>
            <a className="diagnostic-whatsapp-link" href={whatsappUrl('Olá, Anderson! Quero fazer o diagnóstico de automação da minha empresa e entender o próximo passo.')} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Prefiro falar no WhatsApp</a>
          </div>
          <span className="diagnostic-note">Resultado orientativo. Depois, se fizer sentido, você pode pedir uma triagem gratuita de até 15 minutos comigo.</span>
        </div>
        <div className="diagnostic-scorecard" aria-label="Exemplo ilustrativo do resultado do diagnóstico">
          <div className="diagnostic-scorecard-top"><span>LEITURA INICIAL</span><span className="diagnostic-live-dot" aria-hidden="true" /></div>
          <strong>Onde o tempo está escapando?</strong>
          <div className="diagnostic-meter"><span>Planilhas e conferência manual</span><i><b style={{ width: '82%' }} /></i></div>
          <div className="diagnostic-meter"><span>Sistemas que não conversam</span><i><b style={{ width: '64%' }} /></i></div>
          <div className="diagnostic-meter"><span>Pedidos e atendimento soltos</span><i><b style={{ width: '48%' }} /></i></div>
          <div className="diagnostic-next-step"><span>PRÓXIMO PASSO SUGERIDO</span><p>Começar pela automação ou integração que elimina o maior retrabalho, em uma primeira entrega enxuta.</p></div>
          <a href={site.diagnosticUrl} target="_blank" rel="noopener noreferrer">diagnostico.andersondom.com <Icon name="diagonal" /></a>
        </div>
      </div>
    </section>
  )
}

import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'

export function PrivacyPage() {
  return (
    <main id="main" className="standard-page">
      <Seo title="Política de privacidade" description="Política de privacidade do site de Anderson Domingos: como informações compartilhadas no site, diagnóstico e canais de contato são tratadas." path="/privacidade" />
      <header className="page-hero"><div className="container narrow"><span className="eyebrow">ANDERSON DOMINGOS</span><h1>Política de privacidade</h1></div></header>
      <div className="container narrow entry-content page-content">
        <p>Esta página explica como as informações são tratadas neste site profissional de Anderson Fernando Domingos. Última atualização: 19 de novembro de 2026.</p>
        <h2>Contato e dados que você escolhe compartilhar</h2>
        <p>O formulário de projeto prepara uma mensagem no seu próprio navegador. Ele não envia os campos para o servidor do site e não salva o conteúdo em banco de dados, cookies ou armazenamento local. O resumo é repassado ao WhatsApp quando você escolhe abrir a conversa. O envio da mensagem é confirmado por você no aplicativo.</p>
        <p>Ao entrar em contato por WhatsApp ou e-mail, você pode compartilhar nome, empresa e informações sobre o projeto. Esses dados são utilizados para responder à sua solicitação, avaliar o serviço e, se for o caso, elaborar uma proposta ou dar andamento à contratação. Não inclua senhas, documentos pessoais ou informações confidenciais de terceiros no primeiro contato.</p>
        <h2>Finalidade e conservação</h2>
        <p>As informações recebidas nos canais de contato são tratadas para responder à sua solicitação e realizar procedimentos preliminares relacionados a uma possível contratação. Quando houver contrato, também podem ser necessárias para executar o serviço e cumprir obrigações legais. A conservação deve se limitar ao tempo necessário para essas finalidades, respeitando obrigações aplicáveis.</p>
        <h2>Serviços externos</h2>
        <p>WhatsApp, e-mail e LinkedIn são serviços externos com regras próprias de privacidade. Os dados só são compartilhados com esses destinos quando você utiliza os respectivos links ou canais. Não há incorporação de feeds dessas plataformas nas páginas deste site.</p>
        <h2>Cookies e registros técnicos</h2>
        <p>Este site não instala rastreadores publicitários ou ferramentas de análise de audiência. A fonte e a foto de perfil são carregadas localmente. O servidor de hospedagem pode registrar informações técnicas de acesso, como endereço IP, data e página solicitada, para operação e segurança.</p>
        <p>Novos serviços de publicidade e análise de audiência podem alterar esse comportamento. Esta política deve ser revisada antes de ativá-los.</p>
        <h2>Seus direitos e como entrar em contato</h2>
        <p>Para solicitar informações sobre o tratamento de dados, acesso, correção ou eliminação quando aplicável, entre em contato com Anderson Fernando Domingos pelo e-mail <a href="mailto:anderson@andersondom.com">anderson@andersondom.com</a>. Obrigações legais podem exigir a conservação de determinados registros.</p>
        <p><Link to="/contato">Falar sobre privacidade</Link> · <Link to="/">Voltar para o início</Link></p>
      </div>
    </main>
  )
}

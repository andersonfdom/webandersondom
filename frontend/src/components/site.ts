export const site = {
  name: 'Anderson Domingos',
  url: 'https://andersondom.com',
  email: 'anderson@andersondom.com',
  whatsapp: '5543991903568',
  whatsappDisplay: '+55 43 99190-3568',
  linkedin: 'https://www.linkedin.com/in/anderson-dom',
  instagram: 'https://www.instagram.com/andersondom.dev/',
  github: 'https://github.com/andersonfdom',
  youtube: 'https://www.youtube.com/@andersonfdomingos',
  address: 'Londrina/PR · atendimento remoto nacional',
  hours: 'Segunda a sexta, das 9h às 18h',
  photo: '/assets/images/anderson-domingos.jpg',
  photoReal: '/assets/images/anderson-domingos-real.jpg',
  diagnosticUrl: 'https://diagnostico.andersondom.com/',
  diagnosticAppUrl: 'https://diagnostico-de-automacao-para-empresas.hotmart.app/',
}

export function whatsappUrl(message = 'Olá, Anderson! Gostaria de conversar sobre um projeto.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

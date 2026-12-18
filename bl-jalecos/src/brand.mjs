const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
if (!host && process.env.VERCEL) throw new Error('Defina SITE_URL com a URL pública do projeto e faça um novo deploy.')
const site = new URL(host ? (host.includes('://') ? host : 'https://' + host) : 'http://localhost:3000')
if (!['https:', 'http:'].includes(site.protocol)) throw new Error('Endereço inválido em SITE_URL')
const base = site.origin + '/'
export {base}
export const brand = {
  name: 'BL Jalecos',
  title: 'BL Jalecos | Jalecos e Scrubs em Paracuru-CE',
  description: 'Conheça a BL Jalecos. Jalecos e scrubs com estilo para sua rotina profissional. Modelos a pronta entrega, atendimento pelo WhatsApp e vendas em Paracuru e região.',
  city: 'Paracuru', state: 'CE',
}
export const nav = {inicio:'Início', jalecos:'Jalecos', scrubs:'Scrubs', sobre:'Sobre a BL', medidas:'Guia de Medidas', contato:'Contato'}
export const instagram = 'https://www.instagram.com/brunaluizscrubejaleco/'
export const phones = ['+55 85 99164-7506', '+55 85 8170-9738']
export const messages = {
  contato:'Quero conhecer os modelos de jalecos e scrubs. Podem me ajudar?',
  jalecos:'Gostaria de conhecer os modelos de jalecos disponíveis. Podem me enviar fotos e valores?',
  scrubs:'Gostaria de conhecer os modelos de scrubs disponíveis. Podem me enviar fotos e valores?',
  medidas:'Preciso de ajuda para escolher meu tamanho. Quais medidas devo enviar?',
  entrega:'Gostaria de consultar a disponibilidade e as condições de entrega para a minha cidade.',
}
export function whatsapp(phone, message) {
  return 'https://wa.me/'+phone.replace(/\D/g,'')+'?text='+encodeURIComponent('Olá! Conheci a BL Jalecos pelo site. '+message)
}

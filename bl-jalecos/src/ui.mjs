import {whatsapp,phones,instagram,nav,messages} from './brand.mjs'
import {categories} from './catalog.mjs'
const icons = {
  insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.5" cy="6.6" r=".6" fill="currentColor"/>',
  whats:'<path d="M21.6 11.8A9.6 9.6 0 0 1 7.4 20.3L2 21.8l1.5-5.2A9.6 9.6 0 1 1 21.6 11.8Z"/><path fill="currentColor" stroke="none" d="M8.2 6.8c.23-.1.94-.12 1.16-.03.39.16 1.44 2.68 1.45 2.93.02.45-.79 1.17-1.01 1.5-.17.26.06.53.28.87.87 1.34 1.86 2.17 3.35 2.83.31.14.48.07.7-.18l1.1-1.36c.19-.22.38-.21.7-.09l2.51 1.22c.28.16.28.37.24.71-.2 1.76-1.75 2.73-3.53 2.45-3.6-.57-7.65-4.11-8.37-7.44-.26-1.23.33-2.82 1.42-3.41Z"/>',
  pin:'<path d="M19.5 10c0 5.4-7.5 12-7.5 12S4.5 15.4 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  hanger:'<path d="M9.4 6a2.6 2.6 0 1 1 3.7 2.4c-1 .5-1.1 1.2-1.1 2.4L2.6 17a1.1 1.1 0 0 0 .6 2h17.6a1.1 1.1 0 0 0 .6-2L12 10.8"/>',
  talk:'<path d="M20 11a8.5 8.5 0 0 1-8.5 8.5 10 10 0 0 1-4-.9L3 20l1.3-4.5A8.5 8.5 0 1 1 20 11Z"/><path d="M8 10h7m-7 3h4"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18.5h4"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  menu:'<path d="M2 6h20M2 12h20M2 18h20"/>'
}
export const icon = key=>`<svg aria-hidden="true" class="icon ${key}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`
export const logo = '<a href="#inicio" class="logo" aria-label="BL Jalecos, início"><b>bl</b> jalecos</a>'
export const navigation = Object.entries(nav).map(([key,label])=>`<a href="#${key}">${label}</a>`).join('')
export const label = text=>`<div class="label">${text}</div>`
export const outside = 'target="_blank" rel="noopener noreferrer"'
export function social(text='',cls=''){
  return `<a class="${cls}" href="${instagram}" ${outside} ${text?'':'aria-label="Instagram da BL Jalecos"'}>${icon('insta')}${text}</a>`
}
export function chat(text, key='contato', cls='btn', message=messages[key]){
  const urls = phones.map(phone=>whatsapp(phone,message))
  return `<a href="${urls[0]}" data-alternative="${urls[1]}" class="${cls}" ${outside} aria-haspopup="dialog" ${text?'':'aria-label="Falar pelo WhatsApp"'}>${icon('whats')}${text}</a>`
}
export const photo=(name,alt)=>`<img loading="lazy" src="img/${name}.webp" width="557" height="697" alt="${alt}">`
export function category(c){
  return `<article id="${c.id}">${photo(c.image,c.alt)}<h3>${c.name}</h3><p>${c.description}</p>${chat('Conhecer modelos',c.id,'action')}</article>`
}
export function highlight(item){
  const product = item.variants !== undefined
  const media = product ? item.images[0] : {src:item.image,alt:item.alt}
  const request = product ? 'Gostaria de saber mais sobre '+item.name+'.' : 'Vi a inspiração de '+item.interest+' e gostaria de conhecer opções semelhantes.'
  return `<article>${photo(media.src,media.alt)}<small>${categories.find(c=>c.id===item.category).name}</small><h3>${item.name}</h3>${item.description?'<p>'+item.description+'</p>':''}${chat('Consultar disponibilidade','consulta','action',request+' Podem informar disponibilidade, tamanhos e valores?')}</article>`
}
export const feature = ([key,title,text])=>`<div>${icon(key)}<h3>${title}</h3><p>${text}</p></div>`

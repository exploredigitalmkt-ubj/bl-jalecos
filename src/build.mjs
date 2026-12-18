import {writeFileSync} from 'node:fs'
import {brand,base,phones,instagram,messages,whatsapp} from './brand.mjs'
import {categories,editorial,products} from './catalog.mjs'
import {icon,logo,chat,photo,navigation,social,label,category,feature,highlight,outside} from './ui.mjs'
const organization = {
  '@context':'https://schema.org','@type':'Organization', name:brand.name,url:base,
  sameAs:[instagram], telephone:phones, address:{'@type':'PostalAddress',addressLocality:brand.city,addressRegion:brand.state,addressCountry:'BR'}
}
const benefits = [
  ['hanger','Pronta entrega','Consulte os modelos disponíveis.'],
  ['talk','Atendimento personalizado','Converse diretamente com a equipe.'],
  ['pin','Vendas regionais','Estamos em Paracuru e atendemos a região.'],
  ['phone','Contato fácil','Fale pelo WhatsApp ou Instagram.']
]
const numbers = phones.map((n,i)=>`<a href="${whatsapp(n,messages.contato)}" ${outside}>${icon('whats')}<span>WhatsApp ${i+1}</span> ${n}</a>`).join('')
const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${brand.title}</title>
<meta name="description" content="${brand.description}">
<meta name="theme-color" content="#F8F6F1">
<link rel="canonical" href="${base}">
<link rel="icon" href="bl.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="BL Jalecos">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${brand.title}">
<meta property="og:description" content="${brand.description}">
<meta property="og:url" content="${base}">
<meta property="og:image" content="${base}img/proposito.webp">
<meta property="og:image:alt" content="Modelo com jaleco branco de lapela">
<script type="application/ld+json">${JSON.stringify(organization)}</script>
<link rel="stylesheet" href="style.css">
<script src="page.js" defer></script>
</head>
<body id="inicio">
<a href="#principal" class="skip">Pular para o conteúdo</a>
<header>
  <div class="wrap bar">
    ${logo}
    <nav id="menu" aria-label="Principal">${navigation}</nav>
    <div class="tools">${social('','ig')}${chat('Atendimento','contato','btn headbtn')}
      <button class="toggle" aria-label="Menu de navegação" aria-controls="menu" aria-expanded="false">${icon('menu')}${icon('close')}</button>
    </div>
  </div>
</header>
<main id="principal">
  <section class="hero" aria-labelledby="titulo">
    <img class="cover" width="1774" height="887" fetchpriority="high" src="img/proposito.webp" alt="Modelo de jaleco branco acinturado com blusa bege e a mão no bolso">
    <div class="wrap">
      <div class="copy">
        ${label('BL JALECOS · MODA PROFISSIONAL')}
        <h1 id="titulo">Vista seu <br>propósito<span>.</span></h1>
        <p class="lead">Elegância, conforto e identidade para acompanhar você em cada momento da sua jornada profissional.</p>
        <p>Jalecos e scrubs para quem acredita que vestir bem também faz parte da sua profissão.</p>
        <div class="buttons"><a class="btn" href="#colecoes">Conheça nossos modelos</a>${chat('Fale com a BL','contato','btn outline')}</div>
      </div>
    </div>
  </section>
  <section id="sobre" class="wrap split section">
    ${photo('editorial-0','Detalhe da lapela e da textura do tecido de um jaleco branco')}
    <div>${label('Sobre a BL')}
    <h2>Sua profissão merece uma nova forma de vestir.</h2>
    <p>A BL Jalecos acredita que o vestuário profissional vai além da função. É uma expressão de identidade, personalidade e propósito.</p>
    <p>Por isso, reunimos modelos de jalecos e scrubs que valorizam a presença profissional e acompanham você na rotina de trabalho.</p>
    <p>Nossa proposta é aproximar estilo e vestuário profissional, oferecendo opções para quem deseja trabalhar com personalidade.</p></div>
  </section>
  <section id="colecoes" class="collections section">
    <div class="wrap">
      <div class="center">${label('Coleções')}<h2>Encontre seu estilo profissional.</h2></div>
      <div class="duo">${categories.map(category).join('')}</div>
    </div>
  </section>
  <section class="wrap section">
    ${label(products.length?'Destaques':'Inspirações')}<h2>Escolhas que combinam com você.</h2>
    ${products.length?'':'<p>Imagens ilustrativas. Consulte a equipe para conhecer os modelos disponíveis.</p>'}
    <div class="trio">${(products.length?products:editorial).map(highlight).join('')}</div>
  </section>
  <section class="navy manifesto">
    <div class="wrap split">
      <div>${label('Manifesto BL')}<h2>Além do uniforme.</h2>
        <p>Acreditamos que vestir bem é também uma forma de expressar quem somos.</p>
        <p>A profissão faz parte da nossa identidade. E cada detalhe daquilo que vestimos pode transmitir confiança, personalidade e elegância.</p>
        <p>BL Jalecos. Vista seu propósito.</p></div>
      ${photo('estilo-2','Costura do decote em V de um scrub azul-marinho')}
    </div>
  </section>
  <section class="section wrap center"><h2>Uma experiência pensada para você.</h2>
    <div class="features">${benefits.map(feature).join('')}</div>
  </section>
  <section id="medidas" class="sand">
    <div class="split wrap">
      ${photo('estilo-3','Fita métrica e botões sobre tecido branco')}
      <div>${label('Guia de medidas')}<h2>Encontre o tamanho ideal.</h2>
      <p>Cada detalhe importa na hora de escolher uma peça para acompanhar sua rotina profissional.</p>
      <p>Consulte nossa equipe para obter informações sobre medidas, tamanhos e disponibilidade dos modelos.</p>
      ${chat('Consultar tamanhos','medidas')}</div>
    </div>
  </section>
  <div class="wrap duo section services">
    <section>${label('Paracuru · CE')}<h2>A BL chega até você.</h2>
      <p>Estamos em Paracuru, no Ceará, atendendo clientes da região com vendas e entregas de moda profissional.</p>
      <p>Entre em contato para consultar disponibilidade dos modelos e condições de entrega para sua cidade.</p>
      ${chat('Consultar entrega','entrega','action')}</section>
    <section>${label('Instagram')}<h2>Inspire-se. Conheça a BL.</h2>
      <p>Acompanhe nossos modelos, novidades e opções de moda profissional.</p>
      <p><a href="${instagram}" ${outside}>@brunaluizscrubejaleco</a></p>
      ${social('Seguir no Instagram','action')}</section>
  </div>
  <section id="contato" class="center section sand">
    <div class="wrap">${label('Contato')}<h2>Seu próximo look profissional começa aqui.</h2>
      <p>Conheça nossos modelos de jalecos e scrubs. Nossa equipe está pronta para ajudar você a encontrar a opção ideal.</p>
      <div class="buttons">${chat('Converse pelo WhatsApp')}${social('Siga a BL no Instagram','btn outline')}</div>
    </div>
  </section>
</main>
<footer class="navy">
  <div class="wrap">
    <div class="footgrid">
      <div>${logo}<p>Moda profissional em Paracuru-CE.<br>Vendas e entregas na região.</p></div>
      <nav aria-label="Rodapé">${navigation}</nav>
      <div class="numbers">${numbers}${social('@brunaluizscrubejaleco')}</div>
    </div>
    <div class="copyright">© <span id="year">${new Date().getFullYear()}</span> BL Jalecos. Todos os direitos reservados.</div>
  </div>
</footer>
${chat('','contato','floating')}
<dialog aria-labelledby="dialog-title">
  <form method="dialog"><button aria-label="Fechar">${icon('close')}</button></form>
  ${label('WhatsApp')}
  <h2 id="dialog-title">Fale com a BL</h2>
  <p>Escolha um número para iniciar a conversa.</p>
  <div class="numbers">${numbers}</div>
</dialog>
</body></html>`
writeFileSync('dist/index.html',html)
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+base+'</loc></url></urlset>')
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n')

# BL Jalecos na Vercel

Extraia o ZIP em uma pasta. Para conferir o site antes de publicar, abra public/index.html. Para editar os textos e dados, altere os arquivos de src. O processo de publicação gera o HTML novamente.

## Pelo terminal

1. Instale o Node.js LTS pelo site https://nodejs.org/ e abra o terminal na pasta que contém vercel.json.
2. Execute `npx vercel@latest login` e entre na sua conta.
3. Execute `npx vercel@latest` para gerar uma prévia. Escolha a conta, crie um projeto e mantenha `./` como diretório. Aceite as configurações de compilação do arquivo vercel.json.
4. Confira a prévia. Teste o menu e os dois números do WhatsApp em celular, tablet e computador. As imagens são ilustrativas e a assinatura é provisória. Troque-as pelos arquivos autorizados antes de divulgar comercialmente.
5. Na mesma pasta, execute `npx vercel@latest --prod` para publicar. O terminal exibirá o endereço de produção.

## Pelo painel, com GitHub

Crie um repositório vazio no GitHub. Envie todos os arquivos e pastas extraídos, com vercel.json na raiz, e confirme o envio. Em https://vercel.com/new importe esse repositório. Mantenha a raiz do projeto, selecione Other se solicitado e clique em Deploy. A primeira implantação pela branch principal pode ficar pública imediatamente.

## Configuração

A Vercel lê o comando de compilação e a saída dist em vercel.json. Não há bibliotecas externas para instalar no projeto. A URL canônica, o sitemap e as tags de compartilhamento usam o domínio de produção da Vercel. Se você usar domínio próprio, adicione-o em Settings > Domains, siga as instruções de DNS e configure SITE_URL em Settings > Environment Variables com o endereço completo, incluindo https://. Faça um novo deploy.

## Arquivos editáveis

O arquivo src/brand.mjs reúne os contatos e os dados institucionais. Para atualizar as coleções e inspirações, edite src/catalog.mjs. O conteúdo das seções está em src/build.mjs e os componentes em src/ui.mjs. Os estilos, o código de navegação, as fotos e o ícone estão em public. Execute `node build.mjs` para gerar dist e abra dist/index.html para uma conferência local. As edições em dist são substituídas na próxima compilação.

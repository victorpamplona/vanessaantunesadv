# Configuração antes de publicar

## Dados do site

| Campo | Valor usado |
|---|---|
| Nome profissional | Dra. Vanessa Antunes |
| OAB | OAB/PA 19.899 |
| Cidade | Belém/PA |
| WhatsApp | +55 91 99214-5086 |
| Instagram | @vanessaantunesadv |
| Domínio público | A confirmar |

O WhatsApp, a inscrição na OAB e o Instagram foram confirmados na revisão do projeto. O domínio será definido após a validação da Dra. Vanessa.

Se o telefone mudar, atualize `WHATSAPP_NUMBER` em `config.js`. Se o Instagram mudar, atualize `INSTAGRAM_HANDLE` e o endereço no HTML da Home e no JSON-LD. Nome, cidade e OAB também aparecem no HTML para leitura sem JavaScript e para mecanismos de busca. Atualize essas ocorrências junto com `config.js`.

## Domínio, indexação e compartilhamento

1. Defina a origem HTTPS oficial e escolha a versão preferida do endereço da Home. Use `/` como URL canônica da Home.
2. Insira um `<link rel="canonical">` e um `og:url` absolutos em cada página indexável. A imagem `img/compartilhamento.jpg` está pronta em 1200 × 630. Use a URL HTTPS absoluta da imagem em `og:image` e `twitter:image`. Para o cartão grande, altere `twitter:card` para `summary_large_image`.
3. Crie `sitemap.xml` com as URLs canônicas públicas da Home, dos sete guias e da política de privacidade. Mantenha a 404 com `noindex` e fora do sitemap. Acrescente ao `robots.txt` o endereço absoluto do sitemap.
4. Se incluir `BreadcrumbList` em JSON-LD nos guias, use os mesmos endereços absolutos dos links canônicos. A navegação estrutural já está visível no HTML.
5. Após o deploy, verifique a página inicial, os guias, o status HTTP 404 de um caminho inexistente e a visualização dos links compartilhados. Envie o sitemap ao Google Search Console após verificar a propriedade.

## Conteúdo e privacidade

Confirme com a Dra. Vanessa se as etapas de atendimento e a política de privacidade correspondem à prática do escritório. Revise a política se a hospedagem ou os canais de contato mudarem. Valide o uso dos retratos fornecidos. [Provimento 205/2021 do Conselho Federal da OAB](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021)

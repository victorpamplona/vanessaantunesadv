# Mapa técnico do site

Mantenha o projeto estático com `index.html` na raiz, sem etapa de build. Use o mesmo vocabulário simples dos guias. Preserve a frase principal da Home e os dados confirmados em `CONFIGURACAO-ANTES-PUBLICAR.md`.

| Componente | Arquivos e seletores |
|---|---|
| Cabeçalho e menu | `index.html`, `#topo`, `#nav`, `#hamb` e `prepararCabecalho` |
| Hero, Canvas e faixa | `#inicio`, `#fita`, `.faixa` e `prepararFita` |
| Apresentação e desenho em linha | `#sobre`, `.moldura`, `#laco` e `prepararLaco` |
| Áreas de atuação | `#atuacao`, `details.item` e `prepararAreas` |
| Metodologia | `#como-funciona` e `.cartao` |
| Carrossel e capas dos guias | `#informacoes`, `#trilho`, `.art` e `prepararTrilho` |
| Contato e atalho flutuante | `#contato`, `#form`, `.whatsapp-flutuante`, `prepararFormulario` e `config.js` |
| Guias, política e erro | `guias/*.html`, `politica-de-privacidade.html`, `404.html` e `guias/guias.css` |

- Mantenha as seis áreas de atuação no acordeão, com descrição curta e link para o guia de cada tema.
- `data-whatsapp` indica um link que `config.js` hidrata. Use `data-mensagem` quando o link precisar de uma introdução. Mantenha no `href` um caminho de contato acessível sem JavaScript.
- Os retratos usam WebP e têm dimensões no HTML. As fotos abaixo da primeira dobra carregam sob demanda.
- O carrossel usa rolagem nativa em telas pequenas, em janelas baixas e com movimento reduzido. Em telas largas e altas, o painel usa `position: sticky` dentro da própria seção. O GSAP 3.12.5 move apenas o trilho conforme a rolagem.
- Páginas educativas devem manter título, descrição, H1, navegação estrutural, links internos e fontes oficiais. Confirme regras jurídicas em fontes primárias antes de alterar um guia.
- Ao editar componentes, valide as larguras 360, 390, 430, 768, 1024, 1440 e 1920 px, o fluxo por teclado, a preferência de movimento reduzido e o conteúdo com JavaScript desativado.

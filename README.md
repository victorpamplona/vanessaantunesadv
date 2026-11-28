# Dra. Vanessa Antunes

Site institucional de advocacia previdenciária em Belém/PA. A Home apresenta as áreas de atuação e os canais de contato. Os guias explicam benefícios do INSS em linguagem simples e apontam para fontes oficiais.

## Abrir o site

Abra `index.html` diretamente no navegador ou sirva esta pasta pela linha de comando.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

No servidor local, visite [a página inicial](http://127.0.0.1:8000/) e [a página 404](http://127.0.0.1:8000/404.html). O servidor simples do Python usa sua própria resposta para caminhos inexistentes.

## Arquivos do projeto

- `index.html`, `style.css` e `main.js` contêm a Home, a identidade visual e as interações.
- `config.js` contém os dados profissionais e gera os links do WhatsApp.
- `guias/` contém sete páginas educativas e a folha de estilo compartilhada com as páginas de privacidade e erro.
- `img/`, `fonts/` e `vendor/` contêm fotografias, favicon, fontes e o GSAP 3.12.5 com ScrollTrigger.

O formulário valida os campos no navegador e prepara uma mensagem para o WhatsApp. A pessoa pode revisar a mensagem antes de enviá-la. O site funciona como HTML, CSS e JavaScript estáticos.

## Publicação na Vercel

Importe esta pasta como raiz do projeto e use o preset **Other**. A Vercel serve os arquivos diretamente da raiz, conforme `vercel.json`. Antes de publicar, siga [Configuração antes de publicar](CONFIGURACAO-ANTES-PUBLICAR.md). [Configuração de builds estáticos da Vercel](https://vercel.com/docs/builds)

Para manutenção, consulte [o mapa técnico](AGENTS.md) e [os créditos](CREDITOS.md).

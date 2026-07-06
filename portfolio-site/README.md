# Portfólio Pessoal — Renato Oliveira (Desenvolvedor Front-End)

Projeto acadêmico da disciplina de Programação Front-End. Site estático
responsivo, composto por 4 páginas interligadas, construído apenas com
HTML5, CSS3 e JavaScript puro (sem dependências externas).

## Estrutura de arquivos

```
portfolio-site/
├── index.html          # Página inicial (Home)
├── sobre.html           # Página Sobre mim (biografia, habilidades, timeline)
├── projetos.html         # Página de projetos com filtro por categoria
├── contato.html          # Página de contato com formulário validado
├── robots.txt            # Diretivas para mecanismos de busca (SEO)
├── sitemap.xml            # Mapa do site (SEO)
├── css/
│   └── style.css         # Estilos globais, tema claro/escuro, responsividade
└── js/
    └── script.js          # Menu mobile, tema, scroll reveal, filtro, validação
```

## Como visualizar

Basta abrir o arquivo `index.html` em qualquer navegador moderno.
Não é necessário nenhum servidor, build ou instalação de dependências.

Para hospedar gratuitamente, o conteúdo desta pasta pode ser publicado
diretamente em GitHub Pages, Netlify ou Vercel.

## Recursos implementados

- Layout responsivo (mobile-first) com Flexbox e CSS Grid
- Menu de navegação com versão mobile (hambúrguer)
- Alternância de tema claro/escuro com persistência em `localStorage`
- Animações de revelação de conteúdo ao rolar a página (`IntersectionObserver`)
- Barras de habilidade animadas
- Filtro de projetos por categoria (JavaScript puro)
- Formulário de contato com validação client-side (nome, e-mail, assunto, mensagem)
- Botão "voltar ao topo"
- SEO básico: meta description, meta keywords, Open Graph, `robots.txt`,
  `sitemap.xml`, HTML semântico e atributos `alt`/`aria-label`

## Tecnologias

HTML5 · CSS3 (Custom Properties, Flexbox, Grid, Media Queries) · JavaScript (ES6+)

## Autor / Origem

Projeto desenvolvido como atividade avaliativa da disciplina de
Programação Front-End, com base no conteúdo de:

OLIVEIRA, Renato Cruz. **Programação Front End**. Ribeirão Preto - SP, 2026.

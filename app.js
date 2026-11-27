const portfolio = {
  "tema": {
      "corPrimaria": "#dc2626",
      "corFundo": "#1a0505",
      "corCard": "#2d0a0a",
      "corTexto": "#fef2f2"
  },
  "perfil": {
      "nome": "Lady Gaga",
      "cargo": "Estudante de Tecnologia | Desenvolvedor(a)",
      "resumo": "Sou apaixonado pela Lady Gaga e um verdadeiro amante da música. Acompanho sua trajetória desde que ela conquistou o mundo em 2008 com o álbum The Fame, revolucionando o pop com sua teatralidade, figurinos ousados e hits globais como Poker Face e Bad Romance. Admiro sua versatilidade única de transitar entre o pop, o jazz, o country e o cinema, além de todo o seu impacto cultural e ativismo pela saúde mental com a Born This Way Foundation.",
      "foto": "https://rollingstone.com.br/wp-content/uploads/2025/03/lady-gaga-anuncia-turne-mundial-show-mayhem-foto-john-shearer-getty-images-for-the-recording-academy-2197329144.jpg",
      "links": [
          {
              "rotulo": "GitHub",
              "url": "https://github.com"
          },
          {
              "rotulo": "Instagram",
              "url": "https://www.instagram.com/"
          }
      ]
  },
  "secoes": [
      {
          "id": "sobre",
          "titulo": "Sobre mim",
          "tipo": "texto",
          "conteudo": "Nascida em Nova York em 1986, Stefani Germanotta conquistou o mundo como Lady Gaga em 2008 com o álbum The Fame, revolucionando o pop com sua teatralidade, figurinos ousados e hits globais como Poker Face e Bad Romance. Ícone de representatividade com Born This Way (2011), ela provou sua versatilidade ao transitar com sucesso pelo jazz ao lado de Tony Bennett, pelo country em Joanne (2016) e por retornos triunfais ao pop em Chromatica (2020) e Mayhem (2025). Paralelamente, brilhou como atriz em American Horror Story, Casa Gucci e Nasce Uma Estrela (2018), pelo qual venceu o Oscar com Shallow. Com dezenas de Grammys e forte ativismo pela saúde mental por meio da Born This Way Foundation, firmou-se como uma das artistas mais completas e influentes de sua geração."
      },
      {
          "id": "habilidades",
          "titulo": "Habilidades",
          "tipo": "lista",
          "itens": [
              "Canto",
              "Composição",
              "Produção musical",
              "Piano",
              "Violão e guitarra",
              "Sintetizador e keytar",
              "Dança",
              "Performance ao vivo",
              "Atuação",
              "Direção criativa e visual",
              "Moda e figurino"
          ]
      },
      {
          "id": "projetos",
          "titulo": "Projetos",
          "tipo": "cards",
          "itens": [
              {
                  "titulo": "Projeto Exemplo 1",
                  "descricao": "Breve descrição do que o projeto faz e qual problema resolve.",
                  "tags": [
                      "HTML",
                      "CSS"
                  ],
                  "link": "https://github.com"
              },
              {
                  "titulo": "Projeto Exemplo 2",
                  "descricao": "Outro projeto que você desenvolveu durante o curso ou por conta própria.",
                  "tags": [
                      "JavaScript",
                      "API"
                  ],
                  "link": "#"
              }
          ]
      }
  ]
};

async function carregarPortfolio() {
const heroEl = document.getElementById("topo");
const navEl = document.getElementById("navegacao");
const mainEl = document.getElementById("conteudo");

aplicarTema(portfolio.tema);
renderizarPerfil(portfolio.perfil, heroEl);
renderizarSecoes(portfolio.secoes || [], navEl, mainEl);
}

function aplicarTema(tema = {}) {
const root = document.documentElement;
if (tema.corPrimaria) root.style.setProperty("--cor-primaria", tema.corPrimaria);
if (tema.corFundo) root.style.setProperty("--cor-fundo", tema.corFundo);
if (tema.corCard) root.style.setProperty("--cor-card", tema.corCard);
if (tema.corTexto) root.style.setProperty("--cor-texto", tema.corTexto);
}

function renderizarPerfil(perfil = {}, container) {
document.title = perfil.nome ? `${perfil.nome} | Portfólio` : "Portfólio";

const linksHtml = (perfil.links || [])
  .map(
    (link) =>
      `<a class="btn" href="${link.url}" target="_blank" rel="noopener noreferrer">${link.rotulo}</a>`
  )
  .join("");

container.innerHTML = `
  ${perfil.foto ? `<img class="avatar" src="${perfil.foto}" alt="Foto de ${perfil.nome || "perfil"}" />` : ""}
  <div class="hero-info">
    <h1>${perfil.nome || "Seu Nome"}</h1>
    <p class="cargo">${perfil.cargo || ""}</p>
    <p>${perfil.resumo || ""}</p>
    <div class="links">${linksHtml}</div>
  </div>
`;
}

function renderizarSecoes(secoes, navEl, mainEl) {
navEl.innerHTML = secoes
  .map((secao) => `<a href="#${secao.id}">${secao.titulo}</a>`)
  .join("");

mainEl.innerHTML = secoes
  .map((secao) => {
    let corpoHtml = "";

    if (secao.tipo === "texto") {
      corpoHtml = `<div class="card-box"><p>${secao.conteudo || ""}</p></div>`;
    } else if (secao.tipo === "lista") {
      const itens = (secao.itens || [])
        .map((item) => `<li class="tag">${item}</li>`)
        .join("");
      corpoHtml = `<ul class="lista-tags">${itens}</ul>`;
    } else if (secao.tipo === "cards") {
      const cards = (secao.itens || [])
        .map((item) => {
          const tags = (item.tags || [])
            .map((tag) => `<span class="tag">${tag}</span>`)
            .join("");
          return `
            <article class="projeto-card">
              <h3>${item.titulo || "Sem título"}</h3>
              <p>${item.descricao || ""}</p>
              <div class="lista-tags">${tags}</div>
              ${item.link ? `<a href="${item.link}" target="_blank" rel="noopener noreferrer">Ver mais →</a>` : ""}
            </article>
          `;
        })
        .join("");
      corpoHtml = `<div class="grid-cards">${cards}</div>`;
    } else {
      corpoHtml = `<div class="card-box"><p>Tipo de seção "${secao.tipo}" ainda não suportado.</p></div>`;
    }

    return `
      <section id="${secao.id}" class="secao">
        <h2>${secao.titulo}</h2>
        ${corpoHtml}
      </section>
    `;
  })
  .join("");
}

carregarPortfolio();
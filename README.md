# GhostGhosts

![Banner oficial do GhostGhosts](./docs/assets/banner_hero_1600x900.png)

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-CSS3_Parallax-0560E7?style=flat-square" alt="HTML5 e CSS3 Parallax" />
  <img src="https://img.shields.io/badge/Canvas_2D-Mini_Arcade_JS-FFBA6C?style=flat-square" alt="Canvas 2D Mini Arcade JS" />
  <img src="https://img.shields.io/badge/Sprites-35_Assets_Pixel_Voxel-62B047?style=flat-square" alt="35 Assets Pixel e Voxel" />
  <img src="https://img.shields.io/badge/Licenca-MIT-0F0A00?style=flat-square" alt="Licenca MIT" />
  <a href="https://edvan.org/projetos/ghostghosts/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Demo-Online-0088FF?style=flat-square" alt="Demonstracao Online" /></a>
</p>

Menu interativo em pixel art, cena parallax em CSS puro, galeria de personagens autorais (pixel art e voxel) e mini-arcade Canvas 2D jogavel do universo indie **GhostGhosts (osGGGs)**.

- **Pagina do projeto:** [edvan.org/projetos/ghostghosts](https://edvan.org/projetos/ghostghosts/)
- **Acervo de jogos:** [edvan.org/projetos/jogos-itch](https://edvan.org/projetos/jogos-itch/)

---

## O que este repositorio entrega

- **Cena parallax em CSS puro (13 keyframes):** ceu de entardecer em pixel art com estrelas, nuvens, montanhas, viaduto, trem da CPTM passando no horizonte, ilha flutuante com tocha acesa e personagem Akatsuki, mais trio de alienigenas na base e filtro CRT opcional (`ghost/noisy.png`).
- **HUD retro 3x3 totalmente funcional:** todas as 9 opcoes do painel possuem semantica acessivel e acao real no navegador:
  - **Iniciar Jogo:** abre o mini-arcade Canvas 2D HiDPI jogavel com link para o acervo online.
  - **Carregar Jogo e Ranking:** salva e carrega pontuacoes e progresso localmente via `localStorage`.
  - **Opcoes e Configuracoes:** alterna filtro CRT, animacoes parallax e efeitos sonoros chiptune 8-bit sintetizados via Web Audio API.
  - **Ajuda:** manual rapido com controles por teclado e toque.
  - **Perfil:** exibe a galeria com 8 sprites autorais do diretorio `ghost/`.
  - **Creditos e Sair:** ficha tecnica do projeto e alternancia para ocultar ou restaurar o HUD sobre o cenario.
- **Mini-arcade Canvas 2D (`edvan-org-demo/ghostghosts.js` + `edvan-org-demo/app-utils.js`):** ondas progressivas de invasores, disparo de projeteis, deteccao de colisao, contagem de vidas e placar em tempo real com suporte a teclado (setas e Espaco) e botoes na tela para celular.
- **Secao showcase voxel:** exibicao abaixo do menu com o logotipo oficial (`ghost/Logo GhostGhost Universo.png`) e render 3D em voxel (`ghost/Wallpaper-GhostGhost-2.png`).

---

## Capturas Reais

| Tela Inicial (Desktop 1440x900) | Mini-Arcade em Acao |
| :---: | :---: |
| ![Tela inicial do GhostGhosts](./docs/prints/01_tela_inicial.png) | ![Mini-arcade GhostGhosts em execucao](./docs/prints/02_gameplay_ou_uso.png) |

| Galeria de Sprites e Opcoes | Responsivo Mobile (390x844) |
| :---: | :---: |
| ![Galeria de sprites e opcoes](./docs/prints/03_acao_ou_recursos.png) | ![Visualizacao mobile do GhostGhosts](./docs/prints/04_mobile.png) |

---

## Acervo e Estrutura do Projeto

O diretorio `ghost/` reune **35 arquivos** autorais (PNG, GIF, APNG e SVG) usados na composicao das camadas parallax, icones do menu, filtro CRT e showcase 3D.

```text
GhostGhosts/
├── docs/
│   ├── assets/
│   │   ├── banner_hero_1600x900.png
│   │   ├── icone_512.png
│   │   ├── promo_1x1.png
│   │   └── promo_9x16.png
│   └── prints/
│       ├── 01_tela_inicial.png
│       ├── 02_gameplay_ou_uso.png
│       ├── 03_acao_ou_recursos.png
│       └── 04_mobile.png
├── edvan-org-demo/
│   ├── app-utils.js
│   └── ghostghosts.js
├── ghost/
│   └── ... (35 sprites autorais em GIF, PNG, APNG e SVG)
├── index.html
├── LICENSE
└── README.md
```

---

## Tecnologias

| Tecnologia | Papel no Projeto |
| :--- | :--- |
| **HTML5** | Estrutura do menu retro, modais acessiveis e layout responsivo |
| **CSS3** | Cenario parallax em 13 keyframes, sobreposicao CRT e adaptacao mobile |
| **JavaScript (ES Modules)** | Mini-arcade Canvas 2D HiDPI, utilitarios `app-utils.js`, Web Audio API e `localStorage` |
| **Pixel Art e Voxel Art** | 35 sprites e cenarios autorais armazenados em `ghost/` |

---

## Como Executar Localmente

Como os modulos ES em `edvan-org-demo/` exigem servidor HTTP local:

```bash
git clone https://github.com/Edvan-Pinheiro/GhostGhosts.git
cd GhostGhosts
python3 -m http.server 8000
```

Acesse `http://localhost:8000` no navegador.

---

## Licenca

Distribuido sob a licenca **MIT**. Consulte [LICENSE](./LICENSE) para mais detalhes.

---

Desenvolvido por **[Edvan Pinheiro](https://edvan.org)** | [oi.edvan.org](https://oi.edvan.org) | [contato@edvan.org](mailto:contato@edvan.org)

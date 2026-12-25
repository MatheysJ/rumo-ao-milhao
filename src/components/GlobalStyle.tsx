'use client';

import { createGlobalStyle } from 'styled-components';

// Tudo usa rem, e o rem acompanha a tela: 720p, 1080p e 4K ficam proporcionais.
const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; margin: 0; }

  html { font-size: 1vw; }
  @media (min-aspect-ratio: 16/9) { html { font-size: 1.7777vh; } }
  @media (max-aspect-ratio: 1/1) { html { font-size: 12px; } }

  body {
    background: #1d1230;
    color: #fff6ea;
    font-family: 'Trebuchet MS', 'Segoe UI', Roboto, 'Noto Sans', Arial, sans-serif;
  }

  button { font: inherit; color: inherit; cursor: pointer; }
`;

export default GlobalStyle;

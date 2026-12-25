import { css } from 'styled-components';

export type ThemeName = 'christmas' | 'beach';

export const themeVariables = {
  christmas: css`
    --background: #0d1f2d;
    --text: #fff6ea;
    --muted: #a9c6d6;
    --accent: #ffc857;
    --step: #2c4a5e;
    --option: #1d3d52;
    --option-dimmed: #142c3c;
    --option-dimmed-text: #8aa5b5;
    --button: #ffc857;
    --button-text: #0d1f2d;
  `,
  beach: css`
    --background: #a6e0f2;
    --text: #0d2b3a;
    --muted: #1f5468;
    --accent: #a02f16;
    --step: #6dbcd6;
    --option: #14566f;
    --option-dimmed: #35697e;
    --option-dimmed-text: #c9dee7;
    --button: #0d2b3a;
    --button-text: #fff6ea;
  `,
};

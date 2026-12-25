import styled, { css } from 'styled-components';

export type OptionStatus = 'idle' | 'correct' | 'wrong' | 'dimmed';

const focusRing = css`
  &:focus {
    outline: 0.35rem solid var(--text);
    outline-offset: 0.3rem;
  }
`;

// O respiro nas bordas protege o conteúdo nas TVs que cortam a imagem (overscan).
export const Screen = styled.main`
  position: relative;
  min-height: 100vh;
  padding: 4.4rem 5.5rem 2.4rem;
  display: flex;
  flex-direction: column;

  @media (max-aspect-ratio: 1/1) {
    padding: 3rem 1.6rem 2rem;
  }
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
`;

export const Title = styled.h1`
  font-size: 2rem;
  color: var(--accent);
`;

export const Prize = styled.p`
  font-size: 1.5rem;
  text-align: right;

  strong {
    display: block;
    font-size: 3rem;
    line-height: 1.1;
  }
`;

export const Track = styled.div`
  display: flex;
  margin-top: 1.6rem;
`;

export const Step = styled.span<{ $done: boolean; $current: boolean }>`
  flex: 1;
  height: 0.6rem;
  margin-right: 0.3rem;
  background: ${({ $done, $current }) => ($done ? 'var(--accent)' : $current ? 'var(--text)' : 'var(--step)')};

  &:last-child {
    margin-right: 0;
  }
`;

export const QuestionArea = styled.section`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem 0;
`;

export const Counter = styled.p`
  font-size: 1.6rem;
  color: var(--muted);
`;

export const QuestionText = styled.h2`
  max-width: 78rem;
  margin-top: 0.6rem;
  font-size: 3.6rem;
  line-height: 1.2;

  @media (max-aspect-ratio: 1/1) {
    font-size: 2.4rem;
  }
`;

export const Options = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 1.6rem;

  @media (max-aspect-ratio: 1/1) {
    grid-template-columns: 1fr;
  }
`;

const optionColors = {
  idle: css`
    background: var(--option);
  `,
  dimmed: css`
    background: var(--option-dimmed);
    color: var(--option-dimmed-text);
  `,
  correct: css`
    background: #14803c;
  `,
  wrong: css`
    background: #c02632;
  `,
};

export const OptionButton = styled.button<{ $status: OptionStatus }>`
  display: flex;
  align-items: center;
  min-height: 7rem;
  color: #fff6ea;
  padding: 1rem 2rem;
  border: 0;
  border-radius: 1rem;
  font-size: 2.2rem;
  text-align: left;
  ${({ $status }) => optionColors[$status]}
  ${focusRing}
`;

export const Letter = styled.span`
  width: 3.6rem;
  flex-shrink: 0;
  font-weight: bold;
  color: #ffd98a;

  ${OptionButton}[data-marked='true'] & {
    color: inherit;
  }
`;

// Altura reservada para a tela não pular quando a mensagem aparece.
export const Footer = styled.footer`
  min-height: 6.5rem;
  margin-top: 1.6rem;
  /* Espaço do botão flutuante de tema. */
  padding-right: 6.8rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 1.9rem;
`;

export const PrimaryButton = styled.button`
  padding: 1.2rem 3rem;
  border: 0;
  border-radius: 1rem;
  background: var(--button);
  color: var(--button-text);
  font-size: 2rem;
  font-weight: bold;
  ${focusRing}
`;

export const Victory = styled.section`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 2.4rem;

  strong {
    margin: 1rem 0;
    font-size: 8rem;
    line-height: 1.1;
    color: var(--accent);
  }

  ${PrimaryButton} {
    margin-top: 3rem;
  }

  @media (max-aspect-ratio: 1/1) {
    strong {
      font-size: 4rem;
    }
  }
`;

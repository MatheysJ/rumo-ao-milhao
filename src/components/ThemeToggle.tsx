'use client';

import type { Ref } from 'react';
import styled from 'styled-components';
import type { ThemeName } from '@/lib/themes';
import Umbrella from './Umbrella';

const Button = styled.button`
  position: fixed;
  right: 5.5rem;
  bottom: 3.1rem;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 5rem;
  height: 5rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #1f6680;
  color: #fff6ea;

  svg {
    width: 3.2rem;
    height: 3.2rem;
  }

  &:focus {
    outline: 0.35rem solid var(--text);
    outline-offset: 0.3rem;
  }

  @media (max-aspect-ratio: 1/1) {
    right: 1.6rem;
    bottom: 2.7rem;
  }
`;

function Snowflake() {
  return (
    <svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path key={angle} d="M0 0 V-10 M-3 -9 L0 -6 L3 -9" transform={`rotate(${angle})`} />
      ))}
    </svg>
  );
}

type Props = { theme: ThemeName; onToggle: () => void; ref?: Ref<HTMLButtonElement> };

// O ícone mostra o tema para o qual o botão vai mudar.
export default function ThemeToggle({ theme, onToggle, ref }: Props) {
  const isChristmas = theme === 'christmas';
  return (
    <Button
      ref={ref}
      type="button"
      onClick={onToggle}
      aria-label={isChristmas ? 'Mudar para o tema de praia' : 'Mudar para o tema de Natal'}
    >
      {isChristmas ? <Umbrella color="#ff7f5c" pole="#fff6ea" /> : <Snowflake />}
    </Button>
  );
}

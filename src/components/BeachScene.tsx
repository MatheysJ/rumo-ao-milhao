'use client';

import styled, { keyframes } from 'styled-components';
import Umbrella from './Umbrella';

const RAYS = Array.from({ length: 16 }, (_, i) => i * 22.5);

// Cada onda tem 10 unidades: andar 10 de 200 (5%) fecha o ciclo sem emenda.
const WAVES = `M0 2${' q2.5 -2 5 0 t5 0'.repeat(20)} V14 H0 Z`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const drift = keyframes`
  to { transform: translate3d(-5%, 0, 0); }
`;

const Scene = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  overflow: hidden;
  pointer-events: none;
`;

const Sun = styled.svg`
  position: absolute;
  top: -9.5rem;
  left: 50%;
  width: 19rem;
  height: 19rem;
  margin-left: -9.5rem;
  animation: ${spin} 90s linear infinite;

  @media (max-aspect-ratio: 1/1) {
    top: -5.5rem;
    width: 11rem;
    height: 11rem;
    margin-left: -5.5rem;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Sea = styled.svg<{ $bottom: number; $duration: number }>`
  position: absolute;
  bottom: ${({ $bottom }) => $bottom}rem;
  left: 0;
  width: 200%;
  height: 7rem;
  animation: ${drift} ${({ $duration }) => $duration}s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Sand = styled.div`
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 7.5rem;
  background: #f5dca6;
`;

const Parasol = styled.div<{ $left: number; $size: number; $bottom: number; $wideOnly?: boolean }>`
  position: absolute;
  bottom: ${({ $bottom }) => $bottom}rem;
  left: ${({ $left }) => $left}%;
  width: ${({ $size }) => $size}rem;

  svg {
    display: block;
    width: 100%;
  }

  @media (max-aspect-ratio: 1/1) {
    display: ${({ $wideOnly }) => ($wideOnly ? 'none' : 'block')};
  }
`;

export default function BeachScene() {
  return (
    <Scene aria-hidden="true">
      <Sun viewBox="-10 -10 20 20">
        {RAYS.map((angle) => (
          <path key={angle} d="M-0.700 -6.800 L0 -9.300 L0.700 -6.800 Z" fill="#ffb627" transform={`rotate(${angle})`} />
        ))}
        <circle r="5.8" fill="#ffc93c" />
      </Sun>

      <Sea $bottom={7} $duration={14} viewBox="0 0 200 14" preserveAspectRatio="none">
        <path d={WAVES} fill="#4db3cf" />
      </Sea>
      <Sea $bottom={4.5} $duration={9} viewBox="0 0 200 14" preserveAspectRatio="none">
        <path d={WAVES} fill="#2f9dbd" />
      </Sea>
      <Sand />

      <Parasol $left={-2.5} $size={7.5} $bottom={1} $wideOnly>
        <Umbrella color="#e4572e" />
      </Parasol>
      <Parasol $left={49} $size={7.5} $bottom={2} $wideOnly>
        <Umbrella color="#e4572e" />
      </Parasol>
      <Parasol $left={59} $size={6} $bottom={3.2}>
        <Umbrella color="#7b4fa3" />
      </Parasol>
    </Scene>
  );
}

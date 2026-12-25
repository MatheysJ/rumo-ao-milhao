'use client';

import styled, { keyframes } from 'styled-components';

// Valores fixos (sem Math.random) para o HTML do servidor bater com o do navegador.
const FLAKES = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 0.35 + (i % 4) * 0.15,
  duration: 12 + ((i * 7) % 11),
  delay: -((i * 5) % 23),
}));

const BULB_COLORS = ['#ffc857', '#ff7f6e', '#8fd3ff', '#fff6ea'];
const SPAN = 10;
// Três lâmpadas por vão, acompanhando a curva do fio.
const BULBS = Array.from({ length: 30 }, (_, i) => {
  const t = ((i % 3) + 1) / 4;
  return { x: (Math.floor(i / 3) + t) * SPAN, y: 4 * t * (1 - t) * 1.6, color: BULB_COLORS[i % 4] };
});
const WIRE = `M0 0${' q5 3.2 10 0'.repeat(10)}`;

const TREES = [3, 8, 14, 38, 60, 66, 87, 93, 98];

const fall = keyframes`
  from { transform: translate3d(0, -5vh, 0); }
  to { transform: translate3d(3vw, 105vh, 0); }
`;

const twinkle = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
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

const Flake = styled.span`
  position: absolute;
  top: 0;
  border-radius: 50%;
  background: #fff6ea;
  opacity: 0.55;
  animation: ${fall} linear infinite;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

const Lights = styled.svg`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
`;

const Bulb = styled.g`
  animation: ${twinkle} 3s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Hills = styled.svg`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
`;

export default function ChristmasScene() {
  return (
    <Scene aria-hidden="true">
      <Hills viewBox="0 0 100 12">
        {TREES.map((x, i) => (
          <path
            key={x}
            transform={`translate(${x} ${9.6 + (i % 3) * 0.3}) scale(${0.8 + (i % 3) * 0.25})`}
            d="M0 -7 L1.4 -4.600 H0.8 L2 -2.400 H1.2 L2.600 0 H-2.600 L-1.2 -2.400 H-2 L-0.8 -4.600 H-1.4 Z"
            fill="#173a47"
          />
        ))}
        <path d="M0 8 Q18 5 38 8 T72 8 T100 7 V12 H0 Z" fill="#1b3a4b" />
      </Hills>

      {FLAKES.map((flake, i) => (
        <Flake
          key={i}
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}rem`,
            height: `${flake.size}rem`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        />
      ))}

      <Lights viewBox="0 0 100 4">
        <path d={WIRE} fill="none" stroke="#3f6274" strokeWidth="0.12" />
        {BULBS.map((bulb, i) => (
          <Bulb key={i} style={{ animationDelay: `${-(i % 4) * 0.75}s` }}>
            <ellipse cx={bulb.x} cy={bulb.y + 0.75} rx="0.38" ry="0.6" fill={bulb.color} />
          </Bulb>
        ))}
      </Lights>
    </Scene>
  );
}

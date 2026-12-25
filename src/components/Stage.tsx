'use client';

import { useState } from 'react';
import styled from 'styled-components';
import { themeVariables, type ThemeName } from '@/lib/themes';
import BeachScene from './BeachScene';
import ChristmasScene from './ChristmasScene';
import Game from './Game';

const Wrapper = styled.div<{ $theme: ThemeName }>`
  ${({ $theme }) => themeVariables[$theme]}
  min-height: 100vh;
  background: var(--background);
  color: var(--text);
`;

export default function Stage() {
  const [theme, setTheme] = useState<ThemeName>('christmas');

  return (
    <Wrapper $theme={theme}>
      {theme === 'christmas' ? <ChristmasScene /> : <BeachScene />}
      <Game
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'christmas' ? 'beach' : 'christmas'))}
      />
    </Wrapper>
  );
}

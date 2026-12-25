import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import GlobalStyle from '@/components/GlobalStyle';
import StyledComponentsRegistry from '@/lib/registry';

export const metadata: Metadata = {
  title: 'Rumo ao Milhão',
  description: 'Quiz de 30 perguntas para jogar na TV.',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0d1f2d' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <StyledComponentsRegistry>
          <GlobalStyle />
          {children}
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}

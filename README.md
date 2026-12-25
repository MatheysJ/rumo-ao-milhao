# Rumo ao Milhão

Quiz de 30 perguntas para jogar no navegador da TV, feito com Next.js e styled-components.

Projeto criado na véspera de Natal, com o uso de IA (Claude), para uma dinâmica. Por isso a neve e o pisca-pisca. 🎄

**Jogar:** https://rumo-ao-milhao-delta.vercel.app

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Joga com as setas e OK do controle remoto, com mouse ou com toque.

- Perguntas e prêmios: `src/data/questions.ts`
- Sons (sintetizados): `src/lib/sounds.ts`
- Tema de Natal: `src/components/ChristmasScene.tsx`
- Tempo até a próxima pergunta: `NEXT_QUESTION_DELAY` em `src/components/Game.tsx`

## Publicar na Vercel

Importe o repositório em https://vercel.com/new (o `vercel.json` já define tudo) ou rode `npx vercel --prod`.

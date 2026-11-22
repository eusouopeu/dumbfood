# Pendências

Quando ler: ao retomar o projeto ou propor próximos passos.
Fonte de verdade para: dúvidas, ideias e decisões em aberto.
Atualizado em: 21/11/2026.

Item resolvido sai daqui: decisão vai para [decisoes.md](decisoes.md), ideia
adotada vira tarefa ou entra no código.

## Decisões a tomar

- Fechar o alinhamento com `../versoes-padrao.json` (21/11/2026 ficaram de
  fora): Tailwind 3 -> 4 (migrar `tailwind.config.js` para `@theme` no CSS,
  trocar PostCSS por `@tailwindcss/vite` e renomear ~150 classes:
  `flex-shrink-0`, `shadow`, `rounded`, `outline-none`, cor padrão de
  `border`) e Capacitor 6 -> 8 (duas majors: minSdk 24, compile/targetSdk 36,
  AGP 8.13, Gradle 8.14.3, plugins na linha 8, plugins Java próprios e
  edge-to-edge do Android 15, que pede `safe-area-inset-top` nos cabeçalhos
  fixos). O TypeScript fica no 5.9 até lá: o CLI do Capacitor 6 lê o
  `capacitor.config.ts` pela API JS do TypeScript, que o 7 não tem. Pede
  conferência visual num aparelho.

## Dúvidas

## Ideias

- Miniatura do prato fotografado nos chips da refeição: ficou de fora para não pesar o backup JSON (base64 por registro).
- Foto do prato não estima saturada, açúcar e colesterol (ficam em 0); dá para pedir ao Haiku se fizer falta.

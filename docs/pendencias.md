# Pendências

Quando ler: ao retomar o projeto ou propor próximos passos.
Fonte de verdade para: dúvidas, ideias e decisões em aberto.
Atualizado em: 30/12/2026.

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

- O Nexo e o Brita recebiam as refeições daqui. Com o diário no Pombo, o Nexo só vê o que foi lançado até 30/12/2026 e o Brita mostra "0/meta kcal" no dia. Falta decidir se o Pombo passa a enviar a eles ou se a linha de kcal sai do Brita.

## Ideias


# Metas nutricionais, consumo e perfil

Quando ler: ao mexer em metas, macros, perfil, consumo, peso, exercício, selos ou refeições.
Fonte de verdade para: bases de percentual (massa × energia), tabelas Dexie de consumo/peso/exercício e regras de cálculo.
Atualizado em: 30/12/2026.

- `src/lib/diet.ts` trabalha em **percentual da massa** de macros e hoje serve só ao
  Histórico (composição das compras passadas).
- `src/lib/metas.ts` trabalha em **percentual da energia** (kcal) e é a meta *do dia*:
  calorias-alvo + divisão de macros, convertidas em gramas com 4/4/9 kcal por grama. A
  divisão de macros é a última salva.
- `src/lib/perfil.ts` estima o gasto diário (Mifflin-St Jeor × fator de atividade ×
  ajuste do objetivo). A tela de perfil saiu em 30/12/2026
  (o diário é do Pombo): o perfil salvo segue como base e Configurações › Metas
  (`config/SecaoMetas.tsx`) edita calorias, água e copo.
- `src/lib/rating.ts` transforma a tabela nutricional em selos de qualidade (limites por
  100 g, na lógica das alegações da ANVISA). Sempre alimentado com valores **por 100 g**.
- Só leitura e backup, sem tela: `consumo`, `pesos`, `fome` e `pratos`. O consumo antigo fica na tabela `consumo` (Dexie v11), com `dia` em
  'AAAA-MM-DD' local. A tabela `codigos` guarda código de barras → ingrediente e a
  `exercicios` guarda o gasto do dia (nome + kcal, minutos opcionais), registrado à mão.
- Marcar uma receita do plano como **preparada** desconta os ingredientes da despensa
  (`src/lib/baixaDespensa.ts`) na fração `fator ÷ lugares na semana`, só nos itens com
  quantidade conhecida; o aviso tem "Desfazer". Liga/desliga em Configurações
  (`dumbfood:baixaPorConsumo`).
- Exercício é só um registro do dia e **não** muda a meta de calorias: o fator de atividade
  do perfil já conta o gasto habitual.
- `Refeicao` é chave aberta: refeições criadas no antigo diário (`dumbfood:refeicoesExtras`)
  seguem com rótulo no plano (`src/lib/refeicoes.ts`).
- Água: cartão de copos no painel (`plano/CartaoAgua.tsx`). O total bebido fica em ml por dia
  na tabela `agua` (Dexie v14, chave `dia`, backup versão 7); copo (250 ml) e meta (2 L) são
  preferências `dumbfood:aguaCopoMl` e `dumbfood:aguaMetaMl`, editáveis em Configurações › Metas. Copo vazio
  soma um copo; copo cheio desfaz ele e os seguintes (`src/lib/agua.ts`). Guardar ml deixa
  trocar o copo sem reescrever o histórico.
- Fibra: `metaFibra` em `metas.ts` dá 14 g a cada 1.000 kcal da meta (referência das DRIs) —
  base energia, como os macros; entra em `MetaDiaria.fibra`.
- Veredito do código de barras (`VereditoProduto`, `src/lib/veredito.ts`): kcal da porção do
  rótulo (`serving_quantity` do Open Food Facts; sem ela, 100 g) e anéis de gordura, proteína,
  carboidrato e fibra com a fração da meta do dia. A nota é a dos selos (`rating.ts`, por
  100 g) logo abaixo; não há outra regra de nota.

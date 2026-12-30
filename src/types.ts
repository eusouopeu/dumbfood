// Tipos centrais do dumbfood.

import type { Nutrientes100g } from './lib/nutrition';

export type YieldType = 'porcoes' | 'pessoas' | 'unidades';

export interface RecipeYield {
  valor: number;
  tipo: YieldType;
}

export interface Ingredient {
  /** Texto original do ingrediente, ex.: "2 xícaras de farinha de trigo". */
  raw: string;
  /** Quantidade numérica; null para "a gosto"/sem quantidade. */
  quantidade: number | null;
  /** Unidade normalizada (g, ml, xicara, colher_sopa, unidade...) ou null. */
  unidade: string | null;
  /** Nome canônico do item, usado como chave de agregação. */
  item: string;
  /** Seção do mercado resolvida para o item. */
  gondola: string;
}

/** Uma parte do preparo, quando a receita tem mais de um modo de preparo. */
export interface SecaoPreparo {
  titulo: string;
  passos: string[];
}

export interface Recipe {
  id: string;
  titulo: string;
  fonteUrl?: string;
  imagem?: string;
  rendimentoBase: RecipeYield;
  ingredientes: Ingredient[];
  modoPreparo: string[];
  /** Tags do tipo de receita (Bolos, Massas, Carnes...), auto + manuais. */
  tags: string[];
  /** Tempo de preparo em minutos, quando disponível. */
  tempoPreparoMin?: number;
  /** Marcada pelo usuário como favorita, para filtro rápido. */
  favorito?: boolean;
  /** Id do vídeo guardado no dispositivo (tabela `videos`), exibido no modo de preparo. */
  videoId?: string;
  /**
   * Preparo dividido em partes (ex.: "Para a massa" / "Para o recheio"), quando o site
   * publica mais de um modo de preparo. `modoPreparo` continua sendo a lista achatada,
   * na ordem das seções — é ela que o modo cozinha e o resto do app usam.
   */
  secoesPreparo?: SecaoPreparo[];
  /** Anotação livre do usuário sobre o próprio uso da receita (ajustes, observações). */
  notas?: string;
  /**
   * Ingredientes de antes do último ajuste por restrição alimentar, guardados só
   * enquanto o ajuste está em vigor — é o que permite reverter na mesma receita em vez
   * de criar uma cópia. Ausente = a receita nunca foi ajustada (ou o ajuste já foi revertido).
   */
  ingredientesOriginais?: Ingredient[];
  /** Restrição hoje aplicada aos ingredientes desta receita, se houver. */
  restricaoAplicada?: { tag: string; label: string };
  criadoEm: number;
}

/** Receita recém-importada, ainda sem id/persistência. */
export type NewRecipe = Omit<Recipe, 'id' | 'criadoEm'>;

/** As quatro refeições que todo dia tem; servem de chaves reservadas. */
export type RefeicaoPadrao = 'cafe' | 'almoco' | 'jantar' | 'lanche';

/**
 * Refeição do dia em que a receita está agendada. Além das quatro fixas, o usuário
 * pode criar as suas (ceia, pré-treino) — por isso a chave é aberta. As personalizadas
 * ficam em `dumbfood:refeicoesExtras` (ver lib/refeicoes.ts).
 */
export type Refeicao = RefeicaoPadrao | (string & {});

/** Um lugar da semana em que a receita é comida: dia + refeição (opcional). */
export interface Agendamento {
  /** Dia da semana (0 = domingo .. 6 = sábado, como Date#getDay()). */
  dia: number;
  /** Refeição do dia; ausente = dia marcado, sem refeição definida. */
  refeicao?: Refeicao;
}

export interface PlanItem {
  recipeId: string;
  /** Fator de reescala aplicado à receita neste plano. */
  fator: number;
  /**
   * Onde a receita entra na semana. Uma panelada grande costuma virar almoço de
   * segunda, quinta e sexta ao mesmo tempo — por isso é lista, e não um dia só.
   * Vazia (ou ausente) = a receita está no plano, mas sem dia marcado.
   */
  agendamentos?: Agendamento[];
  /** @deprecated Formato antigo (um dia/refeição por receita); lido só na migração. */
  dia?: number;
  /** @deprecated Formato antigo; ver `agendamentos`. */
  refeicao?: Refeicao;
}

export interface WeekPlan {
  id: string;
  itens: PlanItem[];
}

/** Linha final da lista de mercado, já somada. */
export interface ShoppingLine {
  item: string;
  gondola: string;
  /** Quantidades por unidade compatível (ex.: { g: 400, unidade: 2 }). */
  quantidades: { unidade: string | null; quantidade: number | null }[];
  /** Rótulo pronto para exibição, ex.: "400 g + 2 unidades". */
  rotulo: string;
  /** Receitas de origem (para referência). */
  origens: string[];
}

export interface ShoppingSection {
  gondola: string;
  linhas: ShoppingLine[];
}

/** Preço unitário de um ingrediente, importado de CSV/JSON gerado a partir de notas fiscais. */
export interface PrecoItem {
  /** Nome como veio do arquivo importado. */
  item: string;
  /** Chave normalizada usada para casar com itens da lista de mercado. */
  itemKey: string;
  /** Preço por kg, por litro (1 L tratado como 1 kg) ou por unidade, conforme `unidade`. */
  precoUnitario: number;
  unidade: 'kg' | 'l' | 'unidade';
  atualizadoEm: number;
  /** true quando vem da tabela embutida do app, e não de um arquivo importado pelo usuário. */
  estimado?: boolean;
}

/** Item já comprado, congelado no momento em que a compra foi salva no histórico. */
export interface CompraItem {
  item: string;
  gondola: string;
  /** Peso estimado em gramas (inclui estimativa por unidade p/ ovos, batatas etc., usada no cálculo nutricional). */
  quantidadeG: number | null;
  /** Contagem, quando o item é comprado por unidade. */
  quantidadeUnidades: number | null;
  precoEstimado: number | null;
}

/** Ingrediente que o usuário marcou como disponível na geladeira/despensa. */
export interface GeladeiraItem {
  /** Chave normalizada (sem acento, singular) — chave primária. */
  itemKey: string;
  /** Nome como o usuário digitou/escolheu, para exibição. */
  nome: string;
  adicionadoEm: number;
  /** Data de validade (timestamp), quando o usuário informa. Sem validade = null/undefined. */
  validade?: number;
  /**
   * Quanto se tem do item, quando dá para saber (ex.: a sobra da embalagem comprada:
   * 1 kg de farinha para uma receita que pedia 700 g deixa 300 g na despensa).
   * Ausente = "tem, não sei quanto", que é o comportamento original da geladeira.
   */
  quantidade?: number;
  /** Unidade da quantidade (g, kg, ml, l ou null para contagem). */
  unidade?: string | null;
}

/** Item adicionado à mão na lista de mercado (fora das receitas do plano). */
export interface ItemExtra extends Ingredient {
  id: string;
}

/** Quantidade corrigida à mão pelo usuário em uma linha da lista. */
export interface QtdOverride {
  quantidade: number | null;
  unidade: string | null;
}

/**
 * Estado da lista de mercado em andamento (o que já foi marcado, itens manuais,
 * quantidades corrigidas e linhas escondidas). Fica no banco, e não em localStorage,
 * para ser reativo, entrar no backup e sobreviver a uma limpeza de cache no meio da compra.
 */
export interface ListaEstado {
  id: string;
  comprados: string[];
  extras: ItemExtra[];
  overrides: Record<string, QtdOverride>;
  /** Ids de linhas vindas das receitas que o usuário removeu da lista desta semana. */
  ocultos: string[];
}

export interface Compra {
  id: string;
  /** Timestamp da compra (data informada pelo usuário ao salvar, por padrão "hoje"). */
  data: number;
  /** Estabelecimento onde a compra foi feita; ausente nas compras salvas antes desse campo existir. */
  mercado?: string;
  valorTotalReal: number;
  valorTotalEstimado: number;
  itens: CompraItem[];
  criadoEm: number;
}

/** Vídeo da receita (ex.: baixado do TikTok), guardado no próprio dispositivo. */
export interface VideoReceita {
  id: string;
  /** Arquivo em si; fica no IndexedDB para o vídeo tocar offline, como o resto do app. */
  blob: Blob;
  mime: string;
  /** Nome original do arquivo, só para exibição. */
  nome: string;
  /** Tamanho em bytes, para avisar sobre espaço ocupado sem precisar ler o blob. */
  tamanho: number;
  criadoEm: number;
}

/**
 * Uma refeição de fato comida, registrada pelo usuário. O plano da semana diz o que
 * era para ser; o consumo diz o que foi — é a diferença entre os dois que o painel do
 * dia mostra. Os nutrientes ficam congelados no registro: se a receita for editada ou
 * apagada depois, o que já foi comido não muda retroativamente.
 */
export interface RegistroConsumo {
  id: string;
  /** Dia no formato local 'AAAA-MM-DD' — comparável por igualdade, sem fuso pelo caminho. */
  dia: string;
  refeicao: Refeicao;
  /** Nome exibido (título da receita ou texto digitado). */
  nome: string;
  /** Receita de origem, quando veio do acervo. */
  recipeId?: string;
  /** Quantas porções foram comidas; multiplica os nutrientes gravados. */
  porcoes: number;
  /** Valores já multiplicados pelas porções. */
  nutrientes: Nutrientes100g;
  criadoEm: number;
}

/**
 * Exercício registrado à mão no painel do dia. Fica separado do consumo porque é o
 * outro lado do balanço: a meta de calorias não muda com ele (o fator de atividade do
 * perfil já conta o gasto), mas o número precisa aparecer no dia.
 */
export interface RegistroExercicio {
  id: string;
  /** Dia no formato local 'AAAA-MM-DD', igual ao consumo. */
  dia: string;
  nome: string;
  /** Calorias queimadas, informadas pelo usuário. */
  kcal: number;
  /** Duração em minutos, quando informada. */
  minutos?: number;
  criadoEm: number;
}

/** Produto de mercado identificado por código de barras (EAN/UPC). */
export interface CodigoBarras {
  /** O número lido, como veio da câmera — chave primária. */
  codigo: string;
  /** Chave normalizada do ingrediente correspondente (casa com geladeira e preços). */
  itemKey: string;
  /** Nome legível do produto. */
  nome: string;
  marca?: string;
  atualizadoEm: number;
}

/**
 * Prato fora do acervo de receitas (hoje, estimado pela IA): fica guardado para a busca do
 * registro achar de novo, sem consultar a IA outra vez. Nutrientes por UMA porção.
 */
export interface PratoSalvo {
  id: string;
  nome: string;
  /** Porção em palavras, ex.: "1 prato (≈ 350 g)". */
  porcao: string;
  gramas: number;
  nutrientes: Nutrientes100g;
  ingredientes: string[];
  origem: 'ia';
  criadoEm: number;
}

/** Fome registrada à mão. Sem tela desde 30/12/2026 (o diário é do Pombo); segue no backup. */
export interface RegistroFome {
  id: string;
  /** Dia local 'AAAA-MM-DD', como o consumo. */
  dia: string;
  /** Quando a fome foi sentida (ms). */
  hora: number;
  /** 1 = leve, 2 = fome, 3 = muita fome. */
  intensidade: 1 | 2 | 3;
  criadoEm: number;
}

/** Peso do dia. Sem tela desde 30/12/2026 (o diário é do Pombo); segue no backup. */
export interface RegistroPeso {
  /** Dia local 'AAAA-MM-DD' — chave primária: um registro por dia. */
  dia: string;
  kg: number;
  criadoEm: number;
}

/** Água bebida num dia, em ml (um registro por dia; o copo é preferência). */
export interface RegistroAgua {
  /** Dia no formato local 'AAAA-MM-DD'. */
  dia: string;
  ml: number;
  atualizadoEm: number;
}

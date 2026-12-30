// Painel do dia: a tela inicial. O que o plano marcou, a despensa, a água e o exercício.
//
// O diário (refeições, calorias, peso e fome) fica no Pombo desde 30/12/2026; aqui sobra só o
// que depende das receitas e da despensa. O dia é navegável para acertar o de ontem.

import { useMemo, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  CalendarDaysIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PencilSquareIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';
import { db } from '../../db/db';
import { baixarDespensaPorPreparo, registrarExercicio, restaurarNaDespensa } from '../../db/repo';
import { baixaPorPreparoLigada } from '../../lib/preferencias';
import { abrirPombo, pomboDisponivel } from '../../lib/atalhos';
import { receitasDoDia, type ItemAgendado } from '../../lib/agenda';
import { chaveDia, dataDaChave, rotuloDiaCurto, somarDias } from '../../lib/consumo';
import { rotulosRefeicoes } from '../../lib/refeicoes';
import { chavePreparo, fracaoDoPreparo, usePreparadas } from '../../lib/preparadas';
import { capitalizar } from '../../lib/format';
import PlanejadoDoDia from './PlanejadoDoDia';
import DespensaHoje from './DespensaHoje';
import RegistrarExercicio from './RegistrarExercicio';
import CartaoAgua from './CartaoAgua';
import ListaExercicios from './ListaExercicios';
import { toast } from '../../lib/toast';
import { hapticLeve } from '../../lib/haptics';
import type { PlanItem, Recipe } from '../../types';

export default function PainelDia({ recipes, itensPlano }: { recipes: Recipe[]; itensPlano: PlanItem[] }) {
  const [dia, setDia] = useState(() => chaveDia());
  const [registrandoExercicio, setRegistrandoExercicio] = useState(false);
  const [preparadas, marcarPreparada] = usePreparadas();
  const seletorData = useRef<HTMLInputElement>(null);
  const rotulos = useMemo(rotulosRefeicoes, []);

  const exercicios = useLiveQuery(() => db.exercicios.where('dia').equals(dia).toArray(), [dia]) ?? [];
  const despensa = useLiveQuery(() => db.geladeira.toArray(), []) ?? [];

  const planejado = useMemo(
    () => receitasDoDia(itensPlano, new Map(recipes.map((r) => [r.id, r])), dataDaChave(dia).getDay()),
    [recipes, itensPlano, dia],
  );

  async function alternar(item: ItemAgendado, feita: boolean) {
    const chave = chavePreparo(item);
    marcarPreparada(dia, chave, feita, chaveDia());
    hapticLeve();
    if (!feita || !baixaPorPreparoLigada()) return;
    const { anteriores, alterados } = await baixarDespensaPorPreparo(item.recipe, fracaoDoPreparo(item));
    if (alterados === 0) return;
    toast(`${alterados} ${alterados === 1 ? 'item baixado' : 'itens baixados'} da despensa.`, 'sucesso', {
      rotulo: 'Desfazer',
      onClick: () => {
        void restaurarNaDespensa(anteriores);
        marcarPreparada(dia, chave, false, chaveDia());
      },
    });
  }

  return (
    <div className="space-y-4">
      <div className="card space-y-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <button onClick={() => setDia(somarDias(dia, -1))} aria-label="Dia anterior" className="btn-icon p-2">
            <ChevronLeftIcon className="size-4" />
          </button>
          <div className="flex min-w-0 items-center gap-2">
            {dia === chaveDia() && <span className="size-2 shrink-0 rounded-full bg-red-500" title="Hoje" />}
            <p className="truncate text-sm font-bold">{rotuloDiaCurto(dia)}</p>
            <button
              onClick={() => seletorData.current?.showPicker?.() ?? seletorData.current?.click()}
              aria-label="Escolher data"
              title="Escolher data"
              className="text-stone-400 dark:text-stone-500"
            >
              <CalendarDaysIcon className="size-4" />
            </button>
            {/* O input existe só para abrir o calendário nativo; quem mostra a data é o texto. */}
            <input
              ref={seletorData}
              type="date"
              value={dia}
              onChange={(e) => e.target.value && setDia(e.target.value)}
              className="sr-only"
              tabIndex={-1}
              aria-hidden
            />
          </div>
          <button onClick={() => setDia(somarDias(dia, 1))} aria-label="Próximo dia" className="btn-icon p-2">
            <ChevronRightIcon className="size-4" />
          </button>
        </div>

        <PlanejadoDoDia itens={planejado} rotulos={rotulos} feitas={preparadas[dia] ?? []} onAlternar={alternar} />

        {pomboDisponivel() && (
          <button
            onClick={() => abrirPombo().catch(() => toast('O Pombo não está instalado neste aparelho.', 'erro'))}
            className="btn-outline w-full"
          >
            <PencilSquareIcon className="size-4" /> Registrar refeição no Pombo
          </button>
        )}
      </div>

      <DespensaHoje despensa={despensa} />

      <div className="card space-y-4 p-4">
        <CartaoAgua dia={dia} />
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-stone-600 dark:text-stone-300">Exercício</span>
            <button
              onClick={() => setRegistrandoExercicio(true)}
              aria-label="Registrar exercício"
              title="Registrar exercício"
              className="btn-icon p-2"
            >
              <PlusIcon className="size-4" />
            </button>
          </div>
          <ListaExercicios exercicios={exercicios} />
        </div>
      </div>

      {registrandoExercicio && (
        <RegistrarExercicio
          onRegistrar={async (dados) => {
            await registrarExercicio({ dia, ...dados });
            hapticLeve();
            setRegistrandoExercicio(false);
            toast(`${capitalizar(dados.nome)} registrado.`);
          }}
          onFechar={() => setRegistrandoExercicio(false)}
        />
      )}
    </div>
  );
}

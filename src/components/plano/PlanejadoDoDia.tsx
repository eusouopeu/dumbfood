// O que o plano marcou para o dia. "Preparei" desconta os ingredientes da despensa; o que foi
// comido é registrado no Pombo.

import { Link } from 'react-router-dom';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { CheckCircleIcon as CheckCircleCheio } from '@heroicons/react/24/solid';
import { capitalizar } from '../../lib/format';
import { chavePreparo } from '../../lib/preparadas';
import type { ItemAgendado } from '../../lib/agenda';

export default function PlanejadoDoDia({
  itens,
  rotulos,
  feitas,
  onAlternar,
}: {
  itens: ItemAgendado[];
  rotulos: Record<string, string>;
  feitas: string[];
  onAlternar: (item: ItemAgendado, feita: boolean) => void;
}) {
  if (itens.length === 0)
    return (
      <div className="py-4 text-center">
        <p className="text-sm text-stone-500 dark:text-stone-400">Nada planejado para este dia.</p>
        <Link to="/plano/dias" className="btn-outline mt-3 inline-flex">
          Planejar a semana
        </Link>
      </div>
    );

  return (
    <ul className="divide-y divide-stone-100 dark:divide-stone-700">
      {itens.map((i) => {
        const chave = chavePreparo(i);
        const feita = feitas.includes(chave);
        const titulo = capitalizar(i.recipe.titulo);
        return (
          <li key={chave} className="flex items-center gap-2 py-1">
            <Link to={`/receita/${i.recipe.id}`} className="min-w-0 flex-1 py-1.5">
              {i.refeicao && (
                <span className="block text-xs text-stone-500 dark:text-stone-400">{rotulos[i.refeicao] ?? i.refeicao}</span>
              )}
              <span className={`block truncate text-sm font-semibold ${feita ? 'text-stone-400 dark:text-stone-500' : ''}`}>
                {titulo}
              </span>
            </Link>
            <button
              onClick={() => onAlternar(i, !feita)}
              aria-pressed={feita}
              aria-label={feita ? `Desmarcar ${titulo}` : `Preparei ${titulo}`}
              title={feita ? 'Desmarcar' : 'Preparei'}
              className="flex size-11 flex-shrink-0 items-center justify-center rounded-full"
            >
              {feita ? (
                <CheckCircleCheio className="size-6 text-green-600 dark:text-green-400" />
              ) : (
                <CheckCircleIcon className="size-6 text-stone-400 dark:text-stone-500" />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

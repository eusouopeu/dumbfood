// Despensa no dia: só aparece quando algo está vencendo ou acabando.

import { Link } from 'react-router-dom';
import { ChevronRightIcon } from '@heroicons/react/24/outline';
import { capitalizar } from '../../lib/format';
import { itensAcabando } from '../../lib/despensaAcabando';
import { rotuloValidade, statusValidade } from '../../lib/validade';
import type { GeladeiraItem } from '../../types';

const NA_TELA = 4;

function resumir(nomes: string[]): string {
  const resto = nomes.length - NA_TELA;
  return nomes.slice(0, NA_TELA).join(', ') + (resto > 0 ? ` e mais ${resto}` : '');
}

export default function DespensaHoje({ despensa }: { despensa: GeladeiraItem[] }) {
  const vencendo = despensa
    .filter((g) => g.validade && statusValidade(g.validade) !== 'ok')
    .sort((a, b) => a.validade! - b.validade!)
    .map((g) => `${capitalizar(g.nome)} (${rotuloValidade(g.validade!)})`);
  const acabando = itensAcabando(despensa).map(capitalizar);
  const linhas = [
    { titulo: 'Vencendo', texto: resumir(vencendo), n: vencendo.length },
    { titulo: 'Acabando', texto: resumir(acabando), n: acabando.length },
  ].filter((l) => l.n > 0);
  if (linhas.length === 0) return null;

  return (
    <Link to="/geladeira" className="card flex items-center gap-3 p-4">
      <span className="min-w-0 flex-1 space-y-2">
        {linhas.map((l) => (
          <span key={l.titulo} className="block">
            <span className="section-heading block text-sm">{l.titulo}</span>
            <span className="block text-sm text-stone-600 dark:text-stone-300">{l.texto}</span>
          </span>
        ))}
      </span>
      <ChevronRightIcon className="size-5 flex-shrink-0 text-stone-400 dark:text-stone-500" />
    </Link>
  );
}

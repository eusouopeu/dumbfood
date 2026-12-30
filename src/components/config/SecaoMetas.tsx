// Configurações › Metas: o que a Semana, o Mercado, o código de barras e a água comparam.
// Perfil, peso e metas do diário ficam no Pombo.

import { useMetaDiaria, useMetaSalva } from '../../lib/metas';
import { useCopoAgua, useMetaAgua } from '../../lib/agua';
import Secao from '../Secao';

function Campo({ rotulo, valor, min, step, onChange }: { rotulo: string; valor: number; min: number; step: number; onChange: (n: number) => void }) {
  return (
    <label className="block">
      <span className="block text-xs text-stone-500 dark:text-stone-400">{rotulo}</span>
      <input
        className="input py-1.5"
        type="number"
        inputMode="numeric"
        min={min}
        step={step}
        defaultValue={valor}
        onChange={(e) => {
          const n = Number(e.target.value);
          if (Number.isFinite(n) && n >= min) onChange(n);
        }}
      />
    </label>
  );
}

export default function SecaoMetas() {
  const { kcal } = useMetaDiaria();
  const [meta, setMeta] = useMetaSalva();
  const [copo, setCopo] = useCopoAgua();
  const [agua, setAgua] = useMetaAgua();
  return (
    <Secao chave="cfg-metas" titulo="Metas" subtitulo="calorias do plano e água" padraoAberta={false}>
      <div className="grid grid-cols-3 items-end gap-2">
        <Campo rotulo="Calorias por dia (kcal)" valor={kcal} min={800} step={10} onChange={(n) => setMeta({ ...meta, kcal: n })} />
        <Campo rotulo="Água por dia (ml)" valor={agua} min={250} step={250} onChange={setAgua} />
        <Campo rotulo="Copo (ml)" valor={copo} min={50} step={50} onChange={setCopo} />
      </div>
    </Secao>
  );
}

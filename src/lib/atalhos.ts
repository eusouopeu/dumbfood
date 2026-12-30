// Ponte com o plugin nativo Android `Atalhos` (ver android/.../AtalhosPlugin.java): atalhos
// do ícone, avisos por lugar e a passagem ao Pombo. No PWA não há implementação.

import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';

interface AtalhosPlugin {
  addListener(eventName: 'abrir', listenerFunc: (data: { destino: string }) => void): Promise<PluginListenerHandle>;
  abrirPombo(): Promise<void>;
}

export const Atalhos = registerPlugin<AtalhosPlugin>('Atalhos');

/** Rota do app para cada destino (o host de dumbfood://<destino>); desconhecido cai na tela inicial. */
export function rotaDoAtalho(destino: string): string {
  if (destino === 'lista' || destino === 'mercado') return '/lista';
  if (destino === 'importar') return '/importar';
  if (destino === 'semana') return '/plano/dias';
  return '/';
}

/** O diário mora no Pombo: só há para onde ir no app Android. */
export const pomboDisponivel = (): boolean => Capacitor.isNativePlatform();

/** Abre o Pombo na folha de registrar refeição; rejeita se ele não está instalado. */
export function abrirPombo(): Promise<void> {
  return Atalhos.abrirPombo();
}

import data from '../content/compare.json';
import type { StateKey } from './data';

export type County = { name: string; rate: number; note?: string };
export type StateFacts = {
  k: StateKey; name: string; incomeTax: number; incomeNote: string; propertyNote: string; salesNote: string; carNote: string; utilitiesNote: string; agentNote: string; counties: County[];
};
export const COMPARE = data as unknown as {
  eyebrow: string; title: string; lede: string; checked: string; states: StateFacts[];
  hubs: string[]; drives: { from: string; k: StateKey; times: string[] }[]; sources: { label: string; url: string }[];
};
export const STATE_BG: Record<string, string> = { NC: '#3E6A3F', GA: '#8A5A35', TN: '#2A3A22' };
export const pct = (r: number) => (r === 0 ? '0%' : `${(r * 100).toFixed(2).replace(/0$/, '')}%`);

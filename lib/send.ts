import { SITE } from './site';

export type SendResult = 'sent' | 'preview' | 'error';

/**
 * Sends a form to every destination that is switched on in content/settings.json:
 *  - formAccessKey: Web3Forms (emails the lead to Matt; free plan, no server needed)
 *  - leadWebhook: any URL that accepts JSON, e.g. a Lofty lead webhook or a Zapier/Make hook
 * With neither set, nothing is sent and the form says it is a preview.
 */
export async function sendForm(form: HTMLFormElement, subject: string): Promise<SendResult> {
  const fd = new FormData(form);
  // Honeypot: real people never see or fill this field.
  if (String(fd.get('company_site') ?? '')) return 'sent';
  fd.delete('company_site');
  const data: Record<string, string> = {};
  fd.forEach((v, k) => { if (typeof v === 'string' && v.trim()) data[k] = data[k] ? `${data[k]}, ${v}` : v.trim(); });
  data.page = window.location.pathname;

  const jobs: Promise<Response>[] = [];
  if (SITE.forms.web3formsKey) {
    jobs.push(fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: SITE.forms.web3formsKey, subject, from_name: 'mattnicholson.homes', ...data }),
    }));
  }
  if (SITE.forms.webhook) {
    jobs.push(fetch(SITE.forms.webhook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ subject, ...data }) }));
  }
  if (!jobs.length) return 'preview';
  const results = await Promise.allSettled(jobs);
  return results.some((r) => r.status === 'fulfilled' && r.value.ok) ? 'sent' : 'error';
}

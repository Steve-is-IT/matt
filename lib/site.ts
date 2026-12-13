/**
 * Site-wide facts. Anything set to null renders as a visibly highlighted
 * [PLACEHOLDER] on the page until real data is filled in.
 *
 * Compliance: the firm bar (firm name + firm phone) must appear on every page
 * (GA rule 520-1-.09, TN rule 1260-02-.12, NCREC advertising rules). The firm
 * name must be shown at the same size or larger than the agent's name.
 */
import settings from '../content/settings.json';

/** Empty fields in the admin mean "not filled in yet" and show as placeholders. */
const v = (x: unknown) => (typeof x === 'string' && x.trim() ? x.trim() : null);

export const SITE = {
  agentName: 'Matt Nicholson',
  firmName: 'RE/MAX Mountain Properties',
  teamName: 'The Poltrock Team',
  slogan: v((settings as { slogan?: string }).slogan) as string | null,
  firmPhone: v(settings.firmPhone) as string | null,
  agentPhone: v(settings.agentPhone) as string | null,
  agentEmail: v(settings.agentEmail) as string | null,
  ncLicense: v(settings.ncLicense) as string | null,
  officeAddress: v(settings.officeAddress) as string | null,
  officeCityZip: v(settings.officeCityZip) ?? 'Murphy, NC 28906',
  officeHours: v(settings.officeHours) as string | null,
  showSampleListings: settings.showSampleListings !== false,
  listingFirm: v(settings.defaultListingFirm) as string | null,
  taxRatesUpdated: v(settings.taxRatesUpdated) as string | null,
  teamSiteUrl: 'https://thepoltrockteam.com',
  /** Lofty IDX (The Poltrock Team, Matt as assigned agent). Fill in when the team admin provides them. */
  idx: {
    /** JSON listings feed (via a small proxy that holds the Lofty key). null = sample listings. */
    feedUrl: null as string | null,
    /** Full Lofty search page, e.g. the team site's search with Matt's agent id. Used by "Search all homes". */
    searchPageUrl: null as string | null,
  },
  /** Where forms go. Both empty = forms show a "preview only" note and send nothing. */
  forms: {
    web3formsKey: v((settings as { formAccessKey?: string }).formAccessKey) as string | null,
    webhook: v((settings as { leadWebhook?: string }).leadWebhook) as string | null,
  },
};

export const PH = {
  firmPhone: '[FIRM PHONE]',
  agentPhone: '[AGENT PHONE]',
  ncLicense: '[LICENSE #]',
  officeAddress: '[OFFICE ADDRESS]',
  listingFirm: '[LISTING FIRM]',
  taxRatesUpdated: '[DATE]',
} as const;

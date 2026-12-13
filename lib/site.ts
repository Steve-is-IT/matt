/**
 * Site-wide facts. Anything set to null renders as a visibly highlighted
 * [PLACEHOLDER] on the page until real data is filled in.
 *
 * Compliance: the firm bar (firm name + firm phone) must appear on every page
 * (GA rule 520-1-.09, TN rule 1260-02-.12, NCREC advertising rules). The firm
 * name must be shown at the same size or larger than the agent's name.
 */
import settings from '../content/settings.json';
import integrations from '../content/integrations.json';

/** Empty fields in the admin mean "not filled in yet" and show as placeholders. */
const S = integrations as Record<string, unknown>;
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
  teamSiteUrl: 'https://thepoltrockteam.com',
  /** Gutter background on wide screens: topo (real terrain map), forest, or forest-parallax. */
  backdrop: (['topo', 'forest', 'forest-parallax'].includes((settings as { backdrop?: string }).backdrop as string) ? (settings as { backdrop?: string }).backdrop : 'forest') as 'topo' | 'forest' | 'forest-parallax',
  /** Lofty IDX (The Poltrock Team, Matt as assigned agent). All four are set in the owner admin under Integrations; blank = off. */
  idx: {
    /** Matt's Lofty search page. May contain {q} {min} {max} {type} {beds} {acres}, filled from the on-site search. */
    searchPageUrl: v(S.idxSearchUrl) as string | null,
    /** Lofty page where buyers register and save a search (gets listing alerts from Lofty). */
    alertsUrl: v(S.idxAlertsUrl) as string | null,
    /** JSON listings feed (via a small proxy that holds the API key). Records are mapped in lib/listings/reso.ts. */
    feedUrl: v(S.idxFeedUrl) as string | null,
    /** Embed code from Lofty CMS > Widgets (Featured Listings). */
    featuredWidget: v(S.idxFeaturedWidget) as string | null,
  },
  /** Where forms go. Both empty = forms show a "preview only" note and send nothing. */
  forms: {
    web3formsKey: v(S.formAccessKey) as string | null,
    webhook: v(S.leadWebhook) as string | null,
  },
};

export const PH = {
  firmPhone: '[FIRM PHONE]',
  agentPhone: '[AGENT PHONE]',
  ncLicense: '[LICENSE #]',
  officeAddress: '[OFFICE ADDRESS]',
  listingFirm: '[LISTING FIRM]',
} as const;

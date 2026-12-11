/**
 * Site-wide facts. Anything set to null renders as a visibly highlighted
 * [PLACEHOLDER] on the page until real data is filled in.
 *
 * Compliance: the firm bar (firm name + firm phone) must appear on every page
 * (GA rule 520-1-.09, TN rule 1260-02-.12, NCREC advertising rules). The firm
 * name must be shown at the same size or larger than the agent's name.
 */
export const SITE = {
  agentName: 'Matt Nicholson',
  firmName: 'RE/MAX Mountain Properties',
  teamName: 'The Poltrock Team',
  firmPhone: '(828) 557-2270' as string | null, // thepoltrockteam.com footer
  agentPhone: '(309) 242-7200' as string | null, // Matt's mobile (from Steve)
  agentEmail: null as string | null, // used by the mobile Email button
  ncLicense: null as string | null, // [LICENSE #]
  officeAddress: '1900 W US Highway 64' as string | null, // RE/MAX Mountain Properties - The Poltrock Team (thepoltrockteam.com, remax.com)
  officeCityZip: 'Murphy, NC 28906',
  listingFirm: null as string | null, // [LISTING FIRM] — per listing once IDX is live
  taxRatesUpdated: null as string | null, // [DATE] for the Compare the States disclaimer
  teamSiteUrl: 'https://thepoltrockteam.com',
  privacyUrl: '#',
  /** Lofty IDX (The Poltrock Team, Matt as assigned agent). Fill in when the team admin provides them. */
  idx: {
    /** JSON listings feed (via a small proxy that holds the Lofty key). null = sample listings. */
    feedUrl: null as string | null,
    /** Full Lofty search page, e.g. the team site's search with Matt's agent id. Used by "Search all homes". */
    searchPageUrl: null as string | null,
  },
  leadEndpoint: null as string | null,
};

export const PH = {
  firmPhone: '[FIRM PHONE]',
  agentPhone: '[AGENT PHONE]',
  ncLicense: '[LICENSE #]',
  officeAddress: '[OFFICE ADDRESS]',
  listingFirm: '[LISTING FIRM]',
  taxRatesUpdated: '[DATE]',
} as const;

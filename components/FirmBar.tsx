import { SITE, PH } from '../lib/site';
import { Ph } from './Ph';

/** Legally required on every page (GA 520-1-.09, TN 1260-02-.12, NCREC). */
export function FirmBar() {
  return (
    <div className="firmbar">
      <span>
        RE/MAX MOUNTAIN PROPERTIES · <span className="firmbar__team">THE POLTROCK TEAM · </span><Ph value={SITE.firmPhone} label={PH.firmPhone} />
      </span>
      <span>
        MATT NICHOLSON · <Ph value={SITE.agentPhone} label={PH.agentPhone} /> · NC LIC. <Ph value={SITE.ncLicense} label={PH.ncLicense} />
      </span>
    </div>
  );
}

import { SITE, PH } from '../lib/site';
import { Ph } from './Ph';

const Tel = ({ n, label }: { n: string | null; label: string }) =>
  n ? <a className="firmbar__tel" href={`tel:+1${n.replace(/\D/g, '')}`}>{n}</a> : <Ph value={n} label={label} />;

/** Legally required on every page (GA 520-1-.09, TN 1260-02-.12, NCREC). */
export function FirmBar() {
  return (
    <div className="firmbar">
      <span>
        RE/MAX MOUNTAIN PROPERTIES · <span className="firmbar__team">THE POLTROCK TEAM · </span><Tel n={SITE.firmPhone} label={PH.firmPhone} />
      </span>
      <span>
        MATT NICHOLSON · <Tel n={SITE.agentPhone} label={PH.agentPhone} /> · NC LIC. <Ph value={SITE.ncLicense} label={PH.ncLicense} />
      </span>
    </div>
  );
}

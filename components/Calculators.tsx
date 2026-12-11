'use client';
import { useMemo, useState } from 'react';

const money = (n: number) => (n < 0 ? '−' : '') + '$' + Math.round(Math.abs(n)).toLocaleString('en-US');
const num = (s: string) => { const n = parseFloat(s.replace(/[^\d.]/g, '')); return Number.isFinite(n) ? n : 0; };

function In({ id, label, value, set, suffix, prefix, step }: { id: string; label: string; value: string; set: (v: string) => void; suffix?: string; prefix?: string; step?: string }) {
  return (
    <label className="calc__in" htmlFor={id}>
      <span>{label}</span>
      <span className="calc__box">
        {prefix && <i>{prefix}</i>}
        <input id={id} inputMode="decimal" value={value} step={step} onChange={(e) => set(e.target.value)} />
        {suffix && <i>{suffix}</i>}
      </span>
    </label>
  );
}

function Row({ label, value, strong, minus }: { label: string; value: number; strong?: boolean; minus?: boolean }) {
  return (
    <div className={`calc__row ${strong ? 'calc__row--total' : ''}`}>
      <dt>{label}</dt>
      <dd>{minus && value > 0 ? '−' : ''}{money(value)}</dd>
    </div>
  );
}

/** Monthly payment plus a rough cash-to-close for a buyer. */
export function MortgageCalc() {
  const [price, setPrice] = useState('450,000');
  const [down, setDown] = useState('20');
  const [rate, setRate] = useState('6.5');
  const [years, setYears] = useState('30');
  const [tax, setTax] = useState('0.55');
  const [ins, setIns] = useState('1,800');
  const [hoa, setHoa] = useState('0');
  const [cc, setCc] = useState('3');

  const r = useMemo(() => {
    const p = num(price), d = (p * num(down)) / 100, loan = Math.max(0, p - d);
    const i = num(rate) / 100 / 12, n = num(years) * 12;
    const pi = n ? (i ? (loan * i) / (1 - Math.pow(1 + i, -n)) : loan / n) : 0;
    const taxes = (p * num(tax)) / 100 / 12, insurance = num(ins) / 12, dues = num(hoa);
    const closing = (p * num(cc)) / 100;
    return { loan, pi, taxes, insurance, dues, total: pi + taxes + insurance + dues, d, closing, cash: d + closing };
  }, [price, down, rate, years, tax, ins, hoa, cc]);

  return (
    <div className="calc" aria-labelledby="mc-h">
      <div className="calc__form">
        <h3 id="mc-h">Mortgage and cash to close</h3>
        <div className="calc__grid">
          <In id="mc-price" label="Home price" prefix="$" value={price} set={setPrice} />
          <In id="mc-down" label="Down payment" suffix="%" value={down} set={setDown} />
          <In id="mc-rate" label="Interest rate" suffix="%" value={rate} set={setRate} />
          <label className="calc__in" htmlFor="mc-years"><span>Loan term</span>
            <span className="calc__box"><select id="mc-years" value={years} onChange={(e) => setYears(e.target.value)}><option value="30">30 years</option><option value="20">20 years</option><option value="15">15 years</option></select></span>
          </label>
          <In id="mc-tax" label="Property tax rate" suffix="% / yr" value={tax} set={setTax} />
          <In id="mc-ins" label="Home insurance" prefix="$" suffix="/ yr" value={ins} set={setIns} />
          <In id="mc-hoa" label="HOA / road dues" prefix="$" suffix="/ mo" value={hoa} set={setHoa} />
          <In id="mc-cc" label="Closing costs" suffix="% of price" value={cc} set={setCc} />
        </div>
      </div>
      <div className="calc__out" aria-live="polite">
        <span className="calc__label">ESTIMATED MONTHLY PAYMENT</span>
        <strong className="calc__big">{money(r.total)}<small>/mo</small></strong>
        <dl className="calc__rows">
          <Row label="Principal and interest" value={r.pi} />
          <Row label="Property tax" value={r.taxes} />
          <Row label="Insurance" value={r.insurance} />
          {r.dues > 0 && <Row label="HOA / road dues" value={r.dues} />}
        </dl>
        <span className="calc__label">CASH TO CLOSE (ROUGH)</span>
        <dl className="calc__rows">
          <Row label="Down payment" value={r.d} />
          <Row label="Closing costs" value={r.closing} />
          <Row label="Total" value={r.cash} strong />
        </dl>
        <p className="calc__note">Estimates only, not a loan offer. Rates, taxes, insurance and lender fees vary; mortgage insurance may apply under 20% down. A lender gives you real numbers.</p>
      </div>
    </div>
  );
}

/** Seller net sheet: what's left after the payoff and costs of sale. */
export function NetProceedsCalc() {
  const [price, setPrice] = useState('450,000');
  const [payoff, setPayoff] = useState('180,000');
  const [comm, setComm] = useState('5');
  const [attorney, setAttorney] = useState('750');
  const [repairs, setRepairs] = useState('2,500');
  const [concessions, setConcessions] = useState('0');
  const [taxes, setTaxes] = useState('1,200');

  const r = useMemo(() => {
    const p = num(price);
    // NC excise (revenue stamp) tax: $1 per $500 of price, paid by the seller.
    const excise = Math.ceil(p / 500);
    const commission = (p * num(comm)) / 100;
    const costs = commission + excise + num(attorney) + num(repairs) + num(concessions) + num(taxes);
    return { p, excise, commission, costs, net: p - num(payoff) - costs };
  }, [price, payoff, comm, attorney, repairs, concessions, taxes]);

  return (
    <div className="calc" aria-labelledby="np-h">
      <div className="calc__form">
        <h3 id="np-h">Seller net proceeds</h3>
        <div className="calc__grid">
          <In id="np-price" label="Sale price" prefix="$" value={price} set={setPrice} />
          <In id="np-payoff" label="Mortgage payoff" prefix="$" value={payoff} set={setPayoff} />
          <In id="np-comm" label="Total commission" suffix="%" value={comm} set={setComm} />
          <In id="np-att" label="Closing attorney / deed prep" prefix="$" value={attorney} set={setAttorney} />
          <In id="np-rep" label="Repairs after inspection" prefix="$" value={repairs} set={setRepairs} />
          <In id="np-con" label="Buyer concessions" prefix="$" value={concessions} set={setConcessions} />
          <In id="np-tax" label="Prorated property tax" prefix="$" value={taxes} set={setTaxes} />
        </div>
      </div>
      <div className="calc__out" aria-live="polite">
        <span className="calc__label">ESTIMATED NET TO YOU</span>
        <strong className="calc__big">{money(r.net)}</strong>
        <dl className="calc__rows">
          <Row label="Sale price" value={r.p} />
          <Row label="Mortgage payoff" value={num(payoff)} minus />
          <Row label="Commission" value={r.commission} minus />
          <Row label="NC excise tax ($1 per $500)" value={r.excise} minus />
          <Row label="Attorney, repairs, concessions, taxes" value={num(attorney) + num(repairs) + num(concessions) + num(taxes)} minus />
          <Row label="Net proceeds" value={r.net} strong />
        </dl>
        <p className="calc__note">Estimate only. Commissions are negotiable and not set by law. Your closing attorney prepares the final settlement statement.</p>
      </div>
    </div>
  );
}

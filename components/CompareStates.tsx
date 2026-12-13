'use client';
import { useState } from 'react';
import Link from 'next/link';
import { money } from '../lib/data';
import { COMPARE, STATE_BG, pct } from '../lib/compare';

/** Property tax + state income tax on wages, by county. Figures come from content/compare.json (admin: "State comparison"). */
export function CompareStates({ full = false }: { full?: boolean }) {
  const [price, setPrice] = useState(425000);
  const [income, setIncome] = useState(90000);
  const [pick, setPick] = useState<number[]>(COMPARE.states.map(() => 0));
  const rows = COMPARE.states.map((s, i) => {
    const c = s.counties[pick[i]] ?? s.counties[0];
    return { s, c, prop: price * c.rate, inc: income * s.incomeTax };
  });
  const totals = rows.map((r) => r.prop + r.inc);
  const max = Math.max(...totals, 1);
  const H = full ? 'h1' : 'h2';
  return (
    <section className={`compare ${full ? 'compare--full' : ''}`} id="compare" aria-labelledby="compare-h">
      <div className="compare__left">
        <span className="eyebrow eyebrow--brown">{full ? 'THE TAX CALCULATOR' : 'COMPARE THE STATES'}</span>
        <H id="compare-h">Same house, three tax bills.</H>
        <p>Move the sliders and pick a county to compare yearly property tax plus state income tax on wages across the state line.</p>
        <div className="sliders">
          <label className="slider">
            <span className="slider__row"><span>Home price</span><output>{money(price)}</output></span>
            <input type="range" min={150000} max={1200000} step={5000} value={price} onChange={(e) => setPrice(+e.target.value)} />
          </label>
          <label className="slider">
            <span className="slider__row"><span>Household wages</span><output>{money(income)}</output></span>
            <input type="range" min={0} max={300000} step={5000} value={income} onChange={(e) => setIncome(+e.target.value)} />
          </label>
        </div>
        {!full && <Link className="compare__more" href="/compare/">Compare NC, GA &amp; TN side by side →</Link>}
      </div>
      <div className="compare__right">
        {rows.map((r, i) => (
          <div key={r.s.k} className="taxrow" style={{ background: STATE_BG[r.s.k] }}>
            <div className="taxrow__st">
              <span>{r.s.k}</span>
              <label className="taxrow__co">
                <span className="sr-only">{r.s.name} county</span>
                <select value={pick[i]} onChange={(e) => setPick(pick.map((p, j) => (j === i ? +e.target.value : p)))}>
                  {r.s.counties.map((c, j) => <option key={c.name} value={j}>{c.name.toUpperCase()} CO.</option>)}
                </select>
              </label>
            </div>
            <div><small>PROPERTY TAX · {pct(r.c.rate)}</small><b>{money(r.prop)}</b></div>
            <div><small>INCOME TAX · {pct(r.s.incomeTax)}</small><b>{money(r.inc)}</b></div>
            <div className="taxrow__total">
              <span>{money(totals[i])}<em> /yr</em></span>
              <div className="bar"><div style={{ width: Math.max(4, (totals[i] / max) * 100) + '%' }} /></div>
            </div>
          </div>
        ))}
        <p className="compare__disc">
          ESTIMATES FOR UNINCORPORATED AREAS, BEFORE EXEMPTIONS AND CITY OR FIRE DISTRICT TAXES. INCOME TAX IS A FLAT RATE ON WAGES BEFORE DEDUCTIONS. NOT TAX
          OR LEGAL ADVICE. RATES CHECKED {COMPARE.checked.toUpperCase()}{full ? '; SOURCES BELOW' : ''}.
        </p>
      </div>
    </section>
  );
}

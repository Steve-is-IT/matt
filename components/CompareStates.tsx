'use client';
import { useState } from 'react';
import { RATES, ST_NAME, money } from '../lib/data';
import { SITE, PH } from '../lib/site';
import { Ph } from './Ph';

export function CompareStates() {
  const [price, setPrice] = useState(425000);
  const [income, setIncome] = useState(90000);
  const totals = RATES.map((r) => price * r.pr + income * r.ir);
  const max = Math.max(...totals, 1);
  return (
    <section className="compare" id="compare" aria-labelledby="compare-h">
      <div className="compare__left">
        <span className="eyebrow eyebrow--brown">COMPARE THE STATES</span>
        <h2 id="compare-h">Same house, three tax bills.</h2>
        <p>
          Thinking of moving to North Carolina? Move the sliders to compare yearly property tax plus state income tax on wages with nearby Georgia and
          Tennessee.
        </p>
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
      </div>
      <div className="compare__right">
        {RATES.map((r, i) => (
          <div key={r.k} className="taxrow" style={{ background: r.bg }}>
            <div className="taxrow__st"><span>{ST_NAME[r.k]}</span><small>{r.co}</small></div>
            <div><small>PROPERTY TAX</small><b>{money(price * r.pr)}</b></div>
            <div><small>INCOME TAX</small><b>{money(income * r.ir)}</b></div>
            <div className="taxrow__total">
              <span>{money(totals[i])}<em> /yr</em></span>
              <div className="bar"><div style={{ width: Math.max(4, (totals[i] / max) * 100) + '%' }} /></div>
            </div>
          </div>
        ))}
        <p className="compare__disc">
          ILLUSTRATIVE RATES (NC 3.99%, GA 5.19%, TN 0% ON WAGES; COUNTY RATES APPROXIMATE). NOT TAX OR LEGAL ADVICE. VERIFY WITH A PROFESSIONAL. LAST
          UPDATED <Ph value={SITE.taxRatesUpdated} label={PH.taxRatesUpdated} />.
        </p>
      </div>
    </section>
  );
}

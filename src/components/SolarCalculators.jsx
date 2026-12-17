import { useMemo, useState } from 'react';
import Reveal from './Reveal';

export default function SolarCalculators() {
  const [monthlyUnits, setMonthlyUnits] = useState(450);
  const [systemType, setSystemType] = useState('on-grid');

  const [loanAmount, setLoanAmount] = useState(250000);
  const [interestRate, setInterestRate] = useState(9.5);
  const [tenureYears, setTenureYears] = useState(5);

  const solarEstimate = useMemo(() => {
    if (!Number.isFinite(monthlyUnits) || monthlyUnits <= 0) {
      return { valid: false, kw: 0, text: 'Enter a valid monthly consumption.' };
    }
    const highKw = monthlyUnits / 125;
    const lowKw = monthlyUnits / 100;
    const offGridKw = lowKw / 0.75;
    const recommended = systemType === 'off-grid' ? Math.ceil(offGridKw) : Math.ceil(lowKw);

    const text =
      systemType === 'off-grid'
        ? `Off-grid estimate: ${offGridKw.toFixed(2)} kW after allowing 25% for inverter, battery, and system losses.`
        : `On-grid estimate: ${highKw.toFixed(2)} kW (at 125 units/kW/mo) to ${lowKw.toFixed(2)} kW (at 100 units/kW/mo). Recommended: ${recommended.toFixed(1)} kW.`;

    return { valid: true, kw: recommended, text };
  }, [monthlyUnits, systemType]);

  const emiEstimate = useMemo(() => {
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;
    if (loanAmount <= 0 || monthlyRate <= 0 || months <= 0) {
      return 'Enter valid loan, interest rate, and tenure values.';
    }
    const emi =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    return `Estimated EMI: INR ${Math.round(emi).toLocaleString('en-IN')} / month`;
  }, [loanAmount, interestRate, tenureYears]);

  return (
    <div className="split-grid stagger-grid" style={{ marginTop: '2.5rem' }}>
      <Reveal className="inquiry-card" style={{ '--i': 1 }}>
        <h3>Solar System Size Estimator</h3>
        <p>Estimate recommended solar plant capacity based on your monthly electricity units.</p>

        <div className="form-field" style={{ marginBottom: '1rem' }}>
          <label htmlFor="solarUnitsRange">
            Monthly Consumption: <strong>{Number(monthlyUnits).toLocaleString('en-IN')} Units (kWh)</strong>
          </label>
          <input
            id="solarUnitsRange"
            type="range"
            min="100"
            max="5000"
            step="50"
            value={monthlyUnits}
            onChange={(e) => setMonthlyUnits(Number(e.target.value))}
          />
        </div>

        <div style={{ display: 'flex', gap: '1.25rem', marginBottom: '1rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
            <input
              type="radio"
              name="solarSystem"
              checked={systemType === 'on-grid'}
              onChange={() => setSystemType('on-grid')}
            />
            On-Grid
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
            <input
              type="radio"
              name="solarSystem"
              checked={systemType === 'off-grid'}
              onChange={() => setSystemType('off-grid')}
            />
            Off-Grid (with Battery)
          </label>
        </div>

        {solarEstimate.valid && (
          <div className="form-status success">
            <strong>Required Capacity: {solarEstimate.kw} kW</strong>
            <div style={{ marginTop: '0.3rem', fontWeight: 500 }}>{solarEstimate.text}</div>
          </div>
        )}
      </Reveal>

      <Reveal className="inquiry-card" style={{ '--i': 2 }}>
        <h3>Solar Finance EMI Calculator</h3>
        <p>Quickly estimate monthly financing for residential or commercial solar installations.</p>

        <div className="inquiry-form">
          <div className="form-field full">
            <label htmlFor="emiLoan">Loan Amount (INR)</label>
            <input
              id="emiLoan"
              type="number"
              min="10000"
              step="10000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
            />
          </div>
          <div className="form-field">
            <label htmlFor="emiRate">Interest Rate (% p.a.)</label>
            <input
              id="emiRate"
              type="number"
              min="1"
              max="30"
              step="0.25"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
            />
          </div>
          <div className="form-field">
            <label htmlFor="emiTenure">Tenure (Years)</label>
            <input
              id="emiTenure"
              type="number"
              min="1"
              max="20"
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
            />
          </div>
          <div className="form-status info" style={{ gridColumn: '1 / -1' }}>
            {emiEstimate}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

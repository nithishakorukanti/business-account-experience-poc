import React, { useMemo, useState } from 'react';

export function ReportingStudio({ regionalPreset }) {
  const [region, setRegion] = useState('UK');
  const [includeForecast, setIncludeForecast] = useState(true);
  const [includeVariance, setIncludeVariance] = useState(true);

  const modules = useMemo(() => {
    const base = regionalPreset[region] ?? [];
    const extras = [];
    if (includeForecast) extras.push('Forward Cash Forecast');
    if (includeVariance) extras.push('Settlement Variance');
    return [...base, ...extras];
  }, [region, includeForecast, includeVariance, regionalPreset]);

  return (
    <section className="panel">
      <div className="panel-header">
        <h3>Customisable Reporting Studio</h3>
        <span className="chip">B2B controls</span>
      </div>
      <div className="reporting-grid">
        <div className="reporting-controls">
          <label>Region</label>
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="UK">UK</option>
            <option value="EU">EU</option>
            <option value="US">US</option>
          </select>
          <label className="checkline"><input type="checkbox" checked={includeForecast} onChange={() => setIncludeForecast((x) => !x)} /> Include cash forecast</label>
          <label className="checkline"><input type="checkbox" checked={includeVariance} onChange={() => setIncludeVariance((x) => !x)} /> Include settlement variance</label>
        </div>
        <div className="reporting-output">
          <h4>Selected Modules</h4>
          <ul>
            {modules.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

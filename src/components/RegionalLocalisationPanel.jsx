import React, { useMemo, useState } from 'react';
import { estimateIntegrationRollout, getConnectorMatrix } from '../services/integrationAdapter';

export function RegionalLocalisationPanel() {
  const [region, setRegion] = useState('UK');
  const connectors = useMemo(() => getConnectorMatrix(), []);
  const rolloutDays = estimateIntegrationRollout(region, Object.keys(connectors).length);

  return (
    <section className="panel">
      <div className="panel-header">
        <h3>Regional Expansion Planner</h3>
        <span className="chip">Extensible platform</span>
      </div>
      <div className="local-grid">
        <div>
          <label>Target region</label>
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option>UK</option>
            <option>EU</option>
            <option>US</option>
          </select>
          <p className="muted">Estimated rollout lead-time: <strong>{rolloutDays} days</strong></p>
        </div>
        <div>
          <h4>Connector Capability Matrix</h4>
          <ul className="connector-list">
            {Object.entries(connectors).map(([name, conf]) => (
              <li key={name}>
                <strong>{name}</strong> • approvals: {String(conf.supportsApprovals)} • reports: {String(conf.supportsCustomReports)} • status: {conf.status}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

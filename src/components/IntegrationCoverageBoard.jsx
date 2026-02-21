import React from 'react';

export function IntegrationCoverageBoard({ rows }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h3>Accounting Integration Coverage</h3>
        <span className="chip">Live matrix</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Provider</th>
              <th>Region</th>
              <th>Health</th>
              <th>Sync Coverage</th>
              <th>Workflow Automation</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.provider}>
                <td>{row.provider}</td>
                <td>{row.region}</td>
                <td>
                  <span className={`health ${row.health.toLowerCase()}`}>{row.health}</span>
                </td>
                <td>{row.syncCoverage}%</td>
                <td>{row.workflowAutomation}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

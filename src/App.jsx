import React from 'react';
import { IntegrationCoverageBoard } from './components/IntegrationCoverageBoard';
import { ApprovalWorkflow } from './components/ApprovalWorkflow';
import { ReportingStudio } from './components/ReportingStudio';
import { RegionalLocalisationPanel } from './components/RegionalLocalisationPanel';
import { integrationData, approvalQueue, regionalPreset } from './data/mockData';

export default function App() {
  return (
    <div className="shell">
      <header className="hero">
        <p className="eyebrow">WISE BUSINESS ACCOUNT EXPERIENCE</p>
        <h1>Frontend Platform PoC</h1>
        <p>
          A frontend-first concept for accounting integrations, payment approvals, transaction reviews,
          regional localisation, and customisable reporting.
        </p>
      </header>

      <main className="layout">
        <IntegrationCoverageBoard rows={integrationData} />
        <ApprovalWorkflow queue={approvalQueue} />
        <ReportingStudio regionalPreset={regionalPreset} />
        <RegionalLocalisationPanel />
      </main>
    </div>
  );
}

export const integrationData = [
  { provider: 'Xero UK', region: 'UK', health: 'Healthy', syncCoverage: 94, workflowAutomation: 88 },
  { provider: 'QuickBooks US', region: 'US', health: 'Warning', syncCoverage: 81, workflowAutomation: 72 },
  { provider: 'DATEV', region: 'DE', health: 'Healthy', syncCoverage: 89, workflowAutomation: 79 },
  { provider: 'FreeAgent', region: 'UK', health: 'Healthy', syncCoverage: 92, workflowAutomation: 85 },
  { provider: 'MYOB', region: 'AU', health: 'Degraded', syncCoverage: 73, workflowAutomation: 66 },
];

export const approvalQueue = [
  { id: 'APR-1001', company: 'Nordlight Trading', amount: 'GBP 24,200', stage: 'Transfer Review', riskFlag: 'Low' },
  { id: 'APR-1002', company: 'KiteHarbor Ltd', amount: 'EUR 61,050', stage: 'Payment Approval', riskFlag: 'Medium' },
  { id: 'APR-1003', company: 'Atlas Components', amount: 'USD 14,310', stage: 'Transfer Review', riskFlag: 'Low' },
];

export const regionalPreset = {
  UK: ['VAT Summary', 'Payment Approval Ledger', 'Fee Breakdown'],
  EU: ['SEPA Transfers', 'Invoice Matching', 'FX Variance Insights'],
  US: ['Vendor Approval Trails', 'Cash Flow Snapshot', 'Tax Buckets'],
};

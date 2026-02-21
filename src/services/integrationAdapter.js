const defaultConnectors = {
  xero: { supportsApprovals: true, supportsCustomReports: true, status: 'connected' },
  quickbooks: { supportsApprovals: true, supportsCustomReports: true, status: 'connected' },
  datev: { supportsApprovals: false, supportsCustomReports: true, status: 'beta' },
};

export function getConnectorMatrix() {
  return defaultConnectors;
}

export function estimateIntegrationRollout(region, connectorCount) {
  const baseDays = region === 'EU' ? 18 : region === 'US' ? 14 : 10;
  return baseDays + connectorCount * 2;
}

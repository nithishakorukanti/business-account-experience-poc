import React, { useState } from 'react';

export function ApprovalWorkflow({ queue }) {
  const [items, setItems] = useState(queue);

  const updateStage = (id, stage) => {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, stage } : item)));
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h3>Payment Approval & Transfer Review Workflow</h3>
        <span className="chip">Fast iteration lane</span>
      </div>
      <div className="cards">
        {items.map((item) => (
          <article key={item.id} className="workflow-card">
            <div className="workflow-meta">
              <strong>{item.company}</strong>
              <span>{item.amount}</span>
            </div>
            <div className="workflow-sub">Case {item.id} • Risk {item.riskFlag}</div>
            <select value={item.stage} onChange={(e) => updateStage(item.id, e.target.value)}>
              <option>Payment Approval</option>
              <option>Transfer Review</option>
              <option>Ready to Settle</option>
            </select>
          </article>
        ))}
      </div>
    </section>
  );
}

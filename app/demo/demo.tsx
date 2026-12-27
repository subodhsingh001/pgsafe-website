'use client';

import { useState } from 'react';

const dependencies = [
  { name: 'billing.accounts.id', kind: 'Column', relation: 'Target', description: 'The migration attempts to drop this column.' },
  { name: 'sales.orders_account_fk', kind: 'Foreign key', relation: 'Direct', description: 'The foreign key references the target column.' },
  { name: 'sales.open_accounts', kind: 'View', relation: 'Direct', description: 'The view reads the target column.' },
  { name: 'sales.accounts_cache', kind: 'Materialized view', relation: 'Transitive', description: 'The materialized view reads the dependent view.' }
];
const steps = [
  { title: 'Baseline', claim: 'Load a reviewed schema into disposable PostgreSQL and capture its dependency graph.' },
  { title: 'Migration', claim: 'Apply an additive column change and compare the graph with the baseline.' },
  { title: 'Rollback', claim: 'Apply the reviewed rollback SQL and compare nodes, edges and schema. Validate data restoration with explicit assertions.' },
  { title: 'Cleanup', claim: 'Remove the disposable container and preserve the report for review.' }
];

export function Demo() {
  const [behavior, setBehavior] = useState<'CASCADE' | 'RESTRICT'>('RESTRICT');
  const [node, setNode] = useState(0);
  const [step, setStep] = useState(0);
  return <>
    <section className="feature">
      <h2>Dependency Explorer</h2>
      <p>Explore the reviewed billing and sales fixture used in the v3.2 verification. This is a preview of the Dependency Explorer.</p>
      <div className="demo-controls" aria-label="Drop behavior">{(['RESTRICT', 'CASCADE'] as const).map(mode =>
        <button type="button" key={mode} aria-pressed={behavior === mode} onClick={() => setBehavior(mode)}>{mode}</button>)}</div>
      <pre>{'ALTER TABLE billing.accounts DROP COLUMN id ' + behavior + ';'}</pre>
      <p role="status">{behavior === 'RESTRICT'
        ? 'RESTRICT refused the drop because these dependencies exist.'
        : 'CASCADE removed dependent objects in the fixture rehearsal. The critical PG002 gate still blocked the result.'}</p>
      <div className="demo-grid"><div className="demo-controls" aria-label="Dependency objects">{dependencies.map((item, i) =>
        <button type="button" key={item.name} aria-pressed={node === i} onClick={() => setNode(i)}>{item.name} · {item.relation}</button>)}</div>
        <article aria-live="polite"><h3>{dependencies[node].name}</h3><p>{dependencies[node].kind} · {dependencies[node].relation}</p><p>{dependencies[node].description}</p></article></div>
    </section>
    <section className="feature">
      <h2>Migration Simulator</h2>
      <p>Walk through the steps of a local PostgreSQL rehearsal using the verified fixture. The demonstration runs entirely in your browser.</p>
      <div className="demo-controls" aria-label="Rehearsal phase">{steps.map((item, i) =>
        <button type="button" key={item.title} aria-pressed={step === i} onClick={() => setStep(i)}>{item.title}</button>)}</div>
      <div aria-live="polite"><h3>{steps[step].title}</h3><p>{steps[step].claim}</p></div>
      <a href="/guides#cli">Install the local CLI</a>
    </section>
  </>;
}

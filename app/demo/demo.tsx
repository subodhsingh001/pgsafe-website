'use client';

import { useState } from 'react';
import { npmPackages } from '../guides/content';

const dependencies = [
  { name: 'billing.accounts.id', kind: 'Column', relation: 'Target', description: 'The migration attempts to drop this column.' },
  { name: 'sales.orders_account_fk', kind: 'Foreign key', relation: 'Direct', description: 'The foreign key references the target column.' },
  { name: 'sales.open_accounts', kind: 'View', relation: 'Direct', description: 'The view reads the target column.' },
  { name: 'sales.accounts_cache', kind: 'Materialized view', relation: 'Transitive', description: 'The materialized view reads the dependent view.' }
];
const steps = [
  { title: 'Baseline', claim: 'Load a reviewed schema into disposable PostgreSQL and capture its dependency graph.', comparison: 'Before migration, sales.orders has no reference column.' },
  { title: 'Migration', claim: 'Apply an additive column change and compare the graph with the baseline.', comparison: 'After migration, sales.orders gains reference (text).' },
  { title: 'Rollback', claim: 'Apply the reviewed rollback SQL and compare nodes, edges and schema. Validate data restoration with explicit assertions.', comparison: 'After rollback, sales.orders.reference is absent again. The schema matches the reviewed baseline.' },
  { title: 'Cleanup', claim: 'Remove the disposable container and preserve the report for review.', comparison: 'Keep the JSON or HTML evidence for review.' }
];

export function Demo() {
  const [behavior, setBehavior] = useState<'CASCADE' | 'RESTRICT'>('RESTRICT');
  const [node, setNode] = useState(0);
  const [step, setStep] = useState(0);
  return <>
    <section className="feature">
      <h2>Dependency Explorer</h2>
      <p>Explore the reviewed billing and sales fixture for the published <a href={npmPackages.core}>v3.2.0-rc.1</a> CLI. These browser examples illustrate the local tools.</p>
      <p>A direct dependency references the target. A transitive dependency reaches it through another object. In this fixture, the materialized view depends on the view that reads the target column.</p>
      <div className="demo-controls" aria-label="Drop behavior">{(['RESTRICT', 'CASCADE'] as const).map(mode =>
        <button type="button" key={mode} aria-pressed={behavior === mode} onClick={() => setBehavior(mode)}>{mode}</button>)}</div>
      <pre>{'ALTER TABLE billing.accounts DROP COLUMN id ' + behavior + ';'}</pre>
      <p role="status">{behavior === 'RESTRICT'
        ? 'RESTRICT refused the drop because these dependencies exist.'
        : 'CASCADE removed dependent objects in the fixture rehearsal. The critical PG002 gate still blocked the result.'}</p>
      <figure>
        <figcaption>Fixture impact on dependent objects</figcaption>
        <p><code>billing.accounts.id</code> → <code>sales.open_accounts</code> → <code>sales.accounts_cache</code></p>
        <p><code>billing.accounts.id</code> → <code>sales.orders_account_fk</code></p>
        <ul>{dependencies.slice(1).map(item => <li key={item.name}><code>{item.name}</code> · {item.relation} · {behavior === 'CASCADE' ? 'removed' : 'retained'}</li>)}</ul>
      </figure>
      <div className="demo-grid"><div className="demo-controls" aria-label="Dependency objects">{dependencies.map((item, i) =>
        <button type="button" key={item.name} aria-pressed={node === i} onClick={() => setNode(i)}>{item.name} · {item.relation}</button>)}</div>
        <article aria-live="polite"><h3>{dependencies[node].name}</h3><p>{dependencies[node].kind} · {dependencies[node].relation}</p><p>{dependencies[node].description}</p></article></div>
    </section>
    <section className="feature">
      <h2>Migration Simulator</h2>
      <p>Walk through the steps of a local PostgreSQL rehearsal using the verified fixture. The demonstration runs entirely in your browser.</p>
      <div className="demo-controls" aria-label="Rehearsal phase">{steps.map((item, i) =>
        <button type="button" key={item.title} aria-pressed={step === i} onClick={() => setStep(i)}>{item.title}</button>)}</div>
      <div aria-live="polite"><h3>{steps[step].title}</h3><p>{steps[step].claim}</p><p>{steps[step].comparison}</p></div>
      <a href="/guides#cli">Install the local CLI</a>
    </section>
  </>;
}

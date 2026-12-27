'use client';

import { useState } from 'react';
import { Copy } from '../ui';
import { guides } from './content';

export function GuideSearch() {
  const [query, setQuery] = useState('');
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = guides.filter(guide => terms.every(term =>
    (guide.title + ' ' + guide.summary + ' ' + guide.body + ' ' + guide.command).toLowerCase().includes(term)));
  return <>
    <label htmlFor="guide-search">Search documentation</label>
    <input className="guide-search" id="guide-search" type="search" value={query}
      onChange={event => setQuery(event.target.value)} placeholder="Prisma, CI, installation" />
    <p role="status">{results.length} {results.length === 1 ? 'guide' : 'guides'}</p>
    <div className="guide-grid">{results.map(guide => <article className="feature guide-card" key={guide.id} id={guide.id}>
      <h2>{guide.title}</h2><p>{guide.summary}</p><p>{guide.body}</p>
      <Copy value={guide.command}/><a href={guide.link}>{guide.linkText}</a>
    </article>)}</div>
  </>;
}

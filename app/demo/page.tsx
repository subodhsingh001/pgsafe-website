import type { Metadata } from 'next';
import { Demo } from './demo';

export const metadata: Metadata = {
  title: 'Dependency Explorer and migration demos',
  description: 'Try the PGSAFE v3.2 RC dependency graph, compare CASCADE and RESTRICT impact, and review PostgreSQL schema rollback evidence.',
  alternates: { canonical: '/demo' }
};

export default function DemoPage() {
  return <div className="inner"><h1>Explore before you deploy</h1><Demo/></div>;
}

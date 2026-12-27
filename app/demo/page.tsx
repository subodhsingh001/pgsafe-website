import type { Metadata } from 'next';
import { Demo } from './demo';

export const metadata: Metadata = {
  title: 'Migration demos',
  description: 'Explore PostgreSQL dependency changes and a disposable rehearsal using reviewed fixture evidence.',
  alternates: { canonical: '/demo' }
};

export default function DemoPage() {
  return <div className="inner"><h1>Explore before you deploy</h1><Demo/></div>;
}

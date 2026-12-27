import type { Metadata } from 'next';
import { GuideSearch } from './search';

export const metadata: Metadata = {
  title: 'Migration guides', description: 'Install PGSAFE and review migrations with Prisma, Drizzle, Flyway, GitHub Actions and VS Code.',
  alternates: { canonical: '/guides' }
};

export default function Guides() {
  return <section className="inner">
    <h1>Migration guides</h1><p className="lead">Installation, migration review and CI examples.</p><GuideSearch/>
  </section>;
}

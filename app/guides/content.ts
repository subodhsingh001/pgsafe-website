export const releases = {
  stable: { version: '3.0.0', tag: 'latest' },
  candidate: { version: '3.1.0-rc.1', tag: 'next' },
  dependencyCandidate: { version: '3.2.0-rc.1', tag: 'next-v32' }
} as const;

export const npmPackages = {
  core: 'https://www.npmjs.com/package/pgsafe/v/3.2.0-rc.1',
  wrapper: 'https://www.npmjs.com/package/@subodh001/pg-safe-migrate/v/3.2.0-rc.1'
} as const;

export const guides = [
  {
    id: 'cli', title: 'Install the CLI', summary: 'Choose a stable or opt-in release and run your first check.',
    body: 'Pin an exact version in CI. The website playground uses stable 3.0.0. The rehearsal RC is on next and the Dependency Explorer RC is on next-v32.',
    command: 'npm install --save-dev pgsafe@3.0.0\nnpx --no-install pgsafe migrations --advisor',
    link: '/changelog', linkText: 'Published release history'
  },
  {
    id: 'dependency-explorer', title: 'Try the Dependency Explorer RC', summary: 'Install the published v3.2.0-rc.1 CLI from next-v32.',
    body: 'A direct dependency references the target object. A transitive dependency reaches it through another object. Export a graph and compare a migration against a reviewed baseline. RESTRICT refuses a drop when dependents remain; CASCADE may remove them and still trigger the static safety gate.',
    command: 'npm install --save-dev pgsafe@next-v32\nnpx --no-install pgsafe dependencies reviewed-baseline.sql --format svg --output dependencies.svg\nnpx --no-install pgsafe impact migration.sql --schema reviewed-baseline.sql --format html --output impact.html',
    link: '/demo', linkText: 'Explore the dependency and rollback fixtures'
  },
  {
    id: 'prisma', title: 'Prisma migrations', summary: 'Review generated migration.sql before deployment.',
    body: 'Generate a migration for review, lint the SQL directory, and keep expansion and contract work in separately reviewed releases.',
    command: 'npx prisma migrate dev --create-only --name expand_customer\nnpx --no-install pgsafe prisma/migrations --advisor',
    link: '/integrations', linkText: 'Integration overview'
  },
  {
    id: 'drizzle', title: 'Drizzle migrations', summary: 'Add PostgreSQL SQL review after generation.',
    body: 'Point PGSAFE at the configured output folder. Review the generated SQL and keep destructive cleanup behind a manual deployment decision.',
    command: 'npx drizzle-kit generate\nnpx --no-install pgsafe drizzle --advisor',
    link: '/integrations', linkText: 'Integration overview'
  },
  {
    id: 'flyway', title: 'Flyway migrations', summary: 'Review versioned PostgreSQL migrations and transaction compatibility.',
    body: 'Lint the actual directory Flyway scans. Review statements such as CREATE INDEX CONCURRENTLY separately because PostgreSQL requires them outside a transaction block.',
    command: 'npx --no-install pgsafe db/migration --advisor',
    link: '/integrations', linkText: 'Integration overview'
  },
  {
    id: 'github-actions', title: 'GitHub Actions', summary: 'Start in reporting mode, then require the static safety gate.',
    body: 'Use a locked dependency with a read-only GitHub token. Keep privileged workflows and secrets isolated from untrusted pull requests.',
    command: 'npm ci\nnpx --no-install pgsafe migrations --format markdown --fail-on error',
    link: 'https://github.com/subodhsingh001/pg-safe-migrate', linkText: 'PGSAFE workflow examples'
  },
  {
    id: 'vscode', title: 'Install the VS Code extension', summary: 'Use diagnostics and Migration Studio during review.',
    body: 'Open a trusted local workspace and a PostgreSQL migration file. The Marketplace link shows the currently published extension.',
    command: 'code --install-extension sukoaa.pg-safe-migrate-vscode',
    link: 'https://marketplace.visualstudio.com/items?itemName=sukoaa.pg-safe-migrate-vscode', linkText: 'Published Marketplace listing'
  },
  {
    id: 'before-after', title: 'Before and after a column removal', summary: 'Expand first, move application reads and writes, then contract.',
    body: 'Dropping email in the first deployment can break older applications and dependent views. Add the replacement field separately, review a bounded backfill, and validate compatibility before a later manual removal.',
    command: '-- Before\nALTER TABLE public.customers DROP COLUMN email;\n\n-- Expansion candidate\nALTER TABLE public.customers ADD COLUMN contact_email text;',
    link: '/playground', linkText: 'Try static analysis'
  }
] as const;

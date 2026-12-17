const repository = process.env.GITHUB_REPOSITORY;
if (repository && !/^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(repository)) throw Error('Invalid GitHub repository');
const [owner, name] = repository?.split('/') ?? [];
const domain = owner?.toLowerCase() + '.github.io';
export const site = owner ? 'https://' + domain : 'http://127.0.0.1:4321';
export const base = name && name.toLowerCase() !== domain ? '/' + name : '/';
export const root = site + (base === '/' ? '/' : base + '/');
if (process.env.GITHUB_ACTIONS && (!owner || process.env.GITHUB_REF !== 'refs/heads/main' ||
    process.env.PAGES_URL?.replace(/\/$/, '') !== root.slice(0,-1))) {
  throw Error('Pages URL or branch mismatch. Check Settings > Pages > GitHub Actions and main.');
}

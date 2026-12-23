import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(path, 'utf8');

describe('website downloads', () => {
  it('link to the files that the release workflow publishes', () => {
    const links = [
      ...read('apps/landing/src/components/Downloads.tsx').matchAll(
        /getDownloadLink\(`([^`]+)`\)/g
      ),
    ].map(([, name]) => name.replaceAll('${version}', '${VERSION}'));
    const workflow = read('.github/workflows/fluxby-release.yml');

    expect(links).toHaveLength(6);
    expect(links.filter((name) => !workflow.includes(`/${name})`))).toEqual([]);
  });

  it('keep offering the published release while a new one is built', () => {
    const downloads = read('apps/landing/src/components/Downloads.tsx');
    const deploy = read('.github/workflows/deploy-pages.yml');
    const release = read('.github/workflows/fluxby-release.yml');

    expect(downloads).toContain('const version = __DOWNLOAD_VERSION__;');
    expect(downloads).toContain('/releases/download/v${version}/${filename}');
    expect(deploy.indexOf('FLUXBY_DOWNLOAD_VERSION=')).toBeGreaterThan(-1);
    expect(deploy.indexOf('FLUXBY_DOWNLOAD_VERSION=')).toBeLessThan(
      deploy.indexOf('npm run build:pages')
    );
    expect(release).toMatch(
      /needs: publish-release\n[\s\S]*gh workflow run deploy-pages\.yml/
    );
  });
});

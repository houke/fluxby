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
});

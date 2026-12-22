import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  ciProblems,
  insertRelease,
  insertTranslations,
  nextVersion,
  notesTemplate,
  parseCommits,
  renderChangelog,
  REQUIRED_WORKFLOWS,
  validateNotes,
} from '../../scripts/lib/release.mjs';

const notes = {
  version: '9.9.0',
  summary: { nl: "Foto's en meer.", en: "It's better." },
  items: [
    {
      icon: 'Anchor',
      nl: { title: 'Nieuw', text: 'Nieuwe functie.' },
      en: { title: 'New', text: 'A new feature.' },
    },
  ],
};
const page = 'apps/landing/src/pages/legal/UpdatesContent.tsx';

describe('release version', () => {
  const version = (...subjects: string[]) =>
    nextVersion('1.15.2', parseCommits(subjects));

  it('follows the most important change', () => {
    expect(version('fix: a', 'docs: b')).toBe('1.15.3');
    expect(version('fix: a', 'feat(web): b')).toBe('1.16.0');
    expect(version('feat: a', 'fix(api)!: b')).toBe('2.0.0');
    expect(version('fix: stop breaking on empty files')).toBe('1.15.3');
  });

  it('ignores earlier release commits and their reverts', () => {
    expect(
      parseCommits([
        'chore(release): v1.16.0',
        'Revert "chore(release): v1.16.0"',
        'fix: a',
      ])
    ).toHaveLength(1);
  });
});

it('counts dependency updates instead of listing them', () => {
  const changelog = renderChangelog(
    '1.16.0',
    '2026-12-22',
    parseCommits([
      'chore(deps): bump a',
      'chore(deps): bump b',
      'fix(deps): resolve audit findings',
      'loads of improvements',
    ])
  );
  expect(changelog).toContain('- **deps:** 2 dependency updates\n');
  expect(changelog).not.toContain('bump a');
  expect(changelog).toContain('- **deps:** resolve audit findings\n');
  expect(changelog).toContain('### Other Changes\n\n- loads of improvements\n');
});

describe('release notes', () => {
  it('accepts complete notes and refuses the empty template', () => {
    expect(validateNotes(notes, '9.9.0')).toEqual([]);
    const problems = validateNotes(notesTemplate('9.9.0', []), '9.9.0');
    expect(problems).toContain('summary.nl is empty');
    expect(problems).toContain('item 1: en.text is empty');
  });

  it('refuses notes of another version and untranslated text', () => {
    const copied = {
      ...notes,
      items: [{ ...notes.items[0], en: notes.items[0].nl }],
    };
    expect(validateNotes(copied, '9.9.1')).toEqual([
      'the notes are for 9.9.0, but this release is 9.9.1',
      'item 1: Dutch and English are the same',
    ]);
  });

  it.each(['nl', 'en'] as const)(
    'fits the real %s translations',
    (language) => {
      const path = `apps/landing/src/lib/i18n/${language}.ts`;
      const source = readFileSync(path, 'utf8');
      const result = insertTranslations(source, notes, language, '1 mei 2027');
      expect(result.indexOf('v990Date:')).toBeLessThan(
        result.search(/v1\d+Date:/)
      );
      expect(result).toContain(
        language === 'nl' ? "'Foto\\'s en meer.'" : "'It\\'s better.'"
      );
      expect(() =>
        insertTranslations(result, notes, language, '1 mei 2027')
      ).toThrow('already has');
    }
  );

  it('fits the real updates page and adds a missing icon once', () => {
    const result = insertRelease(readFileSync(page, 'utf8'), notes);
    expect(result.match(/^ {2}Anchor,$/gm)).toHaveLength(1);
    expect(result.indexOf("version: '9.9.0'")).toBeLessThan(
      result.search(/version: '1\./)
    );
    expect(() => insertRelease(result, notes)).toThrow('already on');
  });
});

describe('publishing', () => {
  const green = REQUIRED_WORKFLOWS.map((workflowName) => ({
    workflowName,
    status: 'completed',
    conclusion: 'success',
  }));

  it('requires every workflow to have succeeded', () => {
    expect(ciProblems(green)).toEqual([]);
    expect(ciProblems([])).toHaveLength(REQUIRED_WORKFLOWS.length);
    expect(ciProblems(green.slice(1))).toEqual([
      `${REQUIRED_WORKFLOWS[0]} has not started`,
    ]);
    expect(
      ciProblems([
        { ...green[0], status: 'in_progress', conclusion: '' },
        { ...green[1], conclusion: 'cancelled' },
        ...green.slice(2),
      ])
    ).toEqual([
      `${REQUIRED_WORKFLOWS[0]} is still running`,
      `${REQUIRED_WORKFLOWS[1]}: cancelled`,
    ]);
  });

  it('only requires workflows that run on main', () => {
    const files = [
      'fluxby-pr-check',
      'e2e-tests',
      'deploy-pages',
      'codeql-analysis',
    ].map((name) => readFileSync(`.github/workflows/${name}.yml`, 'utf8'));
    for (const name of REQUIRED_WORKFLOWS) {
      const file = files.find((text) =>
        new RegExp(`^name: ['"]?${name}['"]?$`, 'm').test(text)
      );
      expect(file, name).toMatch(/\n {2}push:/);
    }
  });
});

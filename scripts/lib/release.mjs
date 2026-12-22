/**
 * Pure helpers for scripts/release.mjs: they read and return text, and never
 * touch files, git or the network. Tested in tests/shared/release.test.ts.
 */

const SECTIONS = [
  ['feat', 'Features'],
  ['fix', 'Bug Fixes'],
  ['perf', 'Performance Improvements'],
  ['docs', 'Documentation'],
  ['refactor', 'Code Refactoring'],
  ['test', 'Tests'],
  ['build', 'Build System'],
  ['ci', 'CI/CD'],
  ['style', 'Styles'],
  ['chore', 'Chores'],
  ['other', 'Other Changes'],
];

/** Workflows that must be green on the commit that gets released. */
export const REQUIRED_WORKFLOWS = [
  'Fluxby PR Check',
  'E2E Tests',
  'Deploy to GitHub Pages',
  'CodeQL Security Analysis',
];

/** Parse "type(scope)!: description"; other subjects become type "other". */
export function parseCommit(subject) {
  const match = subject.match(/^(\w+)(?:\(([^)]+)\))?(!)?:\s*(.+)$/);
  const type = match?.[1].toLowerCase();
  if (!match || !SECTIONS.some(([known]) => known === type)) {
    return { type: 'other', scope: null, breaking: false, text: subject };
  }
  return {
    type,
    scope: match[2] ?? null,
    breaking: match[3] === '!',
    text: match[4],
  };
}

/** Parse commit subjects, leaving out earlier release commits and reverts. */
export function parseCommits(subjects) {
  return subjects
    .filter((subject) => !/^(Revert ")?chore\(release\)/.test(subject))
    .map(parseCommit);
}

/** Major for breaking changes, minor for features, otherwise patch. */
export function nextVersion(current, commits) {
  const [major, minor, patch] = current.split('.').map(Number);
  if (commits.some((commit) => commit.breaking)) return `${major + 1}.0.0`;
  if (commits.some((commit) => commit.type === 'feat'))
    return `${major}.${minor + 1}.0`;
  return `${major}.${minor}.${patch + 1}`;
}

/** Changelog section. Dependency bumps are counted instead of listed. */
export function renderChangelog(version, isoDate, commits) {
  const isBump = (commit) => commit.scope === 'deps' && commit.type === 'chore';
  const line = ({ scope, text }) =>
    `- ${scope ? `**${scope}:** ` : ''}${text}\n`;
  let result = `## v${version}\n\n**Release Date:** ${isoDate}\n\n`;

  const breaking = commits.filter((commit) => commit.breaking);
  if (breaking.length)
    result += `### ⚠️ Breaking Changes\n\n${breaking.map(line).join('')}\n`;

  for (const [type, title] of SECTIONS) {
    const own = commits.filter((commit) => commit.type === type);
    if (!own.length) continue;
    const bumps = own.filter(isBump).length;
    result += `### ${title}\n\n${own
      .filter((commit) => !isBump(commit))
      .map(line)
      .join('')}`;
    if (bumps)
      result += `- **deps:** ${bumps} dependency ${bumps === 1 ? 'update' : 'updates'}\n`;
    result += '\n';
  }
  return result;
}

/** Starting point for the notes: one item per feature, plus the fixes. */
export function notesTemplate(version, commits) {
  const pick = (type) =>
    commits
      .filter((commit) => commit.type === type)
      .map(({ scope, text }) => (scope ? `${scope}: ${text}` : text));
  const empty = () => ({ title: '', text: '' });
  return {
    version,
    help: 'Write for users, not developers. Fill in every field in Dutch and English. Icons are lucide-react names. "changes" is only a reminder and is not published.',
    changes: { features: pick('feat'), fixes: pick('fix'), perf: pick('perf') },
    summary: { nl: '', en: '' },
    items: [{ icon: 'Sparkles', nl: empty(), en: empty() }],
  };
}

/** Problems that make release notes unfit to publish; empty when they are fine. */
export function validateNotes(notes, version) {
  const problems = [];
  const filled = (value) => typeof value === 'string' && value.trim() !== '';
  if (notes.version !== version)
    problems.push(
      `the notes are for ${notes.version}, but this release is ${version}`
    );
  for (const language of ['nl', 'en']) {
    if (!filled(notes.summary?.[language]))
      problems.push(`summary.${language} is empty`);
  }
  if (!Array.isArray(notes.items) || !notes.items.length)
    problems.push('there are no items');
  for (const [index, item] of (notes.items ?? []).entries()) {
    if (!/^[A-Z][A-Za-z0-9]*$/.test(item.icon ?? ''))
      problems.push(`item ${index + 1}: icon is not a lucide-react name`);
    for (const language of ['nl', 'en'])
      for (const field of ['title', 'text'])
        if (!filled(item[language]?.[field]))
          problems.push(`item ${index + 1}: ${language}.${field} is empty`);
    if (filled(item.nl?.text) && item.nl.text === item.en?.text)
      problems.push(`item ${index + 1}: Dutch and English are the same`);
  }
  return problems;
}

const quote = (text) =>
  `'${text
    .trim()
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\s*\n\s*/g, ' ')}'`;
const keyOf = (version) => `v${version.replace(/\./g, '')}`;

/** Put the notes of one language above those of the previous release. */
export function insertTranslations(source, notes, language, date) {
  const key = keyOf(notes.version);
  if (source.includes(`${key}Date:`))
    throw new Error(`${notes.version} already has ${language} release notes`);
  const lines = [
    `${key}Date: ${quote(date)},`,
    `${key}Title: 'Release ${notes.version}',`,
    `${key}Description: ${quote(notes.summary[language])},`,
    ...notes.items.flatMap((item, index) => [
      `${key}F${index + 1}Title: ${quote(item[language].title)},`,
      `${key}F${index + 1}Desc: ${quote(item[language].text)},`,
    ]),
  ];
  const previous = source.match(/^( *)v\d+Date:/m);
  if (!previous) throw new Error(`No earlier ${language} release notes found`);
  const text = lines.map((line) => `${previous[1]}${line}\n`).join('');
  return source.slice(0, previous.index) + text + source.slice(previous.index);
}

/** Add the release and its icons to UpdatesContent.tsx. */
export function insertRelease(source, notes) {
  const start = 'const releases = [\n';
  const icons = source.match(/import \{([^}]+)\} from 'lucide-react';/);
  if (!source.includes(start) || !icons)
    throw new Error('UpdatesContent.tsx has an unexpected format');
  if (source.includes(`version: '${notes.version}'`))
    throw new Error(`${notes.version} is already on the updates page`);
  const key = keyOf(notes.version);
  const names = new Set([
    ...icons[1].split(',').map((name) => name.trim()),
    ...notes.items.map((item) => item.icon),
  ]);
  names.delete('');
  const features = notes.items
    .map(
      (item, index) => `        {
          icon: ${item.icon},
          title: updatesPage?.${key}F${index + 1}Title,
          description: updatesPage?.${key}F${index + 1}Desc,
        },
`
    )
    .join('');
  return source
    .replace(
      icons[0],
      `import {\n${[...names]
        .sort()
        .map((name) => `  ${name},\n`)
        .join('')}} from 'lucide-react';`
    )
    .replace(
      start,
      `${start}    {
      version: '${notes.version}',
      date: updatesPage?.${key}Date,
      title: updatesPage?.${key}Title,
      description: updatesPage?.${key}Description,
      features: [
${features}      ],
    },
`
    );
}

/** Reasons not to publish, judged by the workflow runs of the exact commit. */
export function ciProblems(runs) {
  return REQUIRED_WORKFLOWS.flatMap((name) => {
    // gh lists the newest run first, so a successful rerun counts.
    const run = runs.find((candidate) => candidate.workflowName === name);
    if (!run) return [`${name} has not started`];
    if (run.status !== 'completed') return [`${name} is still running`];
    return run.conclusion === 'success' ? [] : [`${name}: ${run.conclusion}`];
  });
}

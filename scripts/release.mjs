#!/usr/bin/env node
/**
 * Release script for Fluxby. One command, two steps, no questions asked:
 *
 *   npm run release       On a branch: prepare the version.
 *                         On main: publish the prepared version.
 *   npm run release:dry   Show what the step would do, without changing anything.
 *   npm run release -- 2.0.0   Prepare this version instead of the calculated one.
 *
 * Prepare
 *   1. Calculates the version from the commits since the last release.
 *   2. Reads release-notes.json. If it does not exist, creates one to fill in.
 *   3. Updates all version numbers, the changelog, the updates page and its
 *      Dutch and English texts, and the generated API files.
 *   4. Runs lint, type check and tests, then commits. A failure restores all files.
 *   Push the branch and merge its pull request afterwards.
 *
 * Publish
 *   Tags the commit on main, but only when it is in sync with GitHub and every
 *   required workflow succeeded on it. The tag starts the release workflow,
 *   which builds the desktop apps and publishes the release.
 */
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ciProblems,
  insertRelease,
  insertTranslations,
  nextVersion,
  notesTemplate,
  parseCommits,
  renderChangelog,
  validateNotes,
} from './lib/release.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const NOTES = 'release-notes.json';
const I18N = 'apps/landing/src/lib/i18n';
const UPDATES_PAGE = 'apps/landing/src/pages/legal/UpdatesContent.tsx';
const WORKSPACES = [
  'apps/api',
  'apps/landing',
  'apps/tauri',
  'apps/web',
  'packages/core',
  'packages/database',
  'packages/shared',
];

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const requested = args.find((arg) => !arg.startsWith('-'));

class ReleaseError extends Error {}
const stop = (message) => {
  throw new ReleaseError(message);
};
const read = (path) => readFileSync(join(ROOT, path), 'utf8');
const write = (path, text) => writeFileSync(join(ROOT, path), text);
const run = (command, ...parameters) =>
  execFileSync(command, parameters, { cwd: ROOT, encoding: 'utf8' }).trim();
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';

function updateJson(path, change) {
  const data = JSON.parse(read(path));
  change(data);
  write(path, JSON.stringify(data, null, 2) + '\n');
}

function replaceVersion(path, pattern, version) {
  const text = read(path);
  if (!pattern.test(text)) stop(`No version found in ${path}`);
  write(path, text.replace(pattern, `$1${version}$2`));
}

function updateVersions(version) {
  const set = (data) => {
    data.version = version;
  };
  updateJson('package.json', set);
  updateJson('apps/tauri/tauri.conf.json', set);
  for (const workspace of WORKSPACES)
    updateJson(`${workspace}/package.json`, set);
  updateJson('package-lock.json', (lock) => {
    lock.version = version;
    for (const path of ['', ...WORKSPACES])
      lock.packages[path].version = version;
  });
  replaceVersion('apps/tauri/Cargo.toml', /^(version = ")[^"]*(")$/m, version);
  replaceVersion(
    'apps/tauri/Cargo.lock',
    /^(name = "fluxby"\nversion = ")[^"]*(")$/m,
    version
  );
}

/** Run an npm script and keep its output for when it fails. */
function check(script) {
  return new Promise((resolve) => {
    const child = spawn(npm, ['run', script], {
      cwd: ROOT,
      shell: process.platform === 'win32',
    });
    let output = '';
    child.stdout.on('data', (data) => (output += data));
    child.stderr.on('data', (data) => (output += data));
    child.on('close', (code) => {
      console.log(`${code === 0 ? '✓' : '✗'} ${script}`);
      resolve({ script, code, output });
    });
  });
}

async function prepare() {
  if (!dryRun) {
    const dirty = run('git', 'status', '--porcelain')
      .split('\n')
      .filter((line) => line && !line.endsWith(` ${NOTES}`));
    if (dirty.length) stop('Commit or stash your changes first.');
  }

  const current = JSON.parse(read('package.json')).version;
  const lastTag = run('git', 'describe', '--tags', '--abbrev=0');
  if (lastTag !== `v${current}`)
    stop(
      `package.json says ${current}, but the last release is ${lastTag}. ` +
        'This version is already prepared: merge it, then run this on main.'
    );
  const commits = parseCommits(
    run('git', 'log', `${lastTag}..HEAD`, '--no-merges', '--format=%s')
      .split('\n')
      .filter(Boolean)
  );
  if (!commits.length) stop(`Nothing changed since ${lastTag}.`);

  const version = requested ?? nextVersion(current, commits);
  if (!/^\d+\.\d+\.\d+$/.test(version)) stop(`Invalid version: ${version}`);
  console.log(`${commits.length} commits since ${lastTag} → ${version}`);

  const today = new Date();
  const isoDate = today.toLocaleDateString('sv-SE');
  const changelog = renderChangelog(version, isoDate, commits);
  if (dryRun) console.log(`\n${changelog}`);

  if (!existsSync(join(ROOT, NOTES))) {
    if (dryRun) return console.log(`${NOTES} would be created to fill in.`);
    write(
      NOTES,
      JSON.stringify(notesTemplate(version, commits), null, 2) + '\n'
    );
    stop(`Created ${NOTES}. Fill it in, then run this again.`);
  }
  const notes = JSON.parse(read(NOTES));
  const problems = validateNotes(notes, version);
  if (problems.length)
    stop(`${NOTES} is not ready:\n- ${problems.join('\n- ')}`);
  if (dryRun) return console.log(`✓ ${NOTES} is ready.`);

  const date = (locale) =>
    today.toLocaleDateString(locale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  try {
    updateVersions(version);
    for (const [language, locale] of [
      ['nl', 'nl-NL'],
      ['en', 'en-US'],
    ]) {
      const path = `${I18N}/${language}.ts`;
      write(
        path,
        insertTranslations(read(path), notes, language, date(locale))
      );
    }
    write(UPDATES_PAGE, insertRelease(read(UPDATES_PAGE), notes));
    write(
      'CHANGELOG.md',
      read('CHANGELOG.md').replace(
        /^# Changelog\n+/,
        `# Changelog\n\n${changelog}`
      )
    );
    run(npm, 'run', 'generate:api');
    run(
      npm,
      'exec',
      '--',
      'prettier',
      '--write',
      'CHANGELOG.md',
      UPDATES_PAGE,
      `${I18N}/nl.ts`,
      `${I18N}/en.ts`
    );
    console.log('✓ files updated');

    // The type check rebuilds the packages, which lint and tests do not need.
    const failed = (
      await Promise.all(['lint', 'typecheck', 'test:run'].map(check))
    ).filter(({ code }) => code !== 0);
    if (failed.length)
      stop(
        failed
          .map(
            ({ script, output }) => `${script} failed:\n${output.slice(-3000)}`
          )
          .join('\n\n')
      );

    rmSync(join(ROOT, NOTES));
    run('git', 'add', '--all');
    run(
      'git',
      'commit',
      '-m',
      `chore(release): v${version}`,
      '-m',
      notes.summary.en
    );
  } catch (error) {
    // Everything was committed before this started, except the notes.
    run('git', 'reset', '--quiet');
    run('git', 'checkout', '--quiet', '--', '.');
    write(NOTES, JSON.stringify(notes, null, 2) + '\n');
    console.error('Restored all files; your release notes are kept.');
    throw error;
  }
  console.log(
    `\n✓ ${version} is prepared. Push this branch, merge its pull request, ` +
      'then run `npm run release` on main.'
  );
}

function publish() {
  if (run('git', 'status', '--porcelain'))
    stop('The working folder is not clean.');
  run('git', 'fetch', '--quiet', '--tags', 'origin', 'main');
  const commit = run('git', 'rev-parse', 'HEAD');
  if (commit !== run('git', 'rev-parse', 'origin/main'))
    stop('main is not the same as on GitHub. Run `git pull` first.');

  const { version } = JSON.parse(read('package.json'));
  const tag = `v${version}`;
  if (run('git', 'tag', '--list', tag))
    stop(`${tag} is already released. Prepare a new version on a branch.`);
  if (!read('CHANGELOG.md').includes(`## ${tag}\n`))
    stop(`${tag} is not in the changelog. Prepare it on a branch first.`);

  const problems = ciProblems(
    JSON.parse(
      run(
        'gh',
        'run',
        'list',
        '--commit',
        commit,
        '--branch',
        'main',
        '--json',
        'workflowName,status,conclusion'
      )
    )
  );
  if (problems.length)
    stop(`CI is not green on this commit:\n- ${problems.join('\n- ')}`);
  console.log(`✓ every required workflow passed on ${commit.slice(0, 7)}`);
  if (dryRun) return console.log(`${tag} would be tagged and published.`);

  run('git', 'tag', '--annotate', tag, '--message', `Release ${tag}`);
  try {
    run('git', 'push', '--quiet', 'origin', `refs/tags/${tag}`);
  } catch (error) {
    run('git', 'tag', '--delete', tag);
    throw error;
  }
  console.log(
    `✓ ${tag} is tagged; GitHub now builds and publishes the release.`
  );
}

try {
  const branch = run('git', 'branch', '--show-current');
  if (branch === 'main') publish();
  else await prepare();
} catch (error) {
  console.error(
    `\n${error instanceof ReleaseError ? error.message : error.stack}`
  );
  process.exitCode = 1;
}

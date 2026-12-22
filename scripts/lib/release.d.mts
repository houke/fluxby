export interface ReleaseCommit {
  type: string;
  scope: string | null;
  breaking: boolean;
  text: string;
}
interface NoteText {
  title: string;
  text: string;
}
export interface ReleaseNotes {
  version: string;
  summary: { nl: string; en: string };
  items: { icon: string; nl: NoteText; en: NoteText }[];
}
export interface WorkflowRun {
  workflowName: string;
  status: string;
  conclusion: string;
}
export const REQUIRED_WORKFLOWS: string[];
export function parseCommit(subject: string): ReleaseCommit;
export function parseCommits(subjects: string[]): ReleaseCommit[];
export function nextVersion(current: string, commits: ReleaseCommit[]): string;
export function renderChangelog(
  version: string,
  isoDate: string,
  commits: ReleaseCommit[]
): string;
export function notesTemplate(
  version: string,
  commits: ReleaseCommit[]
): ReleaseNotes & { changes: Record<string, string[]> };
export function validateNotes(notes: ReleaseNotes, version: string): string[];
export function insertTranslations(
  source: string,
  notes: ReleaseNotes,
  language: 'nl' | 'en',
  date: string
): string;
export function insertRelease(source: string, notes: ReleaseNotes): string;
export function ciProblems(runs: WorkflowRun[]): string[];

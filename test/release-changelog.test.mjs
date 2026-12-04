import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('the current package version has release notes', () => {
  const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const changelog = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8');
  const sections = changelog.split(/^## /m).slice(1);
  const section = sections.find(entry => entry.split('\n', 1)[0].trim().split(/\s+/)[0] === `[${version}]`);
  assert.ok(section?.split('\n').slice(1).join('\n').trim(), `CHANGELOG.md needs release notes for ${version}`);
});

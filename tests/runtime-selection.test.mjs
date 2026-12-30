import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, cpSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

const skill = path.resolve('skills/igapyon-miku-jtd2md');
const launcher = path.join(skill, 'lib/run-miku-jtd2md.mjs');
test('both selected CLIs execute and Java integrity is checked', (t) => {
  for (const runtime of ['node', 'java']) {
    assert.match(execFileSync(process.execPath, [launcher, '--runtime', runtime, '--version'], {encoding:'utf8'}), /0\.7\.1/);
  }
  const temp = mkdtempSync(path.join(os.tmpdir(), 'jtd-runtime-'));
  t.after(() => rmSync(temp, {recursive:true, force:true}));
  cpSync(skill, temp, {recursive:true});
  const manifestPath = path.join(temp, 'runtime/runtime-manifest.json');
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  manifest.java.sha256 = '0'.repeat(64);
  writeFileSync(manifestPath, JSON.stringify(manifest));
  const result = spawnSync(process.execPath, [path.join(temp, 'lib/run-miku-jtd2md.mjs'), '--runtime', 'java', '--version'], {encoding:'utf8'});
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /SHA-256 mismatch/);
});

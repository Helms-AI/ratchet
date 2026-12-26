import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import test from 'node:test';

test('plugin manifests keep matching semver versions', () => {
  const files = [
    '.claude-plugin/plugin.json',
    '.codex-plugin/plugin.json',
    '.antigravity-plugin/plugin.json',
    'package.json',
  ];
  const versions = files.map((f) => JSON.parse(fs.readFileSync(f, 'utf8')).version);
  assert.equal(new Set(versions).size, 1);
});

test('universal MCP launcher exposes all 8 Ratchet tools via Go binary', () => {
  const input = [
    JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }),
    JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }),
  ].join('\n') + '\n';

  const output = execFileSync(process.execPath, ['scripts/mcp-launch.mjs'], {
    input,
    encoding: 'utf8',
  });
  const lines = output.trim().split('\n').map((l) => JSON.parse(l));
  assert.equal(lines.length, 2);
  assert.equal(lines[0].result.serverInfo.name, 'ratchet');
  assert.equal(lines[1].result.tools.length, 8);
});

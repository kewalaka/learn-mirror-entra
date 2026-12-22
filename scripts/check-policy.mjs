import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync, readdirSync} from 'node:fs';

// Run from this checkout. No dependency installation before validation.
const hub = new URL('../', import.meta.url);
const version = readFileSync(new URL('.node-version', hub), 'utf8').trim();
assert.match(version, /^\d+\.\d+\.\d+$/, 'Expected exact Node version');
const [major, minor, patch] = version.split('.').map(Number);
assert(major > 26 || (major === 26 && (minor > 15 || (minor === 15 && patch >= 1))),
  'Node 26.15.1 or newer required (critical JSON.parse fix)');
if (process.argv[2]) process.chdir(process.argv[2]);
function json(command, ...args) {
  return JSON.parse(execFileSync(command, args, {encoding: 'utf8', maxBuffer: 8_000_000, timeout: 30000}));
}
function checkAge(name, timestamp, days) {
  assert(Number.isFinite(Date.parse(timestamp)), `${name}: missing release timestamp`);
  assert(Date.now() - Date.parse(timestamp) >= days * 86400000,
    `${name}: released ${timestamp}, requires ${days} days`);
  console.log(`${name}: released ${timestamp}, passed ${days}-day minimum`);
}

// Psych preserves source locations for the version comments. Reject aliases
// rather than silently missing a step in a merged mapping.
const parse = `
require 'yaml'
require 'json'
entries = []
Psych.parse_file(ARGV.first).each do |node|
  abort 'YAML aliases unsupported' if node.alias?
  next unless node.mapping?
  pairs = node.children.each_slice(2).to_a
  if pairs.any? { |k,v| k.value == 'uses' && v.scalar? && v.value.start_with?('actions/setup-node@') }
    inputs = pairs.find { |k,v| k.value == 'with' }&.last
    abort 'setup-node requires node-version-file' unless inputs&.mapping? &&
      inputs.children.each_slice(2).any? { |k,v| k.value == 'node-version-file' }
  end
  pairs.each do |key, value|
    next unless %w[uses runs-on node-version node-version-file].include?(key.value)
    abort 'Expected a single-line scalar' unless value.scalar? && value.start_line == value.end_line
    entries << [key.value, value.value, value.start_line, value.end_column]
  end
end
puts JSON.generate(entries)`;

const actions = new Map();
const workflows = '.github/workflows';
const files = readdirSync(workflows).filter(f => /\.ya?ml$/.test(f)).map(f => `${workflows}/${f}`);
files.push(...['action.yml', 'action.yaml'].filter(existsSync));
for (const file of files) {
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  const entries = json('ruby', '-e', parse, file);
  const nodeFile = file.startsWith('action.') ? '${{ github.action_path }}/.node-version' : '.node-version';
  for (const [key, value, line, end] of entries) {
    const where = `${file}:${line + 1}`;
    if (key === 'runs-on') assert.equal(value, 'ubuntu-24.04', where);
    if (key === 'node-version') assert.fail(`${where}: use node-version-file`);
    if (key === 'node-version-file') assert.equal(value, nodeFile, where);
    if (key !== 'uses' || value.startsWith('./')) continue;
    const pin = /^([\w.-]+\/[\w.-]+)(?:\/[\w./-]+)?@([a-f0-9]{40})$/.exec(value);
    assert(pin, `${where}: expected full commit SHA for ${value}`);
    const [, repo, sha] = pin;
    const comment = /^\s+#\s*(v?\d+\.\d+\.\d+)\s*$/.exec(lines[line].slice(end));
    assert(comment, `${where}: expected exact version comment, e.g. # v1.2.3`);
    const id = `${repo}@${comment[1]}`;
    if (actions.has(id)) assert.equal(actions.get(id), sha, `${where}: conflicting pins for ${id}`);
    actions.set(id, sha);
  }
}

for (const [id, sha] of actions) {
  const [repo, tag] = id.split('@');
  const api = path => json('gh', 'api', '--hostname', 'github.com', `repos/${repo}/${path}`);
  const release = api(`releases/tags/${tag}`);
  assert(!release.draft && !release.prerelease && release.tag_name === tag, `${id}: expected stable release`);
  const commit = api(`commits/tags/${tag}`);
  assert.equal(commit.sha, sha, `${id}: pin differs from upstream tag`);
  checkAge(id, release.published_at, repo.startsWith('actions/') ? 7 : 14);
}

const releases = json('curl', '-fsS', 'https://nodejs.org/dist/index.json');
const node = releases.find(r => r.version === `v${version}`);
assert(node, `Unknown Node release ${version}`);
const schedule = json('curl', '-fsS', 'https://raw.githubusercontent.com/nodejs/Release/main/schedule.json');
const line = schedule[`v${major}`];
assert(node.lts && line?.lts, `Node ${version} is not LTS`);
checkAge(`Node ${major} major`, `${line.start}T23:59:59.999Z`, 30);
assert(Date.now() >= Date.parse(line.lts) && Date.now() < Date.parse(line.maintenance),
  `Node ${major} must be in Active LTS`);
// The distribution index only gives a UTC date. Count from the end of that day.
if (version === '26.15.1') {
  console.log('Node 26.15.1: approved critical JSON.parse fix (age exception only)');
} else {
  checkAge(`Node ${version}`, `${node.date}T23:59:59.999Z`, 7);
}

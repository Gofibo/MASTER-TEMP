// Package the official GitHub CLI so first-time users do not need Terminal/Homebrew/Winget.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const version = '2.108.0';
const destination = path.resolve(import.meta.dirname, '../desktop-app/vendor/github-cli');
const base = `https://github.com/cli/cli/releases/download/v${version}/`;

const platformArgIndex = process.argv.indexOf('--platform');
const requested = platformArgIndex >= 0 ? String(process.argv[platformArgIndex + 1] || 'all').toLowerCase() : 'all';

const ALL_TARGETS = [
  { group: 'mac', dir: 'darwin-arm64', archive: `gh_${version}_macOS_arm64.zip`, exePattern: /(^|\/)bin\/gh$/, binName: 'gh', mode: 0o755 },
  { group: 'mac', dir: 'darwin-x64', archive: `gh_${version}_macOS_amd64.zip`, exePattern: /(^|\/)bin\/gh$/, binName: 'gh', mode: 0o755 },
  { group: 'win', dir: 'win32-x64', archive: `gh_${version}_windows_amd64.zip`, exePattern: /(^|\/)bin\/gh\.exe$/i, binName: 'gh.exe', mode: 0o755 },
];

const targets = requested === 'all'
  ? ALL_TARGETS
  : ALL_TARGETS.filter((t) => t.group === requested);

if (!targets.length) {
  throw new Error(`Unsupported --platform value "${requested}". Use mac, win, or all.`);
}

async function download(name) {
  const r = await fetch(base + name, { signal: AbortSignal.timeout(120000) });
  if (!r.ok) throw Error(`Cannot download official GitHub CLI (${name}): ${r.status}`);
  return Buffer.from(await r.arrayBuffer());
}

const pending = targets.filter((t) => {
  const folder = path.join(destination, t.dir);
  const binary = path.join(folder, t.binName);
  const ready = fs.existsSync(binary) && fs.existsSync(path.join(folder, 'version')) && fs.readFileSync(path.join(folder, 'version'), 'utf8') === version;
  if (ready) console.log(`GitHub CLI ${version} ${t.dir}: ready`);
  return !ready;
});

if (pending.length) {
  const checks = (await download(`gh_${version}_checksums.txt`)).toString();
  for (const target of pending) {
    const folder = path.join(destination, target.dir);
    const binary = path.join(folder, target.binName);
    const zip = await download(target.archive);
    const expected = checks.split('\n').find((line) => line.trim().endsWith(target.archive))?.split(/\s+/)[0];
    if (!expected || crypto.createHash('sha256').update(zip).digest('hex') !== expected) {
      throw Error(`GitHub CLI checksum mismatch for ${target.archive}`);
    }
    const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'proposal-gh-'));
    const archivePath = path.join(temp, target.archive);
    fs.writeFileSync(archivePath, zip);
    try {
      const files = execFileSync('/usr/bin/unzip', ['-Z1', archivePath], { encoding: 'utf8' }).split('\n');
      const exe = files.find((x) => target.exePattern.test(x));
      const license = files.find((x) => /(^|\/)LICENSE$/i.test(x));
      if (!exe || !license) throw Error(`Official GitHub CLI archive is incomplete (${target.archive})`);
      fs.mkdirSync(folder, { recursive: true });
      fs.writeFileSync(binary, execFileSync('/usr/bin/unzip', ['-p', archivePath, exe], { maxBuffer: 100 * 1024 * 1024 }), { mode: target.mode });
      fs.writeFileSync(path.join(folder, 'LICENSE'), execFileSync('/usr/bin/unzip', ['-p', archivePath, license]));
      fs.writeFileSync(path.join(folder, 'version'), version);
      console.log(`Packaged official GitHub CLI ${version} ${target.dir}`);
    } finally {
      fs.rmSync(temp, { recursive: true, force: true });
    }
  }
}

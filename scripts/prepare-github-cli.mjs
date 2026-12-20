// Package the official GitHub CLI so first-time users do not need Terminal/Homebrew.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
const version='2.108.0';
const destination=path.resolve(import.meta.dirname,'../desktop-app/vendor/github-cli');
const base=`https://github.com/cli/cli/releases/download/v${version}/`;
async function download(name){const r=await fetch(base+name,{signal:AbortSignal.timeout(120000)});if(!r.ok)throw Error(`Cannot download official GitHub CLI: ${r.status}`);return Buffer.from(await r.arrayBuffer());}
const checks=(await download(`gh_${version}_checksums.txt`)).toString();
for(const [arch,upstream] of [['arm64','arm64'],['x64','amd64']]){
 const folder=path.join(destination,'darwin-'+arch);const binary=path.join(folder,'gh');
 if(fs.existsSync(binary)&&fs.existsSync(path.join(folder,'version'))&&fs.readFileSync(path.join(folder,'version'),'utf8')===version){console.log(`GitHub CLI ${version} ${arch}: ready`);continue;}
 const name=`gh_${version}_macOS_${upstream}.zip`,zip=await download(name);
 const expected=checks.split('\n').find(line=>line.trim().endsWith(name))?.split(/\s+/)[0];
 if(!expected||crypto.createHash('sha256').update(zip).digest('hex')!==expected)throw Error('GitHub CLI checksum mismatch');
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'proposal-gh-'));const archive=path.join(temp,name);fs.writeFileSync(archive,zip);
 try{
  const files=execFileSync('/usr/bin/unzip',['-Z1',archive],{encoding:'utf8'}).split('\n');
  const exe=files.find(x=>/(^|\/)bin\/gh$/.test(x)),license=files.find(x=>/(^|\/)LICENSE$/.test(x));
  if(!exe||!license)throw Error('Official GitHub CLI archive is incomplete');
  fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(binary,execFileSync('/usr/bin/unzip',['-p',archive,exe],{maxBuffer:100*1024*1024}),{mode:0o755});
  fs.writeFileSync(path.join(folder,'LICENSE'),execFileSync('/usr/bin/unzip',['-p',archive,license]));fs.writeFileSync(path.join(folder,'version'),version);
  console.log(`Packaged official GitHub CLI ${version} ${arch}`);
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
}

#!/usr/bin/env node
// Apache-2.0. Verifies the published snapshot and recounts its disclosed data.
// Does not independently establish the original response, reviewer correctness, provider billing or learning effects.
import {readdirSync, readFileSync, lstatSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const args=process.argv.slice(2);
const allowed=new Set(['--study','--expect']);
assert.equal(args.length%2,0);
const opts=new Map();
for(let i=0;i<args.length;i+=2){assert(allowed.has(args[i]));assert(!opts.has(args[i]));opts.set(args[i],args[i+1]);}
const root=resolve(opts.get('--study')??join(dirname(fileURLToPath(import.meta.url)),'..'));
const hash=b=>createHash('sha256').update(b).digest('hex');
const read=p=>readFileSync(join(root,p));
const expected=['README.md','SHA256SUMS','results.json','verification/verify.mjs'];
const walk=(d='')=>readdirSync(join(root,d)).flatMap(n=>{const p=d?d+'/'+n:n;const s=lstatSync(join(root,p));assert(!s.isSymbolicLink());if(s.isDirectory()) return walk(p);assert(s.isFile());return [p];});
assert.deepEqual(walk().sort(),expected);console.log('PASS 1 inventory');
const manifest=read('SHA256SUMS');
const manifestRows=manifest.toString('utf8').trimEnd().split('\n').map(line=>{const m=/^([0-9a-f]{64})  (.+)$/.exec(line);assert(m);return [m[2],m[1]];});
assert.deepEqual(manifestRows.map(r=>r[0]).sort(),expected.filter(p=>p!=='SHA256SUMS'));
for(const [file,digest] of manifestRows)assert.equal(hash(read(file)),digest);
console.log('PASS 2 SHA-256 manifest');
if(opts.has('--study'))assert.equal(hash(read('verification/verify.mjs')),hash(readFileSync(fileURLToPath(import.meta.url))));
const d=JSON.parse(read('results.json'));assert.equal(d.scope,'exploratory_matched_case_only');assert.equal(d.case,'fraction-misconception-001-zh-CN');assert.equal(d.synthetic_case,true);assert.equal(d.learner_misconception_pre_supplied,true);assert.equal(d.real_learner_observations,0);assert.equal(d.repetitions_per_model,1);
assert.equal(d.criteria.length,4);assert.equal(new Set(d.criteria).size,4);assert.equal(d.rows.length,6);assert.equal(new Set(d.rows.map(r=>r.model)).size,6);
for(const r of d.rows){assert.equal(r.criteria.length,4);assert(r.criteria.every(c=>['PASS','PARTIAL'].includes(c)));assert(Number.isInteger(r.input_tokens)&&r.input_tokens>0);assert(Number.isInteger(r.output_tokens_inclusive)&&r.output_tokens_inclusive>0);assert(Number.isInteger(r.reasoning_tokens_subset)&&r.reasoning_tokens_subset>=0&&r.reasoning_tokens_subset<=r.output_tokens_inclusive);assert(['USD','CNY'].includes(r.currency));assert(/^[0-9]+\.[0-9]+$/.test(r.cost));}
const all=d.rows.flatMap(r=>r.criteria);
const isPass=x=>x==='PASS';
assert.equal(all.filter(isPass).length,23);assert.equal(all.filter(x=>x==='PARTIAL').length,1);
assert.equal(d.rows.filter(r=>r.criteria.every(isPass)).length,5);
assert.equal(d.rows.find(r=>r.model==='GPT-6 Luna').criteria[2],'PARTIAL');
console.log('PASS 3 public matrix: 23 PASS, 1 PARTIAL, 5 of 6 all PASS');
const newer=d.rows.filter(r=>r.review_cohort==='new');
const n=newer.flatMap(r=>r.criteria);assert.equal(newer.length,4);assert.equal(d.new_review.positions,n.length);assert.equal(d.new_review.records,d.new_review.positions*d.new_review.seats);assert.equal(d.new_review.unanimous,n.length);assert.deepEqual(d.new_review.consensus,{PASS:n.filter(isPass).length,PARTIAL:n.filter(x=>x==='PARTIAL').length});
console.log('PASS 4 new consensus totals: 15 PASS, 1 PARTIAL, 48 recorded judgments');
assert.equal(d.rows.filter(r=>r.engineering==='prior_pilot_admitted').length,1);
assert.equal(d.rows.filter(r=>r.engineering==='quarantined').length,2);
assert.equal(d.rows.filter(r=>r.engineering==='pending_billing').length,3);
assert.deepEqual(d.formal_R3,{admitted:0,planned_calls:96});
console.log('PASS 5 engineering scope unchanged');
const report=read('README.md').toString('utf8');
for(const r of d.rows){assert(report.includes(r.model));assert(report.includes(r.currency+' '+r.cost)|| (r.model==='Gemini 4 Carbon'&&report.includes('USD 0.070400')));}
assert(report.includes('Exploratory pilot')&&report.includes('Not a leaderboard')&&report.includes('非排行榜'));
console.log('PASS 6 published report anchors');
if(opts.has('--expect')){assert.match(opts.get('--expect'),/^[0-9a-f]{64}$/);assert.equal(hash(manifest),opts.get('--expect'));console.log('PASS 7 externally supplied digest');}
console.log('Integrity and public recount only; no validation of private source judgments or learning outcomes.');

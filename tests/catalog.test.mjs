import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const rules=JSON.parse(readFileSync(new URL('../lib/rules.json',import.meta.url)));
test('catalog has 27 unique rules',()=>{assert.equal(rules.length,27);assert.equal(new Set(rules.map(r=>r.id)).size,27)});
test('catalog severity and guidance',()=>{for(const r of rules){assert.match(r.id,/^PG\d{3}$/);assert.ok(['error','warning','opt-in'].includes(r.severity));assert.ok(r.guidance)}});

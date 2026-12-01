import test from 'node:test';
import assert from 'node:assert/strict';
import {allowAnalysis} from '../lib/rate-limit.mjs';
const env={UPSTASH_REDIS_REST_URL:'https://example.invalid',UPSTASH_REDIS_REST_TOKEN:'test'};
test('local mode works without Redis',async()=>assert.equal(await allowAnalysis({}),true));
test('public mode fails closed',async()=>assert.rejects(allowAnalysis({VERCEL:'1'})));
test('shared quota accepts 60 and rejects 61',async()=>{for(const n of [60,61])assert.equal(await allowAnalysis(env,async()=>({ok:true,json:async()=>({result:n})})),n===60)});
test('Redis failure fails closed',async()=>assert.rejects(allowAnalysis(env,async()=>({ok:false}))));

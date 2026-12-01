// Global fixed-window quota, shared by all instances. No SQL or client IP stored.
export async function allowAnalysis(env=process.env, request=fetch){
 const url=env.UPSTASH_REDIS_REST_URL,token=env.UPSTASH_REDIS_REST_TOKEN;
 if(!url||!token){if(env.VERCEL==='1'||env.PGSAFE_REQUIRE_RATE_LIMIT==='1')throw Error('Rate limit configuration required');return true;}
 if(!url.startsWith('https://'))throw Error('HTTPS required');
 const key='pgsafe:global:'+Math.floor(Date.now()/60000);
 const script="local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],120) end; return n";
 const r=await request(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(['EVAL',script,1,key]),signal:AbortSignal.timeout(2000),cache:'no-store'});
 if(!r.ok)throw Error('Rate limiter unavailable');const data=await r.json();if(!Number.isInteger(data.result)||data.result<1)throw Error('Invalid rate limit response');return data.result<=60;
}

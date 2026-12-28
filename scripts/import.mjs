// Adds a batch of new facts as "pending" (never published until reviewed).
// Run: node scripts/import.mjs new-batch.json
import fs from 'node:fs';
const file=new URL('../data/facts.json',import.meta.url),all=JSON.parse(fs.readFileSync(file,'utf8'));
const raw=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),batch=Array.isArray(raw)?raw:raw.facts;
const stop=new Set('a an the of to in on is are do does did how why what when which can it its and or for with from that s t'.split(' '));
const words=q=>new Set(q.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w&&!stop.has(w)));
const sim=(a,b)=>{const n=[...a].filter(x=>b.has(x)).length;return n/(a.size+b.size-n||1)};
let id=Math.max(0,...all.map(f=>f.id)),added=0,skipped=0;
const seen=all.map(f=>({id:f.id,w:words(f.question)}));
for(const f of batch){
  const w=words(f.question),dup=seen.find(s=>sim(s.w,w)>=0.7);
  if(dup){skipped++;console.log(`Skipped (like #${dup.id}): ${f.question}`);continue}
  id++;added++;seen.push({id,w});
  all.push({id,category:f.category,tags:f.tags??[],emoji:f.emoji,hook:f.hook,question:f.question,answer:f.answer,didYouKnow:f.didYouKnow,review:{status:'pending',date:new Date().toISOString().slice(0,10),...(f.source?{source:f.source}:{})}});
}
fs.writeFileSync(file,JSON.stringify(all,null,2)+'\n');
console.log(`Added ${added} pending, skipped ${skipped} duplicates.`);

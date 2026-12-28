// Marks pending facts as reviewed. Refuses facts that contain digits but have no source.
// Run: node scripts/approve.mjs   (all pending)   or   node scripts/approve.mjs 233 234
import fs from 'node:fs';
const file=new URL('../data/facts.json',import.meta.url),all=JSON.parse(fs.readFileSync(file,'utf8')),ids=process.argv.slice(2).map(Number);
let ok=0,held=0;
for(const f of all){
  if(f.review.status!=='pending'||(ids.length&&!ids.includes(f.id)))continue;
  if(/\d/.test([f.hook,f.question,f.answer,f.didYouKnow].join(' '))&&!f.review.source){held++;console.log(`HELD #${f.id}, number without a source: ${f.question}`);continue}
  f.review.status='reviewed';f.review.date=new Date().toISOString().slice(0,10);ok++;
}
fs.writeFileSync(file,JSON.stringify(all,null,2)+'\n');
console.log(`Approved ${ok}, held ${held}.`);if(held)process.exitCode=1;

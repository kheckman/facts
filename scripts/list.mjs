// Compact overview: counts and existing questions. Run: node scripts/list.mjs ["Category name"]
import fs from 'node:fs';
const all=JSON.parse(fs.readFileSync(new URL('../data/facts.json',import.meta.url),'utf8')),only=process.argv[2];
const by={};for(const f of all)(by[f.category]??=[]).push(f);
if(only&&!by[only]){console.error('Unknown category. Use one of: '+Object.keys(by).join(' | '));process.exit(1)}
console.log(`${all.length} facts, ${all.filter(f=>f.review.status==='pending').length} pending`);
for(const c in by){console.log(`\n## ${c} (${by[c].length})`);if(!only||c===only)for(const f of by[c])console.log(`${f.id} ${f.question}`)}

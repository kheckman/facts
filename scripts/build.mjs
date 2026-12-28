// Validates data/facts.json and writes the static API to api/v1/. Run: node scripts/build.mjs
import fs from 'node:fs';
export const CATEGORIES={'the-human-body':'The Human Body','everyday-science':'Everyday Science','the-plant-kingdom':'The Plant Kingdom','the-animal-world':'The Animal World','space-and-earth':'Space & Earth','technology':"Technology & Tomorrow's World"};
const root=new URL('../',import.meta.url),all=JSON.parse(fs.readFileSync(new URL('data/facts.json',root),'utf8'));
const names=Object.values(CATEGORIES),ids=new Set(),qs=new Set(),errs=[];
for(const f of all){
  const bad=m=>errs.push(`#${f.id}: ${m}`);
  if(!Number.isInteger(f.id)||ids.has(f.id))bad('bad or duplicate id');ids.add(f.id);
  if(!names.includes(f.category))bad('unknown category '+f.category);
  for(const k of ['emoji','hook','question','answer','didYouKnow'])if(typeof f[k]!=='string'||!f[k].trim())bad('missing '+k);
  const q=String(f.question).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();if(qs.has(q))bad('duplicate question');qs.add(q);
  if(!['reviewed','corrected','pending'].includes(f.review?.status))bad('bad review status');
}
if(errs.length){console.error(errs.join('\n'));process.exit(1)}
const facts=all.filter(f=>f.review.status!=='pending').sort((a,b)=>a.id-b.id);
const updated=facts.map(f=>f.review.date).sort().at(-1),api=new URL('api/v1/',root);
fs.rmSync(api,{recursive:true,force:true});
const put=(p,o)=>{const u=new URL(p,api);fs.mkdirSync(new URL('./',u),{recursive:true});fs.writeFileSync(u,JSON.stringify(o))};
put('facts.json',{count:facts.length,updated,facts});
for(const f of facts)put(`facts/${f.id}.json`,f);
const cats=Object.entries(CATEGORIES).map(([slug,name])=>{const l=facts.filter(f=>f.category===name);put(`categories/${slug}.json`,{slug,name,count:l.length,facts:l});return{slug,name,count:l.length,url:`/api/v1/categories/${slug}.json`}});
put('categories.json',{count:cats.length,categories:cats});
put('index.json',{version:1,count:facts.length,updated,ids:facts.map(f=>f.id)});
console.log(`Published ${facts.length} facts; ${all.length-facts.length} pending review.`);

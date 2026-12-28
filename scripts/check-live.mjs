// Waits until the live site serves the local version (up to 12 minutes). Run after pushing.
import fs from 'node:fs';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8')),want=read('api/v1/facts.json');
for(let i=0;i<24;i++){
  try{const r=await fetch('https://facts.heckman.party/api/v1/facts.json?t='+Date.now(),{cache:'no-store'});
    if(r.ok&&JSON.stringify(await r.json())===JSON.stringify(want)){console.log(`LIVE: ${want.count} facts match.`);process.exit(0)}}catch{}
  await new Promise(r=>setTimeout(r,30000));
}
console.error('NOT LIVE after 12 minutes. Check the Pages build at github.com/kheckman/facts/actions');process.exit(1);

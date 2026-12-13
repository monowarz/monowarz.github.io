import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const title=process.argv.slice(2).join(' ').trim();
if(!title){console.error('Usage: npm run note -- "Your article title"');process.exit(1)}
const slug=title.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,100);
if(!slug){console.error('Use a title containing at least one Latin letter or number.');process.exit(1)}
const date=new Date().toISOString().slice(0,10);
const dir='src/content/field-notes';await mkdir(dir,{recursive:true});
const file=path.join(dir,slug+'.md');
const content='---\ntitle: '+JSON.stringify(title)+'\ndescription: "Write a one-sentence summary."\ndate: '+date+'\ndraft: true\ntags: []\n---\n\nStart writing here.\n';
try{await writeFile(file,content,{flag:'wx'});console.log('Created '+file+' (draft, not yet published).')}catch(e){console.error('Could not create note: '+e.message);process.exit(1)}

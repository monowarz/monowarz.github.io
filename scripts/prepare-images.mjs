// Local build-time optimization; source images are never edited.
import sharp from 'sharp';
import {readdir,mkdir,readFile,writeFile,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
const root='public/images', output='public/_responsive';
const widths=[240,400,640,960,1280,1600,1920];
const manifest={};
await mkdir(output,{recursive:true});
async function walk(dir){
 for(const entry of await readdir(dir,{withFileTypes:true})){
  const file=path.join(dir,entry.name);
  if(entry.isDirectory()){await walk(file);continue}
  if(!/\.(webp|png|jpe?g|avif)$/i.test(entry.name)||entry.name==='social-card.jpg')continue;
  const data=await readFile(file);
  const m=await sharp(data).metadata();
  const rotated=[5,6,7,8].includes(m.orientation);
  const width=rotated?m.height:m.width,height=rotated?m.width:m.height;
  if(!width||!height||m.pages>1)continue;
  const key='/'+file.replaceAll(path.sep,'/').replace(/^public\//,'');
  const hash=createHash('sha256').update(key).update(data).digest('hex').slice(0,12);
  const variants=[];
  for(const w of widths.filter(w=>w<width)){
   const dest=path.join(output,hash+'-'+w+'.webp');
   try{await readFile(dest)}catch{await sharp(data).autoOrient().resize({width:w,withoutEnlargement:true}).webp({quality:83}).toFile(dest)}
   variants.push({src:'/_responsive/'+path.basename(dest),width:w});
  }
  if(width<=1920)variants.push({src:key,width});
  else if(!variants.length)continue;
  manifest[key]={width,height,variants};
 }
}
await walk(root);
await mkdir('.generated',{recursive:true});
await writeFile('.generated/images.json',JSON.stringify(manifest));
// Remove only stale generated derivatives, not original media.
const keep=new Set(Object.values(manifest).flatMap(x=>x.variants.map(v=>path.basename(v.src))));
for(const f of await readdir(output))if(/^[a-f0-9]{12}-\d+\.webp$/.test(f)&&!keep.has(f))await rm(path.join(output,f));
console.log('Prepared responsive images for '+Object.keys(manifest).length+' source files.');

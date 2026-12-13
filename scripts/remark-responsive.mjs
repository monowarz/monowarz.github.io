import {existsSync,readFileSync} from 'node:fs';
// Apply the same generated image candidates to Markdown article images.
export default function responsiveMarkdown(){
 const manifest=existsSync('.generated/images.json')?JSON.parse(readFileSync('.generated/images.json','utf8')):{};
 return function transform(tree){
  function visit(node){
   if(node.type==='element'&&node.tagName==='img'){
    const props=node.properties??(node.properties={});
    const item=manifest[props.src];
    props.loading='lazy';props.decoding='async';
    if(item){
     props.width=item.width;props.height=item.height;
     props.srcSet=item.variants.map(v=>v.src+' '+v.width+'w').join(', ');
     props.sizes='(max-width:760px) 90vw, 750px';
     props.src=(item.variants.find(v=>v.width>=960)??item.variants.at(-1))?.src??props.src;
    }
   }
   for(const child of node.children??[])visit(child)
  }
  visit(tree);
 }
}

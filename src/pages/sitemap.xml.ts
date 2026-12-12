import type {APIRoute} from 'astro';
import {allProjects as projects} from '../data/projects';
export const GET:APIRoute=({site})=>{
 const routes=['/','/work/','/lab/','/lab/signal-field/','/about/','/contact/',...projects.map(p=>'/work/'+p.slug+'/')];
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(r=>'<url><loc>'+new URL(r,site).href+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}});
};

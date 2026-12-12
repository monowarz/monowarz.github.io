import media from './legacy-media.json';

export type Category = 'Film' | 'Branded content' | 'Design';
export type Project = {
  slug: string; title: string; category: Category; kind: string; year?: string;
  cover: string; alt: string; description: string; role: string; context: string;
  sections: {title:string; text:string}[]; videos?: {id:string; poster:string; title:string; vertical?:boolean}[];
  external?: {label:string; url:string}[]; featured?: boolean; preview?: string; collection?: string[]; spotlight?: boolean;
};
const video = (i:number,title:string,vertical=false) => ({id:media.videos[i]['data-embed'],poster:'/images/video-'+i+'.webp',title,vertical});
export const links = {
  email:'mmonowar@fandm.edu',
  linkedin:'https://www.linkedin.com/in/mohtashim-monowarp/',
  behance:'https://www.behance.net/monowarpy',
  github:'https://github.com/monowarz',
  resume:'https://drive.google.com/file/d/1dC9qfzSpL-bHiGhInJCTe5DILi3mDHtk/view?usp=sharing'
};
export const projects: Project[] = [
  {
    slug:'control-z', title:'Control Z', category:'Film', kind:'Narrative short film', year:'2025',
    cover:'/images/video-0.webp', alt:'Control Z title over a red and black image of a character at a desk',
    description:'An original short film exploring digital identity and the consequences of our choices.',
    role:'Director · Cinematographer · Lead editor', context:'Franklin & Marshall College',
    featured:true, preview:'/previews/control-z.mp4', videos:[video(0,'Control Z')],
    sections:[
      {title:'The idea',text:'Control Z explores digital identity and consequence through narrative film. The project moves from an original story concept to a complete audiovisual work.'},
      {title:'From storyboard to screen',text:'I developed storyboards, composed the visual language and directed a crew of three and cast of five. I also led the edit, color grading, sound design and visual effects.'},
      {title:'Creative practice',text:'The project brings together my interest in digital culture with the craft of filmmaking, from production decisions to the rhythm and tone of the final cut.'}
    ]
  },
  {
    slug:'spin', title:'SPIN', category:'Film', kind:'Structural short film',
    cover:'/images/video-3.webp', alt:'SPIN typography surrounded by interlaced white lines on black',
    description:'An exploration of structural filmmaking and the expressive possibilities of repeated visual form.',
    role:'Filmmaker',context:'Franklin & Marshall College', featured:true, videos:[video(3,'SPIN')],
    sections:[{title:'The format',text:'An experimental work that approaches film through structure rather than a conventional narrative. Watch the film to experience its formal rhythms and repetition.'}]
  },
  {
    slug:'the-silent-visitor', title:'The Silent Visitor', category:'Film', kind:'Lighting & narrative study',
    cover:'/images/video-2.webp', alt:'A figure illuminated in contrasting orange and blue light',
    description:'A lighting exercise reimagined as a short film with dreamlike narrative pacing.',
    role:'Director · Editor',context:'Franklin & Marshall College', featured:true, videos:[video(2,'The Silent Visitor')],
    sections:[{title:'The experiment',text:'Originally shot as a technical lighting exercise, the footage was recut and scored to give it narrative context and a cinematic sense of pacing.'},{title:'The craft',text:'This piece investigates how lighting, editing and sound can transform a technical study into something atmospheric and expressive.'}]
  },
  {
    slug:'nonprofit-visual-identities',title:'Design for social impact', category:'Design',kind:'Branding & social media',
    cover:'/images/design-4.webp',alt:'A collection of social campaign designs around a geometric brand mark',
    description:'A selection of branding and social graphics created for nonprofit organizations.',
    role:'Graphic designer',context:'Selected design work',featured:true,
    external:[{label:'Full design collection on Behance',url:'https://www.behance.net/gallery/252985461/Branding-Social-Media-Design-for-Nonprofit-Org(s)'}],
    sections:[{title:'The work',text:'A collection of visual communication across nonprofit contexts, connecting brand systems with campaign messaging and platform-specific design.'},{title:'The approach',text:'The goal is to communicate clearly while retaining a recognizable visual identity across different formats. The full collection on Behance contains additional examples.'}]
  },
  {
    slug:'short-form-stories',title:'Short-form stories',category:'Branded content',kind:'Vertical video collection',
    cover:'/images/video-6.webp',alt:'STEM Guru vertical video cover showing participants in a STEM program',
    description:'Selected vertical edits spanning professional communications, personal content and an independent Duolingo-inspired reel.',
    role:'Video production · Editing',context:'Professional & personal projects', featured:true,
    videos:[video(4,'Intern introduction',true),video(5,'Duolingo-inspired reel (personal project)',true),video(6,'STEM Guru',true),video(7,'A day in life',true)],
    sections:[{title:'The format',text:'A collection of short-form work designed for mobile viewing. Each piece uses a different approach to pacing, visual storytelling and audience attention.'},{title:'A note on the collection',text:'The Duolingo-inspired reel is a personal creative exercise, not commissioned client work. Other clips are grouped here as selected content; project-specific credits can be added as their details are confirmed.'}]
  },
  {
    slug:'study-abroad-design',title:'Study abroad campaigns',category:'Design',kind:'Campaign graphics',
    cover:'/images/design-2.webp',alt:'An orange campaign graphic featuring a mobile social post and colorful 3D-style icons',
    description:'A collection of social media designs for study-abroad programs.',
    role:'Graphic designer',context:'Selected design work',featured:true,
    external:[{label:'View the full project on Behance',url:'https://www.behance.net/gallery/252908663/Social-Media-Design-for-Study-Abroad-Programs'}],
    sections:[{title:'The work',text:'A collection of promotional and informational designs for study-abroad audiences. The presentation explores the relationship between visual hierarchy, illustration and brand communication.'}]
  },
  {
    slug:'the-sun-on-the-wall',title:'The Sun on the Wall',category:'Film',kind:'Personal documentary-style video',
    cover:'/images/video-1.webp',alt:'The Sun on the Wall thumbnail with a group of children and Monowar',
    description:'A personal cinematic reflection on summer experiences and learning.',
    role:'Video creator',context:'Personal project', videos:[video(1,'My Summer Experience & Learning')],
    sections:[{title:'The story',text:'A personal reflection presented through a cinematic video. This piece records experiences and learning through moving images.'}]
  },
  {
    slug:'multi-brand-design',title:'Multi-brand design',category:'Design',kind:'Social design collection',
    cover:'/images/design-3.webp',alt:'Purple title card for the multi-brand social media design collection',
    description:'A collection of social media graphics created across different brand identities.',
    role:'Graphic designer',context:'Selected design work',
    external:[{label:'View the full collection on Behance',url:'https://www.behance.net/gallery/252861887/Multi-Brand-Social-Media-Design-Collection'}],
    sections:[{title:'The work',text:'A selection of designs across different visual systems, showing versatility in typography, layout and campaign communication.'}]
  },
  {
    slug:'sincero',title:'Sincero',category:'Design',kind:'Visual identity',
    cover:'/images/design-1.webp',alt:'Sincero logo displayed on a dark poster mockup',
    description:'A visual identity concept presented through a logo and environmental mockup.',
    role:'Graphic designer',context:'Selected design work',
    sections:[{title:'Identity study',text:'The image shows the identity in a physical context, exploring how a compact symbol and wordmark might function together.'}]
  }
];
export const categories = ['All work','Film','Branded content','Design'] as const;

// The home page curates graphic design as one collection; individual cases remain in Work.
export const designCollection: Project = {
  slug:'graphic-design', title:'Graphic design collection', category:'Design', kind:'Branding & campaign graphics',
  cover:'/images/design-4.webp', alt:'Selected nonprofit, brand and campaign graphic design artwork',
  description:'Four selected projects exploring visual identity, campaign design and communication.',
  role:'Graphic designer', context:'Selected design work',
  collection:['nonprofit-visual-identities','study-abroad-design','multi-brand-design','sincero'],
  sections:[{title:'Across identities and campaigns', text:'A collection of work across different visual systems and audiences. Explore each project for its individual artwork and context.'}]
};
export const allProjects = [...projects, designCollection];
export const homeProjects = projects.filter(p=>p.category!=='Design');
homeProjects.splice(3,0,designCollection);
// A selected individual design case, separate from the collection on the homepage.
const designSpotlight = projects.find(p=>p.slug==='sincero');
if(designSpotlight)homeProjects.push({...designSpotlight,spotlight:true});

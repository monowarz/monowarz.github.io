import media from './legacy-media.json';

export type Category = 'Film' | 'Branded content' | 'Design';
export type GalleryImage = {src:string;alt:string;caption?:string};
export type CaseStudyDetails = {
  brief?:string; contribution?:string; tools?:string[]; process?:string; outcome?:string;
  credits?:{role:string;name:string}[];
};
export type Project = {
  slug: string; title: string; category: Category; kind: string; year?: string;
  cover: string; alt: string; description: string; role: string; context: string;
  sections: {title:string; text:string}[]; videos?: {id:string; poster:string; title:string; vertical?:boolean}[];
  external?: {label:string; url:string}[]; featured?: boolean; preview?: string; collection?: string[]; spotlight?: boolean;
  caseStudy?:CaseStudyDetails; gallery?:GalleryImage[]; behindTheScenes?:GalleryImage[];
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
    description:'A short film about digital identity and the choices we make.',
    role:'Director · Cinematographer · Lead editor', context:'Franklin & Marshall College',
    featured:true, preview:'/previews/control-z.mp4', videos:[video(0,'Control Z')],
    sections:[
      {title:'The idea',text:'Control Z is a story about digital identity and how our choices can catch up with us.'},
      {title:'From storyboard to screen',text:'I drew the storyboards, planned how the film would look, and directed a crew of three and a cast of five. I also led the editing, color grading, sound design and visual effects.'},
      {title:'Creative practice',text:'This film gave me a chance to bring my interest in digital culture onto the screen, and to shape the story through editing and sound.'}
    ]
  },
  {
    slug:'spin', title:'SPIN', category:'Film', kind:'Structural short film',
    cover:'/images/video-3.webp', alt:'SPIN typography surrounded by interlaced white lines on black',
    description:'An experimental short film built around repetition, movement and rhythm.',
    role:'Filmmaker',context:'Franklin & Marshall College', featured:true, videos:[video(3,'SPIN')],
    sections:[{title:'The format',text:'Instead of telling a conventional story, SPIN uses repeated shapes and patterns to create its own rhythm.'}]
  },
  {
    slug:'the-silent-visitor', title:'The Silent Visitor', category:'Film', kind:'Lighting & narrative study',
    cover:'/images/video-2.webp', alt:'A figure illuminated in contrasting orange and blue light',
    description:'A lighting exercise that became a dreamlike short film.',
    role:'Director · Editor',context:'Franklin & Marshall College', featured:true, videos:[video(2,'The Silent Visitor')],
    sections:[{title:'The experiment',text:'This started as a lighting exercise. I cut the footage again and added music to turn it into a short film with a story of its own.'},{title:'The craft',text:'I wanted to see how much of a story could be told through lighting, editing and sound.'}]
  },
  {
    slug:'nonprofit-visual-identities',title:'Design for social impact', category:'Design',kind:'Branding & social media',
    cover:'/images/design-4.webp',alt:'A collection of social campaign designs around a geometric brand mark',
    description:'Brand identities and social media designs for nonprofit organizations.',
    role:'Graphic designer',context:'Selected design work',featured:true,
    external:[{label:'Full design collection on Behance',url:'https://www.behance.net/gallery/252985461/Branding-Social-Media-Design-for-Nonprofit-Org(s)'}],
    sections:[{title:'The work',text:'These are some of the logos, campaign graphics and social media posts I designed for nonprofits.'},{title:'The approach',text:'I wanted each design to feel familiar across different platforms while keeping the message easy to understand. There are more examples on Behance.'}]
  },
  {
    slug:'short-form-stories',title:'Short-form stories',category:'Branded content',kind:'Vertical video collection',
    cover:'/images/video-6.webp',alt:'STEM Guru vertical video cover showing participants in a STEM program',
    description:'A mix of short videos for organizations, personal projects and a Duolingo-inspired reel.',
    role:'Video production · Editing',context:'Professional & personal projects', featured:true,
    videos:[video(4,'Intern introduction',true),video(5,'Duolingo-inspired reel (personal project)',true),video(6,'STEM Guru',true),video(7,'A day in life',true)],
    sections:[{title:'The format',text:'These videos were made for phones, with different approaches to pacing, framing and storytelling.'},{title:'A note on the collection',text:'The Duolingo-inspired reel was a personal project, not commissioned work.'}]
  },
  {
    slug:'study-abroad-design',title:'Study abroad campaigns',category:'Design',kind:'Campaign graphics',
    cover:'/images/design-2.webp',alt:'An orange campaign graphic featuring a mobile social post and colorful 3D-style icons',
    description:'A collection of social media designs for study-abroad programs.',
    role:'Graphic designer',context:'Selected design work',featured:true,
    external:[{label:'View the full project on Behance',url:'https://www.behance.net/gallery/252908663/Social-Media-Design-for-Study-Abroad-Programs'}],
    sections:[{title:'The work',text:'I designed promotional and informational graphics for students considering study abroad, using illustration and clear layouts to help communicate the details.'}]
  },
  {
    slug:'the-sun-on-the-wall',title:'The Sun on the Wall',category:'Film',kind:'Personal documentary-style video',
    cover:'/images/video-1.webp',alt:'The Sun on the Wall thumbnail with a group of children and Monowar',
    description:'A short video about my summer experiences and what I learned along the way.',
    role:'Video creator',context:'Personal project', videos:[video(1,'My Summer Experience & Learning')],
    sections:[{title:'The story',text:'I made this video to look back on the people, moments and lessons from my summer.'}]
  },
  {
    slug:'multi-brand-design',title:'Multi-brand design',category:'Design',kind:'Social design collection',
    cover:'/images/design-3.webp',alt:'Purple title card for the multi-brand social media design collection',
    description:'A collection of social media graphics created across different brand identities.',
    role:'Graphic designer',context:'Selected design work',
    external:[{label:'View the full collection on Behance',url:'https://www.behance.net/gallery/252861887/Multi-Brand-Social-Media-Design-Collection'}],
    sections:[{title:'The work',text:'A collection of social media graphics I made for different brands, each with its own look and style.'}]
  },
  {
    slug:'sincero',title:'Sincero',category:'Design',kind:'Visual identity',
    cover:'/images/design-1.webp',alt:'Sincero logo displayed on a dark poster mockup',
    description:'A logo and identity concept for Sincero, shown in a real-world mockup.',
    role:'Graphic designer',context:'Selected design work',
    sections:[{title:'Identity study',text:'The mockup shows how the Sincero symbol and wordmark could look together on a physical sign.'}]
  }
];
export const categories = ['All work','Film','Branded content','Design'] as const;

// The home page curates graphic design as one collection; individual cases remain in Work.
export const designCollection: Project = {
  slug:'graphic-design', title:'Graphic design collection', category:'Design', kind:'Branding & campaign graphics',
  cover:'/images/design-4.webp', alt:'Selected nonprofit, brand and campaign graphic design artwork',
  description:'Four projects from my branding and graphic design work.',
  role:'Graphic designer', context:'Selected design work',
  collection:['nonprofit-visual-identities','study-abroad-design','multi-brand-design','sincero'],
  sections:[{title:'Across identities and campaigns', text:'These projects span branding, nonprofit campaigns and social media. Open any one to see more of the work.'}]
};
export const allProjects = [...projects, designCollection];
export const homeProjects = projects.filter(p=>p.category!=='Design');
homeProjects.splice(3,0,designCollection);
// A selected individual design case, separate from the collection on the homepage.
const designSpotlight = projects.find(p=>p.slug==='sincero');
if(designSpotlight)homeProjects.push({...designSpotlight,spotlight:true});

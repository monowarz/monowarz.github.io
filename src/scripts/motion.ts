// Optional scroll reveal: never hide content before JavaScript loads.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(!reduced.matches&&'IntersectionObserver' in window){
  const elements=[...document.querySelectorAll<HTMLElement>('.lab-callout,.about-teaser,.journey-grid article,.experience-row,.concept-grid article,.note-list-item,.project-gallery,.showreel-section')];
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const el=entry.target as HTMLElement;
      if(!reduced.matches)el.animate([{opacity:.78,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:380,easing:'cubic-bezier(.2,.75,.2,1)',fill:'none'});
      observer.unobserve(el);
    }
  },{threshold:.12});
  elements.forEach(el=>observer.observe(el));
}

// The featured film is an enhancement, never a prerequisite for initial rendering.
const previews = [...document.querySelectorAll<HTMLVideoElement>('video[data-preview-src]')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
type Connection = EventTarget & {saveData?:boolean; effectiveType?:string; downlink?:number};
const connection = (navigator as Navigator & {connection?:Connection}).connection;

if(previews.length){
  let pageReady=false;
  const readyListeners=new Set<()=>void>();
  // Wait for the initial non-lazy page resources, then give the browser time
  // to paint and handle early interactions before fetching the video.
  function makeReady(){
    window.setTimeout(()=>{
      const finish=()=>{
        pageReady=true;
        readyListeners.forEach(sync=>sync());
      };
      if('requestIdleCallback' in window){
        window.requestIdleCallback(finish,{timeout:1500});
      }else{
        finish();
      }
    },600);
  }
  if(document.readyState==='complete')makeReady();
  else window.addEventListener('load',makeReady,{once:true});

  for(const video of previews){
    const card=video.closest<HTMLElement>('.project-card');
    const toggle=card?.querySelector<HTMLButtonElement>('.preview-toggle');
    const label=toggle?.querySelector<HTMLElement>('.preview-toggle-label');
    if(!card||!toggle||!label)continue;
    let inView=false,manuallyPaused=false,manualPlay=false,failed=false,pending=false;
    function mayAutoPlay(){
      if(!pageReady||reduced.matches||connection?.saveData||!navigator.onLine)return false;
      if(['slow-2g','2g','3g'].includes(connection?.effectiveType??''))return false;
      if(typeof connection?.downlink==='number'&&connection.downlink<2)return false;
      return true;
    }
    const shouldPlay=()=>inView&&!document.hidden&&!manuallyPaused&&(manualPlay||mayAutoPlay());
    const setState=(playing:boolean)=>{
      card.classList.toggle('preview-playing',playing);
      toggle.setAttribute('aria-pressed',String(playing));
      toggle.setAttribute('aria-label',playing?'Pause film preview':'Play film preview');
      label.textContent=playing?'Pause':'Preview';
      toggle.querySelector<HTMLElement>('.preview-play')!.hidden=playing;
      toggle.querySelector<HTMLElement>('.preview-pause')!.hidden=!playing;
    };
    function load(){
      if(!video.getAttribute('src')){
        video.src=video.dataset.previewSrc!;
        video.load();
      }
    }
    async function play(){
      if(failed||pending||document.hidden)return;
      pending=true;
      load();
      try{
        await video.play();
        if(!shouldPlay())video.pause();
      }catch{
        setState(false);
      }finally{
        pending=false;
      }
    }
    function sync(){
      if(shouldPlay())void play();
      else video.pause();
    }

    video.addEventListener('playing',()=>setState(true));
    video.addEventListener('pause',()=>setState(false));
    video.addEventListener('error',()=>{failed=true;setState(false);toggle.hidden=true});
    toggle.addEventListener('click',()=>{
      if(!video.paused||pending){
        manuallyPaused=true;manualPlay=false;video.pause();
      }else{
        manuallyPaused=false;manualPlay=true;
        void play();
      }
    });
    if('IntersectionObserver' in window){
      new IntersectionObserver(entries=>{
        inView=entries[0].isIntersecting&&entries[0].intersectionRatio>=.25;
        sync();
      },{threshold:[0,.25]}).observe(video);
    }else{
      // Older browsers keep the poster and allow manual playback.
      inView=true;
      manuallyPaused=true;
    }
    readyListeners.add(sync);
    document.addEventListener('visibilitychange',sync);
    reduced.addEventListener('change',()=>{manualPlay=false;sync()});
    connection?.addEventListener('change',sync);
    window.addEventListener('online',sync);
    window.addEventListener('offline',sync);
  }
}

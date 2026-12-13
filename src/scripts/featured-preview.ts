// The preview is progressive enhancement: never block the poster or initial page.
const previews = [...document.querySelectorAll<HTMLVideoElement>('video[data-preview-src]')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
type Connection = EventTarget & {saveData?:boolean; effectiveType?:string; downlink?:number};
const connection = (navigator as Navigator & {connection?:Connection}).connection;

if(previews.length){
  let pageReady=false;
  const readyListeners=new Set<()=>void>();
  // Do not rely on an idle callback, which can be delayed while the user scrolls.
  // Allow initial resources to finish loading, then allow another 600ms to paint.
  function makeReady(){
    window.setTimeout(()=>{
      pageReady=true;
      readyListeners.forEach(sync=>sync());
    },600);
  }
  if(document.readyState==='complete')makeReady();
  else window.addEventListener('load',makeReady,{once:true});

  for(const video of previews){
    const card=video.closest<HTMLElement>('.project-card');
    const toggle=card?.querySelector<HTMLButtonElement>('.preview-toggle');
    const label=toggle?.querySelector<HTMLElement>('.preview-toggle-label');
    if(!card||!toggle||!label)continue;

    // Explicit properties as well as the markup attributes for mobile browsers.
    video.defaultMuted=true;
    video.muted=true;
    video.playsInline=true;
    let near=false,visible=false,autoVisible=false;
    let manuallyPaused=false,manualPlay=false,pending=false;
    let generation=0,retries=0,retryTimer:number|undefined,blocked=false;
    const maxRetries=2;
    function mayAutoPlay(){
      if(!pageReady||reduced.matches||connection?.saveData||!navigator.onLine)return false;
      if(['slow-2g','2g'].includes(connection?.effectiveType??''))return false;
      // Network Information values are estimates, not a speed test. Do not
      // block every connection classified as 3g or demand a rigid 2 Mbps.
      if(typeof connection?.downlink==='number'&&connection.downlink<1)return false;
      return true;
    }
    const shouldPlay=()=>!document.hidden&&!manuallyPaused&&(
      manualPlay ? visible : autoVisible&&mayAutoPlay()
    );
    function setState(state:'poster'|'loading'|'playing'){
      const playing=state==='playing',loading=state==='loading';
      card.classList.toggle('preview-playing',playing);
      toggle!.setAttribute('aria-pressed',String(playing||loading));
      toggle!.setAttribute('aria-label',playing?'Pause film preview':loading?'Cancel film preview loading':'Play film preview');
      label!.textContent=playing?'Pause':loading?'Loading':'Preview';
      toggle!.querySelector<HTMLElement>('.preview-play')!.hidden=playing||loading;
      toggle!.querySelector<HTMLElement>('.preview-pause')!.hidden=!playing&&!loading;
    }
    function clearRetry(){
      if(retryTimer!==undefined)window.clearTimeout(retryTimer);
      retryTimer=undefined;
    }
    function resetRetries(){clearRetry();retries=0;blocked=false}
    function prepare(){
      if(!video.getAttribute('src')){
        // Metadata only as the card approaches. Full playback requests start
        // once it is visible or the visitor explicitly presses Preview.
        video.preload='metadata';
        video.src=video.dataset.previewSrc!;
        video.load();
      }
    }
    function stop(){
      clearRetry();
      // Invalidate an outstanding play promise, including a cancelled load.
      if(pending){generation++;pending=false}
      if(!video.paused)video.pause();
      setState('poster');
    }
    function scheduleRetry(){
      if(!shouldPlay()||retryTimer!==undefined||blocked)return;
      if(retries>=maxRetries){blocked=true;return}
      const delay=400*(++retries);
      retryTimer=window.setTimeout(()=>{
        retryTimer=undefined;
        if(shouldPlay())void play();
      },delay);
    }
    async function play(){
      if(!shouldPlay()||pending||blocked||(!video.paused&&!video.error))return;
      clearRetry();
      const attempt=++generation;
      pending=true;
      setState('loading');
      try{
        prepare();
        video.preload='auto';
        // A failed network request must not disable the preview permanently.
        if(video.error)video.load();
        video.muted=true;
        await video.play();
        if(attempt===generation){
          if(shouldPlay())setState('playing');
          else stop();
        }
      }catch(error){
        if(attempt===generation){
          setState('poster');
          // Browser policy/unsupported media are not fixed by a retry loop.
          if(error instanceof DOMException&&['NotAllowedError','NotSupportedError'].includes(error.name))blocked=true;
          else scheduleRetry();
        }
      }finally{
        if(attempt===generation)pending=false;
      }
    }
    function sync(){
      if(shouldPlay()){if(retryTimer===undefined)void play()}
      else{
        stop();
        if(near&&!document.hidden&&!manuallyPaused&&mayAutoPlay()&&!video.error)prepare();
      }
    }

    video.addEventListener('playing',()=>{
      if(shouldPlay()){clearRetry();setState('playing')}
      else stop();
    });
    video.addEventListener('pause',()=>{
      if(!pending&&video.paused){setState('poster');scheduleRetry()}
    });
    video.addEventListener('error',()=>{
      setState('poster');
      // If play() is pending, its rejection handles the retry instead.
      if(!pending)scheduleRetry();
    });
    toggle.addEventListener('click',()=>{
      resetRetries();
      if(!video.paused||pending){
        manuallyPaused=true;manualPlay=false;stop();
      }else{
        manuallyPaused=false;manualPlay=true;
        // A visible button must work even below the autoplay threshold.
        const rect=video.getBoundingClientRect();
        visible=rect.bottom>0&&rect.top<window.innerHeight&&rect.right>0&&rect.left<window.innerWidth;
        void play();
      }
    });

    if('IntersectionObserver' in window){
      new IntersectionObserver(([entry])=>{
        near=entry.isIntersecting;
        sync();
      },{rootMargin:'240px 0px',threshold:0}).observe(video);
      new IntersectionObserver(([entry])=>{
        const wasVisible=visible,wasAutoVisible=autoVisible;
        visible=entry.isIntersecting&&entry.intersectionRatio>0;
        // Start at 10%; stop below 2% so tiny scroll changes don't cause
        // constant pause/resume at a single intersection threshold.
        autoVisible=visible&&entry.intersectionRatio>=(autoVisible ? .02 : .10);
        if((visible&&!wasVisible)||(autoVisible&&!wasAutoVisible))resetRetries();
        sync();
      },{threshold:[0,.02,.10]}).observe(video);
    }else{
      // No automatic requests on older browsers; the button still works.
      visible=true;
    }
    readyListeners.add(sync);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)resetRetries();sync()});
    reduced.addEventListener('change',()=>{manualPlay=false;resetRetries();sync()});
    connection?.addEventListener('change',()=>{resetRetries();sync()});
    window.addEventListener('online',()=>{resetRetries();sync()});
    window.addEventListener('offline',sync);
    window.addEventListener('pageshow',()=>{resetRetries();sync()});
  }
}

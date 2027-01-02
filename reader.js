(()=>{
  const load=svg=>svg.querySelectorAll('image[data-art]').forEach(img=>{
    img.setAttribute('href',img.dataset.art);img.removeAttribute('data-art')
  });
  const observer=window.IntersectionObserver&&new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){load(entry.target);observer.unobserve(entry.target)}
  },{rootMargin:'3200px 0px'});
  for(const image of document.querySelectorAll('image[data-art]')){
    const svg=image.closest('svg');
    if(observer&&!image.closest('defs'))observer.observe(svg);else load(svg)
  }
  if(location.protocol!=='https:'||location.hostname!=='xxxsonaaaaaa-maker.github.io'||navigator.webdriver||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||new URLSearchParams(location.search).has('preview'))return;
  const seen=new Set();
  function count(event){
    const id='shine01-6ca739ad-'+event;
    if(seen.has(id))return;
    seen.add(id);
    try{if(sessionStorage.getItem(id))return;sessionStorage.setItem(id,'1')}catch{}
    fetch('https://countapi.mileshilliard.com/api/v1/hit/'+id,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',keepalive:true})
      .then(r=>{if(!r.ok)throw Error()}).catch(()=>{try{sessionStorage.removeItem(id)}catch{}})
  }
  function check(){
    if(document.visibilityState!=='visible')return;
    count('open');
    let fraction=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);
    if(fraction>=.1){count('read');count('lang-'+document.documentElement.lang.slice(0,2))}
    if(fraction>=.95)count('finish')
  }
  addEventListener('scroll',check,{passive:true});addEventListener('pageshow',check);
  document.addEventListener('visibilitychange',check);check()
})();
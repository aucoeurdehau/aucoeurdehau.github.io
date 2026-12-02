// Legacy media fallback for local previews only. Published GitHub Pages uses original relative paths.
(()=>{
  if(location.protocol!=='file:' && !['localhost','127.0.0.1','[::1]'].includes(location.hostname))return;
  const legacy=new Set(["images/em-xinh/em-xinh-01-1179x1538.jpg", "images/em-xinh/em-xinh-02-1080x1350.jpg", "images/em-xinh/em-xinh-03-2400x3202.jpg", "images/em-xinh/em-xinh-04-1284x722.jpg", "images/em-xinh/em-xinh-05-1284x964.jpg", "images/em-xinh/em-xinh-06-1080x1350.jpg", "images/em-xinh/em-xinh-07-2400x2400.jpg", "images/em-xinh/em-xinh-08-2400x2403.jpg", "images/em-xinh/em-xinh-09-1284x1613.jpg", "images/em-xinh/em-xinh-10-2048x1408.jpg", "images/em-xinh/em-xinh-11-1638x2048.jpg", "images/em-xinh/em-xinh-12-1284x1579.jpg", "images/em-xinh/em-xinh-13-1179x1551.jpg", "images/em-xinh/em-xinh-14-1179x1551.jpg", "images/em-xinh/em-xinh-15-2400x4263.jpg", "images/em-xinh/em-xinh-16-1284x1712.jpg", "images/em-xinh/em-xinh-17-1284x1712.jpg", "images/identity/hero-2400x1601.jpg", "images/identity/portrait-2190x2190.jpg", "images/press/press-purple-haze-01.jpg", "images/press/press-purple-haze-02.jpg", "images/press/press-purple-haze-03-640x800.jpg", "images/press/press-purple-haze-04-640x800.jpg", "images/press/press-purple-haze-05-1080x1350.jpg", "images/press/press-purple-haze-06-1080x1350.jpg", "images/press/press-purple-haze-07-1080x1350.jpg", "images/press/press-purple-haze-08-1080x1350.jpg", "images/press/press-vanilla.jpg", "images/the-coven/the-coven-01-2400x3000.jpg", "images/the-coven/the-coven-02-2400x3000.jpg", "images/the-coven/the-coven-03-2400x1601.jpg", "images/the-coven/the-coven-04-2400x3000.jpg", "images/the-coven/the-coven-05-2400x1601.jpg", "images/the-coven/the-coven-06-1280x1024.jpg", "images/the-coven/the-coven-07-1534x1025.jpg", "images/the-coven/the-coven-08-2400x3000.jpg", "images/the-coven/the-coven-09-2400x3000.jpg", "images/the-coven/the-coven-10-1239x1652.jpg", "images/the-coven/the-coven-11-2400x3200.jpg", "images/the-coven/the-coven-12-896x717.jpg", "videos/portfolio-film.mp4"]);
  const live='https://aucoeurdehau.github.io/';
  function remote(value){
    if(!value)return null;
    try{
      const u=new URL(value,document.baseURI);
      const p=decodeURIComponent(u.pathname);
      for(const item of legacy)if(p.endsWith('/'+item))return new URL(item,live).href;
    }catch(_){}
    return null;
  }
  document.addEventListener('error',e=>{
    const el=e.target;
    if(!(el instanceof HTMLElement)||el.dataset.legacyFallback==='1')return;
    if(el.tagName==='IMG'){
      const url=remote(el.getAttribute('src'));
      if(url && el.src!==url){el.dataset.legacyFallback='1';el.src=url;}
    }else if(el.tagName==='SOURCE' && el.parentElement.tagName==='VIDEO'){
      const url=remote(el.getAttribute('src'));
      if(url){el.dataset.legacyFallback='1';const v=el.parentElement;v.src=url;v.load();}
    }else if(el.tagName==='VIDEO'){
      const url=remote(el.getAttribute('src')||el.querySelector('source')?.getAttribute('src'));
      if(url && el.src!==url){el.dataset.legacyFallback='1';el.src=url;el.load();}
    }
  },true);
  document.addEventListener('DOMContentLoaded',()=>{
    for(const v of document.querySelectorAll('video[poster]')){
      const url=remote(v.getAttribute('poster'));
      if(url){const i=new Image();i.onerror=()=>{v.poster=url;};i.src=v.poster;}
    }
  });
})();

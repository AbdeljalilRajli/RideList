/**
 * Scroll entrance engine for <Reveal> elements.
 *
 * Runs as a plain inline script (not React), so it works before hydration:
 * - Adds `rv-on` to <html>; CSS only hides `.reveal-base` once that class exists,
 *   so content is never stuck invisible if JavaScript is slow or disabled.
 * - Anything already on screen at load is marked `data-rv="now"` (final state, no motion),
 *   so the first paint never flashes or pops in late.
 * - Everything below the fold is watched by ONE shared IntersectionObserver and gets
 *   `data-rv="in"` when it enters, which plays the CSS entrance once.
 * - Elements skipped past (anchor jumps, fast scroll) are shown instantly instead of
 *   animating late.
 * - A MutationObserver picks up content added later (client-side navigation, filters).
 * - At the very bottom of the page, anything still waiting (e.g. the last footer line, which
 *   can never cross the trigger line) is revealed.
 * - Respects prefers-reduced-motion by never hiding anything.
 */
const REVEAL_ENGINE = `(function(){
  var d=document.documentElement;
  if(!('IntersectionObserver' in window)||!window.matchMedia||window.matchMedia('(prefers-reduced-motion: reduce)').matches){window.__rvScan=function(){};return;}
  d.classList.add('rv-on');
  var vh=function(){return window.innerHeight||d.clientHeight;};
  var io=new IntersectionObserver(function(entries){
    for(var i=0;i<entries.length;i++){
      var e=entries[i];
      if(!e.isIntersecting)continue;
      io.unobserve(e.target);
      var r=e.boundingClientRect;
      e.target.setAttribute('data-rv',(r.bottom<0||r.top<-vh()*0.15)?'now':'in');
    }
  },{rootMargin:'0px 0px -12% 0px',threshold:0});
  function add(el){
    if(el.hasAttribute('data-rv'))return;
    var r=el.getBoundingClientRect();
    if(r.top<vh()*0.92){el.setAttribute('data-rv','now');}
    else{el.setAttribute('data-rv-wait','');io.observe(el);}
  }
  function scan(root){
    if(!root||root.nodeType!==1)return;
    if(root.classList.contains('reveal-base')&&!root.hasAttribute('data-rv-wait'))add(root);
    var list=root.querySelectorAll('.reveal-base:not([data-rv]):not([data-rv-wait])');
    for(var i=0;i<list.length;i++)add(list[i]);
  }
  window.__rvScan=function(){scan(document.body);};
  var tick=0;
  window.addEventListener('scroll',function(){
    if(tick)return;
    tick=requestAnimationFrame(function(){
      tick=0;
      if(window.innerHeight+window.scrollY<d.scrollHeight-4)return;
      var w=document.querySelectorAll('[data-rv-wait]:not([data-rv])');
      for(var i=0;i<w.length;i++){
        var b=w[i].getBoundingClientRect();
        if(b.top<vh()){io.unobserve(w[i]);w[i].setAttribute('data-rv',b.bottom<0?'now':'in');}
      }
    });
  },{passive:true});
  function start(){
    scan(document.body);
    new MutationObserver(function(muts){
      for(var i=0;i<muts.length;i++){
        var n=muts[i].addedNodes;
        for(var j=0;j<n.length;j++)scan(n[j]);
      }
    }).observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
  // Once fonts, styles and images have settled, anything on screen is shown without waiting
  // (covers layouts that were taller at first scan, and renderers that never fire scroll)
  function recheck(){
    if(window.scrollY>0)return;
    var w=document.querySelectorAll('[data-rv-wait]:not([data-rv])');
    for(var i=0;i<w.length;i++){
      if(w[i].getBoundingClientRect().top<vh()*0.92){io.unobserve(w[i]);w[i].setAttribute('data-rv','now');}
    }
  }
  window.addEventListener('load',recheck);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(recheck);
  setTimeout(recheck,400);setTimeout(recheck,1500);
})();`;

/** Goes in <head>: sets up the engine before the body is parsed. */
export function RevealEngineScript() {
  return <script dangerouslySetInnerHTML={{ __html: REVEAL_ENGINE }} />;
}

/** Goes at the end of <body>: marks on-screen content before the first paint. */
export function RevealInitialScan() {
  return (
    <script
      dangerouslySetInnerHTML={{ __html: "window.__rvScan&&window.__rvScan();" }}
    />
  );
}

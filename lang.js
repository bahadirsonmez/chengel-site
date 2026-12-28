// Shows one line, "This page is also available in ...", when the browser's first language is one of the other
// published languages. It never redirects. Closing it, or picking a language in the header, turns it off for good;
// if localStorage is blocked it is only closed until the next page view.
(function(){
  var KEY='chengel-lang-hint';
  function isOff(){try{return localStorage.getItem(KEY)==='off';}catch(e){return false;}}
  function turnOff(){try{localStorage.setItem(KEY,'off');}catch(e){}}
  document.querySelectorAll('.lang a').forEach(function(link){link.addEventListener('click',turnOff);});
  if(isOff())return;
  var wanted=(navigator.language||'').toLowerCase().split('-')[0];
  document.querySelectorAll('[data-lang-hint]').forEach(function(hint){
    if(hint.getAttribute('data-lang-hint')!==wanted)return;
    hint.hidden=false;
    hint.querySelector('button').addEventListener('click',function(){hint.hidden=true;turnOff();});
  });
})();

// Localized home pages: passes the page's own utm_* values on to the store links, so an old ad link that opens this
// page is still counted. Google Play gets them as the install referrer, the App Store as the campaign (ct: source,
// campaign and content joined with "-", at most 40 characters). Only these four keys, only [a-z0-9_-] and at most 40
// characters, as on the ad pages; any other value is dropped whole. The links already work without this script and
// then carry site_de, site_tr or site_es.
(function(){
  var utm={};
  ['utm_source','utm_medium','utm_campaign','utm_content'].forEach(function(key){
    var m=window.location.search.match(new RegExp('[?&]'+key+'=([a-z0-9_-]{1,40})(?=&|$)'));
    if(m)utm[key]=m[1];
  });
  if(!Object.keys(utm).length)return;
  var source=utm.utm_source||'site_'+document.documentElement.lang;
  document.querySelectorAll('a[href*="&referrer="]').forEach(function(link){
    var out=['utm_source='+source];
    ['utm_medium','utm_campaign','utm_content'].forEach(function(key){if(utm[key])out.push(key+'='+utm[key]);});
    link.href=link.href.split('&referrer=')[0]+'&referrer='+encodeURIComponent(out.join('&'));
  });
  var ct=[source,utm.utm_campaign,utm.utm_content].filter(Boolean).join('-').slice(0,40);
  document.querySelectorAll('a[href*="&ct="]').forEach(function(link){
    link.href=link.href.replace(/&ct=[^&]*/,'&ct='+ct);
  });
})();

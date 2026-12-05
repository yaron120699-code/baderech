/* בדרך · קישורי אינסטגרם נפתחים באפליקציה בטלפון
   אנדרואיד: קישור intent עם חזרה לדפדפן אם האפליקציה לא מותקנת.
   אייפון: instagram://, ואם אחרי רגע הדף עדיין פה, פותחים את האתר.
   במחשב, או כשכבר בתוך הדפדפן של אינסטגרם, הקישור עובד כרגיל. */
(function(){
  var ua=navigator.userAgent||'';
  var isAndroid=/Android/i.test(ua);
  var isIOS=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(!(isAndroid||isIOS)||/Instagram/i.test(ua)) return;

  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="instagram.com/"]');
    if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey) return;
    var m=a.href.match(/instagram\.com\/([A-Za-z0-9._]+)/);
    if(!m) return;
    var user=m[1], web='https://www.instagram.com/'+user+'/';
    e.preventDefault();

    if(isAndroid){
      location.href='intent://instagram.com/_u/'+user+'/#Intent;package=com.instagram.android;scheme=https;S.browser_fallback_url='+encodeURIComponent(web)+';end';
      return;
    }
    var t=setTimeout(function(){ if(!document.hidden) location.href=web; },1200);
    function cancel(){ clearTimeout(t); }
    document.addEventListener('visibilitychange',function(){ if(document.hidden) cancel(); },{once:true});
    window.addEventListener('pagehide',cancel,{once:true});
    location.href='instagram://user?username='+user;
  });
})();

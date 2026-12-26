/* telefon menüsü */
(function(){
  var d=document,h=d.documentElement,dg=d.querySelector('.menu-dugme'),pn=d.getElementById('mobil-menu'),pr=d.querySelector('.mobil-perde');
  if(!dg||!pn)return;
  function ayar(ac){h.classList.toggle('menu-acik',ac);dg.setAttribute('aria-expanded',ac?'true':'false');dg.setAttribute('aria-label',ac?'Menüyü kapat':'Menüyü aç')}
  dg.addEventListener('click',function(){ayar(!h.classList.contains('menu-acik'))});
  if(pr)pr.addEventListener('click',function(){ayar(false)});
  pn.addEventListener('click',function(e){if(e.target.closest('a'))ayar(false)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('menu-acik')){ayar(false);dg.focus()}});
  window.addEventListener('resize',function(){if(window.innerWidth>760)ayar(false)});
})();
/* umutyanardag.com hareket katmanı. İçerik HTML'de hazırdır; bu betik yalnızca görünüm ekler.
   JS yoksa, IntersectionObserver yoksa ya da "hareketi azalt" açıksa hiçbir şey gizlenmez. */
(function(){
  var d=document,w=window;
  if(!('IntersectionObserver' in w)||(w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  var Q=function(s,k){return Array.prototype.slice.call((k||d).querySelectorAll(s))};
  var B='section:not(.hero):not(.ic-bas) ';
  var gruplar=[
    ['bas',B+'h2'],
    ['yazi',B+'.prose>p,'+B+'.prose>h3,'+B+'.prose>ul:not(.sert),'+B+'.prose>ol,'+B+'.prose>.not,'+B+'.ikili>div>*'],
    ['gor',B+'figure.gorsel,'+B+'.kaydir,.harita'],
    ['kart',B+'.sert>li,'+B+'.yorumlar>*,'+B+'.fiyat>div,'+B+'.ilgili>li,'+B+'.kartlar>li,'+B+'details'],
    ['kutu',B+'.cta']
  ];
  var vh=w.innerHeight,hedef=[],dots=d.querySelector('.brand .dots');
  gruplar.forEach(function(g){Q(g[1]).forEach(function(e){
    if(e.hrT||e.closest('.cta')&&g[0]!=='kutu')return;
    var r=e.getBoundingClientRect();
    if(r.top<vh*.95)return;                       /* ilk ekranda olan öğeye dokunma */
    e.hrT=g[0];e.classList.add('hr-g','hr-'+g[0]);
    if(g[0]==='gor'){var ik=e.closest('.ikili');if(ik)e.classList.add(ik.classList.contains('ters')?'hr-sol':'hr-sag')}
    hedef.push(e);
  })});
  function hop(){if(!dots)return;dots.classList.remove('hr-hop');void dots.offsetWidth;dots.classList.add('hr-hop')}
  var io=new IntersectionObserver(function(es){
    var i=0;es.forEach(function(x){
      if(!x.isIntersecting)return;var e=x.target;io.unobserve(e);
      var gec=e.hrT==='kart'?Math.min(i++*85,510):(e.hrT==='yazi'?Math.min(i++*40,160):0);
      e.style.transitionDelay=gec+'ms';e.classList.add('hr-in');
      if(e.hrT==='bas')hop();
      if(e.hrT==='kutu')konfeti(e);
      setTimeout(function(){e.classList.remove('hr-g','hr-in','hr-'+e.hrT,'hr-sol','hr-sag');e.style.transitionDelay=''},gec+1300);
    });
  },{threshold:.12,rootMargin:'0px 0px -5% 0px'});
  hedef.forEach(function(e){io.observe(e)});

  /* dört renkli çizgiler: her göründüğünde baştan çizilir */
  var ciz=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){ciz.unobserve(x.target);x.target.classList.add('hr-cz')}})},{threshold:.7});
  Q(B+'h2').forEach(function(e){if(e.closest('.cta'))return;e.classList.add('hr-c');ciz.observe(e)});
  var slayt=d.querySelector('.hero-slayt');
  if(slayt){slayt.classList.add('hr-s');var sio=new IntersectionObserver(function(es){es.forEach(function(x){x.target.classList.toggle('hr-aktif',x.isIntersecting)})},{root:slayt,threshold:.6});Q('.sl',slayt).forEach(function(e){sio.observe(e)})}

  /* sayılar: görünür olunca 0'dan değerine sayar (HTML'deki değer aynen korunur) */
  var say=new IntersectionObserver(function(es){es.forEach(function(x){
    if(!x.isIntersecting)return;var e=x.target;say.unobserve(e);
    var son=e.textContent,m=son.match(/^(\D*)(\d[\d.]*)(.*)$/);if(!m)return;
    var n=parseInt(m[2].replace(/\./g,''),10),t0=null,sure=1100;if(!n)return;
    function kare(t){if(!t0)t0=t;var p=Math.min((t-t0)/sure,1),k=1-Math.pow(1-p,3);
      e.textContent=p<1?m[1]+Math.round(n*k).toLocaleString('tr-TR')+m[3]:son;if(p<1)requestAnimationFrame(kare)}
    requestAnimationFrame(kare);
  })},{threshold:.6});
  Q('.stats b').forEach(function(e){say.observe(e)});   /* fiyatlarda sayma efekti yok (kullanıcı isteği 2026-12-16: pahalı izlenimi veriyor) */

  /* üstte Google renkli ilerleme çizgisi */
  var bar=d.createElement('div');bar.className='hr-ilerleme';bar.setAttribute('aria-hidden','true');d.body.appendChild(bar);
  var bekle=false;function ilerle(){bekle=false;var h=d.documentElement.scrollHeight-w.innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(w.scrollY/h,1):0)+')'}
  w.addEventListener('scroll',function(){if(!bekle){bekle=true;requestAnimationFrame(ilerle)}},{passive:true});ilerle();

  /* kapanış kutusu: Google renkli konfeti (bir kez) */
  function konfeti(kutu){
    var k=d.createElement('span');k.className='hr-konfeti';k.setAttribute('aria-hidden','true');
    var renk=['#4285f4','#ea4335','#fbbc05','#34a853'];
    for(var i=0;i<30;i++){var p=d.createElement('i'),a=Math.random()*Math.PI*2,u=90+Math.random()*190;
      p.style.cssText='background:'+renk[i%4]+';--x:'+Math.round(Math.cos(a)*u)+'px;--y:'+Math.round(Math.sin(a)*u-70)+'px;--r:'+Math.round(Math.random()*540-270)+'deg;animation-delay:'+(350+Math.random()*180)+'ms;'+(i%3?'':'border-radius:2px;');
      k.appendChild(p)}
    kutu.classList.add('hr-kutu-ana');kutu.appendChild(k);setTimeout(function(){k.remove()},2600);
  }

  /* fare olan cihazlarda: kartlar fareye doğru eğilir, kapanış kutusunda ışık fareyi izler */
  if(w.matchMedia('(hover:hover) and (pointer:fine)').matches){
    Q('.fiyat>div,.sert a,.yorumlar>*').forEach(function(e){
      e.addEventListener('pointermove',function(o){if(e.classList.contains('hr-g'))return;var r=e.getBoundingClientRect(),x=(o.clientX-r.left)/r.width-.5,y=(o.clientY-r.top)/r.height-.5;
        e.style.transition='transform .12s';e.style.transform='perspective(900px) rotateX('+(-y*7).toFixed(2)+'deg) rotateY('+(x*7).toFixed(2)+'deg) translateY(-4px)'});
      e.addEventListener('pointerleave',function(){e.style.transition='transform .5s';e.style.transform=''});
    });
    Q('.cta').forEach(function(e){e.classList.add('hr-isik');e.addEventListener('pointermove',function(o){var r=e.getBoundingClientRect();e.style.setProperty('--mx',(o.clientX-r.left)+'px');e.style.setProperty('--my',(o.clientY-r.top)+'px')})});
  }
})();
/* WhatsApp hazır mesajı (2026-12-14, 2026-12-26 yenilendi): ziyaretçinin hangi sayfadan yazdığını TEK düz cümlede söyler.
   Bağlantının kendi mesajında kaynak zaten yazıyorsa ("web sitenizden ulaşıyorum", "… yazınızı okudum") ikinci kez eklenmez. */
(function(){
  var SITE='umutyanardag.com', NO='905303158752';
  function kaynak(blog){
    var p=location.pathname.replace(/\/+$/,'')||'/';
    if(p==='/') return SITE+' sitenizden ulaşıyorum';
    if(p==='/blog') return SITE+' blog sayfanızdan ulaşıyorum';
    var h=document.querySelector('h1'), t=((h&&h.textContent)||document.title||p).replace(/\s+/g,' ').trim();
    if(t.length>90) t=t.slice(0,87).trim()+'…';
    t=t.replace(/[“"]([^”"]*)[”"]/g,'‘$1’');
    return blog ? SITE+'’da “'+t+'” yazınızı okudum' : SITE+'’daki “'+t+'” sayfanızdan ulaşıyorum';
  }
  function mesaj(eski){
    var blog=/^\/blog\/./.test(location.pathname),
        s=eski.match(/^\s*merhaba(?:lar)?(\s+(?:umut bey|web4medya))?\s*[,.!]?\s*/i),
        selam='Merhaba'+(s&&s[1]?s[1]:'')+', ',
        ek=eski.slice(s?s[0].length:0).replace(/^web sitenizden ulaşıyorum(\s+ve)?[\s,.]*/i,'');
    if(blog) ek=ek.replace(/^["“].*?["”]\s+yazınızı okudum(\s+ve)?[\s,.]*/i,'');
    ek=ek.trim()||'bilgi almak istiyorum';
    if(ek.indexOf('\n')<0&&!/[.!?…]$/.test(ek)) ek+='.';
    selam=selam.replace(/ web4medya,/i,',');   /* kaynak cümlesinde site adı zaten geçiyor */
    if(/^[^.!?\n]*almak istiyorum\.$/.test(ek)&&ek.indexOf(' ve ')<0) return selam+kaynak(blog)+' ve '+ek;
    return selam+kaynak(blog)+'. '+ek.charAt(0).toLocaleUpperCase('tr')+ek.slice(1);
  }
  function isle(a){
    if(!a||a.getAttribute('data-wa-kaynak')) return;
    var h=a.getAttribute('href')||''; if(h.indexOf(NO)<0) return;
    var m=h.match(/[?&]text=([^&#]*)/), eski='';
    if(m){ try{ eski=decodeURIComponent(m[1].replace(/\+/g,' ')); }catch(e){ eski=''; } }
    var yeni='text='+encodeURIComponent(mesaj(eski));
    h = m ? h.replace(/([?&])text=[^&#]*/, function(x,b){ return b+yeni; }) : h+(h.indexOf('?')<0?'?':'&')+yeni;
    a.setAttribute('href',h); a.setAttribute('data-wa-kaynak','1');
  }
  var SEC='a[href*="wa.me/"],a[href*="api.whatsapp.com/"]';
  function tara(){ var l=document.querySelectorAll(SEC); for(var i=0;i<l.length;i++) isle(l[i]); }
  function tik(e){ var a=e.target&&e.target.closest?e.target.closest(SEC):null; if(a) isle(a); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',tara); else tara();
  window.addEventListener('load',tara);
  ['pointerdown','touchstart','mousedown','click','auxclick','contextmenu','focusin'].forEach(function(t){ document.addEventListener(t,tik,true); });
})();

/* Sohbet düğmesindeki "Google" rozeti: sayfa kaydırıldıkça Google renkleriyle dolar, sayfa sonunda tam renkli olur */
(function(){var e=document.querySelector(".g-roz");if(!e)return;var d=document.documentElement,bek=false;function ciz(){bek=false;var m=d.scrollHeight-innerHeight,y=window.scrollY||d.scrollTop,p=m>0?Math.min(1,Math.max(0,y/m)):0;e.style.setProperty("--p",(p*100).toFixed(2)+"%");e.classList.toggle("tam",p>.995)}function iste(){if(!bek){bek=true;requestAnimationFrame(ciz)}}addEventListener("scroll",iste,{passive:true});addEventListener("resize",iste);addEventListener("load",iste);ciz()})();

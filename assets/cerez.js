/* umutyanardag.com çerez tercihleri (2026-12-15)
   Tercih localStorage'da "uy-cerez" adıyla durur: {"k":1,"h":1,"t":"2026-12-15"}
   k: sahte tıklama koruması ve ölçüm · h: Google Haritalar. Kayıt yoksa ikisi de açıktır.
   Sahte tıklama betiğinin yüklenip yüklenmeyeceğine sayfa başındaki küçük betik karar verir;
   bu dosya paneli, haritayı ve kapatılan izlemenin kimliklerini silmeyi yönetir. */
(function(){
'use strict';
var d=document,AD='uy-cerez',p=null;
function oku(){var o={k:1,h:1,t:''};try{var j=JSON.parse(localStorage.getItem(AD)||'null');if(j&&typeof j==='object'){o.k=j.k?1:0;o.h=j.h?1:0;o.t=String(j.t||'')}}catch(e){}return o}
var ilk=oku();

/* izleme kapatılınca tarayıcıda kalan kimlikler silinir */
function sil(){
  try{localStorage.removeItem('w4t_v');localStorage.removeItem('_gcl_ls')}catch(e){}
  try{['w4t_s','w4t_pv','w4t_fp'].forEach(function(a){sessionStorage.removeItem(a)})}catch(e){}
  try{
    var alan=location.hostname,ust=alan.split('.').slice(-2).join('.'),
        adlar=d.cookie.split(';').map(function(c){return c.split('=')[0].trim()}).filter(function(a){return a==='w4t_v'||/^_(ga|gid|gat|gcl)/.test(a)});
    adlar.forEach(function(a){['',';domain='+alan,';domain=.'+alan,';domain=.'+ust].forEach(function(e){d.cookie=a+'=;path=/;max-age=0'+e})});
  }catch(e){}
}
function kaydet(k,h){
  try{localStorage.setItem(AD,JSON.stringify({k:k,h:h,t:new Date().toISOString().slice(0,10)}))}catch(e){}
  if(!k)sil();
}
if(!ilk.k)sil();

/* iletişim sayfasındaki harita yalnızca izin varsa Google'dan yüklenir */
[].forEach.call(d.querySelectorAll('iframe[data-cerez-src]'),function(f){
  if(ilk.h){f.src=f.getAttribute('data-cerez-src');f.removeAttribute('data-cerez-src');return}
  var n=d.createElement('p');n.style.cssText='margin:0;padding:18px 20px;border-radius:20px;background:#f0f4f9;font-size:15px;line-height:1.5';
  n.appendChild(d.createTextNode('Google Haritalar, çerez tercihiniz nedeniyle kapalı. '));
  var a=d.createElement('a');a.href='/cerez-politikasi/#tercihler';a.className='cerez-ac';a.textContent='Çerez tercihlerini aç';n.appendChild(a);
  f.parentNode.replaceChild(n,f);
});

/* çerez politikası sayfasında o anki tercih yazıyla gösterilir */
function durum(){var o=oku();[].forEach.call(d.querySelectorAll('[data-cerez-durum]'),function(e){
  e.textContent='Şu anki tercihiniz: sahte tıklama koruması ve ölçüm '+(o.k?'açık':'kapalı')+', Google Haritalar '+(o.h?'açık':'kapalı')+(o.t?' (kayıt tarihi: '+o.t.split('-').reverse().join('.')+').':' (henüz bir seçim yapmadınız, varsayılan ayar).')})}
durum();

var CSS='dialog.cz{box-sizing:border-box;position:fixed;inset:0;width:min(520px,calc(100vw - 24px));max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);margin:auto;padding:22px 22px 18px;border:0;border-radius:24px;background:#fff;color:#1f1f1f;font-size:15.5px;line-height:1.5;text-align:left;overflow:auto;overscroll-behavior:contain;box-shadow:0 24px 60px -20px rgba(32,33,36,.5)}'
+'dialog.cz::backdrop{background:rgba(32,33,36,.5)}'
+'html:has(dialog.cz[open]){overflow:hidden}'
+'dialog.cz .cz-b{display:block;margin:0 44px 8px 0;font-size:22px;font-weight:500;line-height:1.25}'
+'dialog.cz .cz-a{margin:0 0 14px;font-size:14.5px;color:#444746;max-width:none}'
+'dialog.cz a{color:#0b57d0}'
+'dialog.cz .cz-x{position:absolute;top:12px;right:12px;width:40px;height:40px;padding:0;border:0;border-radius:50%;background:#edf2fa;color:#1f1f1f;font:400 24px/1 system-ui;cursor:pointer}'
+'dialog.cz .cz-s{display:flex;align-items:center;gap:16px;padding:14px 0;border-top:1px solid #e1e5ea;cursor:default}'
+'dialog.cz label.cz-s{cursor:pointer}'
+'dialog.cz .cz-s>span:first-child{flex:1;min-width:0}'
+'dialog.cz .cz-s b{display:block;font-weight:500;font-size:16px}'
+'dialog.cz .cz-s small{display:block;margin-top:4px;font-size:13.5px;line-height:1.5;color:#5f6368}'
+'dialog.cz .cz-hep{flex:none;font-size:13px;font-weight:500;color:#188038;white-space:nowrap}'
+'dialog.cz input{-webkit-appearance:none;appearance:none;flex:none;position:relative;width:46px;height:28px;margin:0;border:0;border-radius:999px;background:#8e918f;cursor:pointer;transition:background .15s}'
+'dialog.cz input::before{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .15s}'
+'dialog.cz input:checked{background:#0b57d0}'
+'dialog.cz input:checked::before{transform:translateX(18px)}'
+'dialog.cz .cz-d{display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end;padding-top:16px;border-top:1px solid #e1e5ea}'
+'dialog.cz .cz-d button{flex:1 1 180px;min-height:46px;padding:10px 18px;border-radius:999px;border:1px solid #0b57d0;font:inherit;font-size:15px;font-weight:500;cursor:pointer}'
+'dialog.cz .cz-red{background:#fff;color:#0b57d0}'
+'dialog.cz .cz-kay{background:#0b57d0;color:#fff}'
+'dialog.cz button:focus-visible,dialog.cz input:focus-visible,dialog.cz a:focus-visible{outline:3px solid #1a73e8;outline-offset:2px}'
+'@media (prefers-reduced-motion:reduce){dialog.cz input,dialog.cz input::before{transition:none}}';

function kur(){
  if(p)return p;
  var st=d.createElement('style');st.textContent=CSS;d.head.appendChild(st);
  p=d.createElement('dialog');p.className='cz';p.setAttribute('aria-labelledby','cz-b');
  p.innerHTML='<button type="button" class="cz-x" aria-label="Kapat">×</button>'
  +'<strong class="cz-b" id="cz-b">Çerez Tercihleri</strong>'
  +'<p class="cz-a">Zorunlu olanlar dışındaki kullanımları buradan açıp kapatabilirsiniz. Ayrıntılar <a href="/cerez-politikasi/">çerez politikasında</a> ve <a href="/gizlilik-politikasi/">gizlilik politikasında</a>.</p>'
  +'<div class="cz-s"><span><b>Zorunlu</b><small>Çerez tercihinizin kaydı ve sohbet kutusunun oturum bilgisi. Kimliğinizi içermez, kapatılamaz.</small></span><span class="cz-hep">Her zaman açık</span></div>'
  +'<label class="cz-s"><span><b>Sahte tıklama koruması ve ölçüm</b><small>Reklamlarıma gelen sahte tıklamaları ayırt etmek için Web4Medya paneli ziyaretinizi kaydeder: rastgele bir ziyaretçi kimliği (1 yıllık çerez), IP adresi, cihaz bilgileri ve sayfadaki etkileşim. Reklam ölçümü ve yeniden pazarlama için kullandığım Google etiketi de bu izinle yüklenir.</small></span><input type="checkbox" id="cz-k" role="switch"></label>'
  +'<label class="cz-s"><span><b>Google Haritalar</b><small>İletişim sayfasındaki harita Google’dan yüklenir; Google bu sırada kendi çerezlerini kullanabilir.</small></span><input type="checkbox" id="cz-h" role="switch"></label>'
  +'<div class="cz-d"><button type="button" class="cz-red">Yalnızca zorunlular</button><button type="button" class="cz-kay">Seçimimi kaydet</button></div>';
  d.body.appendChild(p);
  var k=p.querySelector('#cz-k'),h=p.querySelector('#cz-h');
  function bitir(a,b){kaydet(a,b);p.close();durum();if(a!==ilk.k||b!==ilk.h)location.reload()}
  p.querySelector('.cz-x').addEventListener('click',function(){p.close()});
  p.querySelector('.cz-red').addEventListener('click',function(){bitir(0,0)});
  p.querySelector('.cz-kay').addEventListener('click',function(){bitir(k.checked?1:0,h.checked?1:0)});
  p.addEventListener('click',function(e){if(e.target===p)p.close()});
  return p;
}
function ac(){var x=kur(),o=oku();x.querySelector('#cz-k').checked=!!o.k;x.querySelector('#cz-h').checked=!!o.h;if(!x.open)x.showModal()}
d.addEventListener('click',function(e){
  var a=e.target&&e.target.closest?e.target.closest('.cerez-ac'):null;
  if(!a||!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal)return;
  e.preventDefault();ac();
});
})();

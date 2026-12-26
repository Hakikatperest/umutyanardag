/* umutyanardag.com Google Ads dönüşümleri: WhatsApp ve arama düğmesi tıklamaları.
   Etiketler Google Ads'teki dönüşüm işleminden gelir. Etiket boşsa ya da ziyaretçi ölçümü kapattıysa hiçbir şey gönderilmez.
   Yüzen "Reklam Uzmanı" düğmesi yalnızca sohbet kutusunu açar, bu yüzden sayılmaz; kutudaki "Görüşme başlat" sayılır.
   user_data boş gönderilir: yoksa Google sayfada yazan site e-postasını ziyaretçinin e-postası sanıp dönüşüme ekliyor. */
(function(){
'use strict';
var HESAP='AW-18658546378',ETIKET={whatsapp:'NtNVCIjzvdUdEMqli8FF',arama:'mDA0CK6_x9UdEMqli8FF'},son={};
function say(e){
  var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
  if(!a||e.defaultPrevented||(e.type==='auxclick'&&e.button!==1))return;
  var h=a.getAttribute('href'),t=/^tel:/i.test(h)?'arama':/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(h)?'whatsapp':'',z=Date.now();
  if(!t||!ETIKET[t]||typeof window.gtag!=='function'||z-(son[t]||0)<3000)return;
  son[t]=z;
  window.gtag('event','conversion',{send_to:HESAP+'/'+ETIKET[t],transport_type:'beacon',user_data:{}});
}
document.addEventListener('click',say);document.addEventListener('auxclick',say);
})();

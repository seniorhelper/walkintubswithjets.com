(function(){
  var y=document.getElementById('yr'); if(y) y.textContent=new Date().getFullYear();
  var nav=document.querySelector('.gnav'), btn=document.querySelector('.gnav-btn');
  if(nav&&btn){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');});}
  var tops=[].slice.call(document.querySelectorAll('.gn-top'));
  function shut(x){tops.forEach(function(t){if(t!==x)t.setAttribute('aria-expanded','false');});}
  tops.forEach(function(t){t.addEventListener('click',function(){var o=t.getAttribute('aria-expanded')==='true';shut(t);t.setAttribute('aria-expanded',o?'false':'true');});});
  if(tops.length){
    document.addEventListener('click',function(e){if(!e.target.closest('.gn-grp'))shut();});
    nav.addEventListener('focusout',function(e){if(e.relatedTarget&&!nav.contains(e.relatedTarget))shut();});
    document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var t=document.querySelector('.gn-top[aria-expanded=true]');if(t){shut();t.focus();}else if(nav.classList.contains('open')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus();}});
  }
  document.querySelectorAll('[data-print]').forEach(function(b){b.addEventListener('click',function(){window.print();});});
})();
// Shared number helpers for the calculators
window.WTJ={
  num:function(id){var el=document.getElementById(id);if(!el)return NaN;var v=parseFloat(String(el.value).replace(/[^0-9.\-]/g,''));return v;},
  money:function(v){if(!isFinite(v))return '—';return v<1?('$'+v.toFixed(2)):('$'+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}));},
  fx:function(v,d){if(!isFinite(v))return '—';return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
};

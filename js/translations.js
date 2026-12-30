// EN / HI / MR language switcher — persists choice, keeps user on current page
(function(){
  var els=[].slice.call(document.querySelectorAll('[data-i18n]'));
  els.forEach(function(el){el.dataset.original=el.textContent;});
  var btns=[].slice.call(document.querySelectorAll('.lang-switch button'));
  function setLang(lang){
    var dict=(window.I18N&&window.I18N[lang])||{};
    els.forEach(function(el){
      var key=el.dataset.i18n;
      el.textContent=(lang!=='en'&&dict[key])?dict[key]:el.dataset.original;
    });
    document.documentElement.lang=lang;
    btns.forEach(function(b){b.classList.toggle('active',b.dataset.lang===lang);});
    try{localStorage.setItem('apds-lang',lang);}catch(e){}
  }
  btns.forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang);});});
  var saved='en';
  try{saved=localStorage.getItem('apds-lang')||'en';}catch(e){}
  if(['en','hi','mr'].indexOf(saved)>-1&&saved!=='en')setLang(saved);
})();

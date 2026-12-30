// Full-screen lightbox for [data-lightbox] images
(function(){
  var box=document.getElementById('lightbox');if(!box)return;
  var img=box.querySelector('img'),cap=box.querySelector('.lb-caption');
  var items=[].slice.call(document.querySelectorAll('[data-lightbox]')),idx=0;
  function show(i){
    idx=(i+items.length)%items.length;
    img.src=items[idx].src;img.alt=items[idx].alt;cap.textContent=items[idx].alt;
    box.hidden=false;document.body.style.overflow='hidden';
    box.querySelector('.lb-close').focus();
  }
  function close(){box.hidden=true;document.body.style.overflow='';img.src='';}
  items.forEach(function(el,i){el.addEventListener('click',function(){show(i);});});
  box.querySelector('.lb-close').addEventListener('click',close);
  box.querySelector('.lb-prev').addEventListener('click',function(){show(idx-1);});
  box.querySelector('.lb-next').addEventListener('click',function(){show(idx+1);});
  box.addEventListener('click',function(e){if(e.target===box)close();});
  document.addEventListener('keydown',function(e){
    if(box.hidden)return;
    if(e.key==='Escape')close();
    if(e.key==='ArrowLeft')show(idx-1);
    if(e.key==='ArrowRight')show(idx+1);
  });
})();

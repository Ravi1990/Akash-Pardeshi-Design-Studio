// Project category filtering (supports ?filter= deep links)
(function(){
  var btns=[].slice.call(document.querySelectorAll('.filter-btn'));
  if(!btns.length)return;
  var cards=[].slice.call(document.querySelectorAll('.project-card'));
  var empty=document.getElementById('emptyNote');
  function apply(f){
    btns.forEach(function(b){b.classList.toggle('active',b.dataset.filter===f);});
    var visible=0;
    cards.forEach(function(c){
      var show=f==='all'||c.dataset.category===f;
      c.style.display=show?'':'none';if(show)visible++;
    });
    if(empty)empty.hidden=visible>0;
  }
  btns.forEach(function(b){b.addEventListener('click',function(){apply(b.dataset.filter);});});
  var q=new URLSearchParams(location.search).get('filter');
  if(q&&btns.some(function(b){return b.dataset.filter===q;}))apply(q);
})();

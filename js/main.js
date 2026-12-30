// Reveal-on-scroll, footer year, enquiry form (WhatsApp / email fallback — static site, no server)
(function(){
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}});
    },{threshold:.12});
    els.forEach(function(el){io.observe(el);});
  }else{els.forEach(function(el){el.classList.add('visible');});}

  var form=document.getElementById('enquiryForm');if(!form)return;
  var err=document.getElementById('formError');
  function collect(){
    var d={};
    ['name','phone','email','location','type','message','preferred'].forEach(function(k){
      var el=form.elements[k];d[k]=el?el.value.trim():'';
    });
    if(!d.name||!d.phone||!d.message){
      err.textContent='Please fill your name, phone and a short project description.';
      err.hidden=false;return null;
    }
    if(d.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)){
      err.textContent='Please enter a valid email address.';err.hidden=false;return null;
    }
    err.hidden=true;return d;
  }
  function text(d){
    return 'Hello Akash Pardeshi Design Studio,\n\nName: '+d.name+'\nPhone: '+d.phone+
      (d.email?'\nEmail: '+d.email:'')+(d.location?'\nProject location: '+d.location:'')+
      '\nProject type: '+d.type+'\nPreferred contact: '+d.preferred+'\n\n'+d.message;
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();var d=collect();if(!d)return;
    window.open('https://wa.me/918888856247?text='+encodeURIComponent(text(d)),'_blank','noopener');
  });
  var mailBtn=document.getElementById('sendEmail');
  if(mailBtn)mailBtn.addEventListener('click',function(){
    var d=collect();if(!d)return;
    location.href='mailto:akashdesigns.co@gmail.com?subject='+
      encodeURIComponent('Project enquiry — '+d.type+' ('+d.name+')')+
      '&body='+encodeURIComponent(text(d));
  });
})();

(function(){
  const nav=document.querySelector('.nav');
  const toggle=document.querySelector('.menu-toggle');
  if(!nav) return;
  const links=[['index.html','Home'],['services.html','Services'],['work.html','Our Work'],['process.html','Process'],['about.html','About'],['faq.html','FAQ'],['contact.html','Contact']];
  links.forEach(([href,label])=>{if(!nav.querySelector('a[href="'+href+'"]')){const a=document.createElement('a');a.href=href;a.textContent=label;nav.appendChild(a)}});
  if(toggle){toggle.addEventListener('click',()=>nav.classList.toggle('is-open'));}
  const style=document.createElement('style');
  style.textContent='@media(max-width:800px){.nav.is-open{display:flex!important;position:absolute;top:76px;left:0;right:0;margin:0;padding:22px 9vw;background:var(--paper);flex-direction:column;gap:15px;border-bottom:1px solid #d8d5cf;z-index:10}.nav.is-open a{display:block}}';
  document.head.appendChild(style);
})();

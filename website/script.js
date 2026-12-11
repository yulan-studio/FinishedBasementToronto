const nav=document.querySelector('.nav');if(nav&&!nav.querySelector('a[href="index.html"]')){const home=document.createElement('a');home.href='index.html';home.textContent='Home';nav.prepend(home)}
document.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const b=e.target.querySelector('button');b.textContent='Thank you — we’ll be in touch';b.disabled=true});

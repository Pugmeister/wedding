const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.r').forEach(el=>io.observe(el));
document.querySelectorAll('h1 .a,h1 .amp,h1 .b').forEach((el,k)=>{const t=el.textContent;el.textContent='';[...t].forEach((c,i)=>{const s=document.createElement('i');s.className='ch';s.setAttribute('aria-hidden','true');s.style.setProperty('--i',i+k*6);s.textContent=c;el.appendChild(s)})});

const p=document.getElementById('p');
addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;p.style.width=(m>0?scrollY/m*100:0)+'%'},{passive:true});

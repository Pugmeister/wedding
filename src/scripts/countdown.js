const T=new Date('2027-02-02T12:30:00+03:00'),cn=[...document.querySelectorAll('.cds [data-u]')];
const W={d:['день','дня','дней'],h:['час','часа','часов'],m:['минута','минуты','минут'],s:['секунда','секунды','секунд']};
const f=(n,w)=>{const a=n%100,b=n%10;return a>10&&a<20?w[2]:b==1?w[0]:b>1&&b<5?w[1]:w[2]};
const tick=()=>{const l=Math.max(0,Math.floor((T-Date.now())/1000)),v={d:Math.floor(l/86400),h:Math.floor(l%86400/3600),m:Math.floor(l%3600/60),s:l%60};cn.forEach(el=>{const u=el.dataset.u;el.querySelector('b').textContent=String(v[u]).padStart(u=='d'?1:2,'0');el.querySelector('span').textContent=f(v[u],W[u])})};
tick();setInterval(tick,1000);
if(matchMedia('(prefers-reduced-motion:reduce)').matches){const k=document.querySelector('.ck svg');k&&k.pauseAnimations&&k.pauseAnimations()}

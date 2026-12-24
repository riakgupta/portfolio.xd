(() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const meter=document.createElement('div');meter.className='scroll-meter';meter.setAttribute('aria-hidden','true');document.body.append(meter);
  const sections=[...document.querySelectorAll('.case-block[id]')];
  const chapters=[...document.querySelectorAll('.case-nav a')];
  const homeLinks=[...document.querySelectorAll('.folio-home .navlinks a')];
  let queued=false;
  function onScroll(){
    queued=false;
    const total=document.documentElement.scrollHeight-innerHeight;
    meter.style.transform='scaleX('+Math.min(1,Math.max(0,total>0?scrollY/total:0))+')';
    if(sections.length){
      let id=sections[0].id; for(const s of sections){if(s.getBoundingClientRect().top<=190)id=s.id;}
      chapters.forEach(a=>{const active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
    }
    if(homeLinks.length){
      let current='';for(const a of homeLinks){const target=document.querySelector(a.hash);if(target&&target.getBoundingClientRect().top<innerHeight*.4)current=a.hash;}
      homeLinks.forEach(a=>a.classList.toggle('active',a.hash===current));
    }
  }
  addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener('resize',onScroll);onScroll();
  document.querySelectorAll('.case-block').forEach(e=>e.classList.add('reveal'));
  if(!reduced&&'IntersectionObserver' in window){
    document.documentElement.classList.add('motion-ready');
    const obs=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('is-visible');obs.unobserve(e.target);}}},{threshold:.06,rootMargin:'0px 0px -15px 0px'});
    for(const el of document.querySelectorAll('.reveal'))obs.observe(el);
  }
  function showTarget(){
    if(!location.hash)return;
    const e=document.getElementById(location.hash.slice(1));
    if(e){e.classList.add('is-visible');e.querySelectorAll('.reveal').forEach(x=>x.classList.add('is-visible'));}
  }
  addEventListener('hashchange',showTarget);showTarget();
  const filters=[...document.querySelectorAll('.filter-btn')],cards=[...document.querySelectorAll('.folio-card')];
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    filters.forEach(b=>{const selected=b===btn;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));});
    let count=0;
    cards.forEach(card=>{const show=btn.dataset.filter==='all'||card.dataset.category.split(' ').includes(btn.dataset.filter);card.hidden=!show;if(show){count++;card.classList.add('is-visible');if(!reduced&&card.animate) card.animate([{opacity:.25,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:'ease-out'});}});
    document.querySelector('.filter-status').textContent=count+' project'+(count===1?'':'s')+' shown';
  }));
  const dialog=document.querySelector('#lightbox');
  if(dialog){
    const full=dialog.querySelector('img'),body=dialog.querySelector('.dialogbody'),label=dialog.querySelector('#dialoglabel');
    document.querySelectorAll('.zoom').forEach(button=>button.addEventListener('click',()=>{const img=button.querySelector('img');full.src=img.src;full.alt=img.alt;label.textContent=img.alt;body.classList.toggle('tall-view',img.naturalHeight>img.naturalWidth*2);dialog.showModal();dialog.scrollTop=0;}));
    dialog.querySelector('#close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  }
})();

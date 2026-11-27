document.querySelectorAll('.gallery').forEach(gallery=>{
  const group=gallery.dataset.gallery, buttons=[...gallery.querySelectorAll('[data-page]')];
  const image=gallery.querySelector('[data-image]'), enlarged=gallery.querySelector('[data-large-link]');
  const pageLabel=gallery.querySelector('[data-page-count]'), title=gallery.querySelector('[data-run-title]');
  const pdfLink=gallery.querySelector('[data-current-pdf]'), pdf=gallery.dataset.pdf;
  let current=1;
  function choose(page){
    current=Math.max(1,Math.min(5,page));
    buttons.forEach(b=>{const on=Number(b.dataset.page)===current;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
    const src='assets/previews/'+group+'/page-'+String(current).padStart(2,'0')+'.png';
    image.src=src;image.alt=group+' scientific figure for '+current+'di run';
    enlarged.href=src;pdfLink.href=pdf+'#page='+current;
    title.innerHTML=current+'d<sub>i0</sub> · '+({early:'early profiles',late:'late profiles',changes:'percentage changes'}[group]);
    pageLabel.textContent='Run '+current+' / 5';
  }
  buttons.forEach(b=>b.addEventListener('click',()=>choose(Number(b.dataset.page))));
  gallery.querySelector('[data-prev]').addEventListener('click',()=>choose(current-1));
  gallery.querySelector('[data-next]').addEventListener('click',()=>choose(current+1));
  choose(1);
});
const links=[...document.querySelectorAll('.topbar nav a')], sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
    if(!visible.length)return;
    const id='#'+visible[0].target.id;
    links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')===id));
  },{rootMargin:'-20% 0px -65% 0px',threshold:[0,.2,.6]});
  sections.forEach(s=>observer.observe(s));
}

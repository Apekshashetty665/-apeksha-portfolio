const starfield=document.getElementById('starfield');
for(let i=0;i<95;i++){const s=document.createElement('span');s.className='star';s.textContent=i%7===0?'✦':'·';s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.animationDelay=(Math.random()*3)+'s';s.style.fontSize=(7+Math.random()*10)+'px';starfield.appendChild(s)}
document.getElementById('year').textContent=new Date().getFullYear();

const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible','in-view');revealObserver.unobserve(entry.target)}})},{threshold:.14});
document.querySelectorAll('.reveal,.skill-card').forEach(el=>revealObserver.observe(el));

const navLinks=[...document.querySelectorAll('.nav-item')];
const sections=['home','about','skills','projects','certifications','achievements','contact'].map(id=>document.getElementById(id));
const activeObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id))}})},{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(section=>section&&activeObserver.observe(section));

const modal=document.getElementById('modal');
const modalTitle=document.getElementById('modal-title');
const modalCopy=document.getElementById('modal-copy');
const modalTech=document.getElementById('modal-tech');
const projectData={
 sales:{title:'Sales Data Analysis & Business Intelligence Dashboard',copy:'Analysed 9,994 retail sales records with Python, Pandas, NumPy and SQL. Identified patterns across sales, profit, customers, products, regions and discounts, including profit pressure at discount levels of 30% and above. Presented findings in an interactive Excel dashboard with KPI cards, PivotTables, PivotCharts, monthly trends and slicers.',tech:'PYTHON · SQL · PANDAS · NUMPY · EXCEL'},
 urds:{title:'Unified Ransomware Detection & Recovery System',copy:'A collaborative project focused on machine-learning-based ransomware detection. As Endpoint Security Specialist, contributed to processing system activity logs, extracting behavioural features and supporting an XGBoost classification workflow alongside automated response and recovery components.',tech:'PYTHON · XGBOOST · MACHINE LEARNING · BLOCKCHAIN'}
};
document.querySelectorAll('.details-button').forEach(btn=>btn.addEventListener('click',()=>{const data=projectData[btn.dataset.project];modalTitle.textContent=data.title;modalCopy.textContent=data.copy;modalTech.textContent=data.tech;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}));
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.querySelector('.modal-close').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

const toast=document.getElementById('toast');
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(a.classList.contains('start-button')){toast.textContent='NEW QUEST STARTED';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1800)}}));

// Tiny pixel sparkle follows pointer on desktop; no external libraries required.
let lastSpark=0;
document.addEventListener('pointermove',e=>{const now=Date.now();if(now-lastSpark<85||e.pointerType==='touch')return;lastSpark=now;const sparkle=document.createElement('span');sparkle.textContent='✦';sparkle.style.cssText=`position:fixed;left:${e.clientX}px;top:${e.clientY}px;z-index:30;pointer-events:none;color:#ff9ce6;font-size:12px;text-shadow:0 0 8px #c46bff;transition:all .55s ease;`;document.body.appendChild(sparkle);requestAnimationFrame(()=>{sparkle.style.transform='translateY(-18px) scale(.3)';sparkle.style.opacity='0'});setTimeout(()=>sparkle.remove(),600)});


/* Contact actions: Gmail compose plus a reliable copy-address fallback. */
const copyEmailButton = document.getElementById('copy-email');
if (copyEmailButton) {
  copyEmailButton.addEventListener('click', async () => {
    const email = copyEmailButton.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailButton.textContent = 'COPIED!';
      if (toast) {
        toast.textContent = 'EMAIL ADDRESS COPIED';
        toast.classList.add('show');
        window.setTimeout(() => toast.classList.remove('show'), 1800);
      }
    } catch (error) {
      // Clipboard access may be blocked on non-HTTPS previews; show the address for manual copying.
      copyEmailButton.textContent = email;
      if (toast) {
        toast.textContent = 'SELECT THE EMAIL ADDRESS TO COPY';
        toast.classList.add('show');
        window.setTimeout(() => toast.classList.remove('show'), 2200);
      }
    }
    window.setTimeout(() => { copyEmailButton.textContent = 'COPY EMAIL'; }, 2600);
  });
}

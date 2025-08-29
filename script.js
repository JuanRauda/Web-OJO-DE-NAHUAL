
// Smooth scroll for internal anchors
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const target = document.querySelector(a.getAttribute('href'));
    if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth'}); }
  });
});

// Simple entrance animations
const inView = (el)=>{
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight * 0.9;
}
const animated = new Set();
const tick = ()=>{
  document.querySelectorAll('.card, .section h2, .hero h1, .hero p').forEach(el=>{
    if(!animated.has(el) && inView(el)){
      animated.add(el);
      el.style.transition = 'opacity .6s ease, transform .6s ease';
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }
  });
  requestAnimationFrame(tick);
}
document.querySelectorAll('.card, .section h2, .hero h1, .hero p').forEach(el=>{
  el.style.opacity = 0; el.style.transform='translateY(10px)';
});
requestAnimationFrame(tick);

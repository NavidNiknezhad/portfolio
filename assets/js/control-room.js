(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const scene = document.querySelector('.nn-scene');
  if (scene && matchMedia('(pointer:fine)').matches) {
    scene.addEventListener('pointermove', (e) => {
      if (calm.matches) return;
      const r = scene.getBoundingClientRect();
      scene.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 6}deg`);
      scene.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
    });
    scene.addEventListener('pointerleave', () => {
      scene.style.removeProperty('--rx');
      scene.style.removeProperty('--ry');
    });
  }
  const scanner = document.querySelector('.nn-console');
  if (scanner && 'IntersectionObserver' in window && !calm.matches) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      scanner.classList.add('is-in-view');
      observer.disconnect();
    }, {threshold: 0.33});
    observer.observe(scanner);
  }
  const rail = document.querySelector('#nn-projects');
  const controls = document.querySelector('.nn-carousel-controls');
  if (!rail || !controls) return;
  const [prev, next] = controls.querySelectorAll('button');
  const sync = () => {
    const overflows = rail.scrollWidth - rail.clientWidth > 2;
    controls.hidden = !overflows;
    prev.disabled = rail.scrollLeft < 2;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  };
  const step = (direction) => {
    const [first, second] = rail.children;
    const distance = second.offsetLeft - first.offsetLeft;
    rail.scrollBy({left: distance * direction, behavior: calm.matches ? 'instant' : 'smooth'});
  };
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  rail.addEventListener('keydown', (e) => {
    if (e.target !== rail || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    step(e.key === 'ArrowLeft' ? -1 : 1);
  });
  rail.addEventListener('scroll', sync, {passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(sync).observe(rail);
  else addEventListener('resize', sync);
  sync();
})();

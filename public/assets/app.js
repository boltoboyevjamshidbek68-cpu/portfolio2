
(function() {
  // Theme toggle
  const toggleBtn = document.getElementById('themeToggle');
  const root = document.documentElement;
  const stored = localStorage.getItem('theme');
  if (stored) root.setAttribute('data-theme', stored);
  else root.setAttribute('data-theme', 'dark');
  function updateIcon() {
    const t = root.getAttribute('data-theme');
    toggleBtn.textContent = t === 'dark' ? '🌙' : '☀️';
  }
  toggleBtn.addEventListener('click', () => {
    const t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', t);
    localStorage.setItem('theme', t);
    updateIcon();
  });
  updateIcon();

  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Projects
  const projects = [
    { title: 'Photo Gallery API', desc: 'Express + In-memory CRUD', tags: ['Node', 'Express', 'REST'] },
    { title: 'Auth Service', desc: 'JWT, Refresh token, roles', tags: ['Auth', 'JWT', 'Security'] },
    { title: 'Fast Food EJS', desc: 'EJS CRUD + MVC', tags: ['EJS', 'Express'] },
    { title: 'Todo Fullstack', desc: 'React + Express', tags: ['React', 'Express'] },
    { title: 'Rate Limit Demo', desc: 'Helmet, rate-limit', tags: ['Security'] },
    { title: 'File Upload', desc: 'Multer + static serve', tags: ['Upload'] }
  ];
  const grid = document.getElementById('projectGrid');
  projects.forEach(p => {
    const el = document.createElement('article');
    el.className = 'card project';
    el.innerHTML = `
      <div class="cover"></div>
      <div><h3>${p.title}</h3><p class="muted">${p.desc}</p></div>
      <div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
    `;
    grid.appendChild(el);
  });

  // Contact form
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = 'Yuborilmoqda...';
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Xatolik');
      status.textContent = 'Qabul qilindi! Tez orada aloqaga chiqamiz.';
      form.reset();
    } catch (err) {
      status.textContent = 'Xatolik: ' + err.message;
    }
  });

  // Subtle animated background dots
  const canvas = document.getElementById('bg');
  const ctx = canvas.getContext('2d');
  let w, h, dots;
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    dots = Array.from({length: Math.min(120, Math.floor(w*h/16000))}, ()=> ({
      x: Math.random()*w,
      y: Math.random()*h,
      r: Math.random()*1.6+0.4,
      vx: (Math.random()*2-1)*0.3,
      vy: (Math.random()*2-1)*0.3
    }));
  }
  function tick() {
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text').trim();
    ctx.globalAlpha = 0.05;
    dots.forEach(d => {
      d.x += d.vx; d.y += d.vy;
      if (d.x<0||d.x>w) d.vx*=-1;
      if (d.y<0||d.y>h) d.vy*=-1;
      ctx.beginPath();
      ctx.arc(d.x,d.y,d.r,0,Math.PI*2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }
  window.addEventListener('resize', resize);
  resize(); tick();
})();

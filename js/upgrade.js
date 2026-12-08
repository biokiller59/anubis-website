// ===================================
// ANUBIS UPGRADE — animated background, hero counters, featured scripts, scroll reveal
// ===================================
(() => {
    const scripts = window.scriptsData || [];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const num = d => (parseFloat(d) || 0) * (/K/i.test(d) ? 1e3 : /M/i.test(d) ? 1e6 : 1);

    // --- moving constellation of indigo dots behind the page; follows the mouse a little ---
    const c = document.createElement('canvas');
    c.id = 'bg-net';
    document.body.prepend(c);
    const x = c.getContext('2d');
    let w, h, pts, mx = -999, my = -999;
    const size = () => {
        w = c.width = innerWidth; h = c.height = innerHeight;
        pts = Array.from({ length: Math.min(90, Math.round(w * h / 16000)) }, () => ({
            x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35
        }));
    };
    size();
    addEventListener('resize', size);
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    const frame = () => {
        x.clearRect(0, 0, w, h);
        for (const p of pts) {
            p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h;
            const dm = Math.hypot(p.x - mx, p.y - my);
            if (dm < 140) { p.x += (p.x - mx) / dm * .8; p.y += (p.y - my) / dm * .8; }
        }
        for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
            const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 130) { x.strokeStyle = `rgba(129,140,248,${(1 - d / 130) * .22})`; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
        }
        x.fillStyle = 'rgba(165,180,252,.7)';
        for (const p of pts) { x.beginPath(); x.arc(p.x, p.y, 1.4, 0, 7); x.fill(); }
        if (!still) requestAnimationFrame(frame);
    };
    frame();

    // --- featured scripts on the home page: working (new) first, then outdated by downloads ---
    const fg = document.getElementById('featured-grid');
    if (fg) {
        const top = [...scripts].sort((a, b) => (!!a.outdated - !!b.outdated) || num(b.downloads) - num(a.downloads) || b.id - a.id).slice(0, 5);
        fg.innerHTML = top.map((s, i) => `
            <a class="feat-card reveal${s.outdated ? ' is-outdated' : ''}" style="transition-delay:${i * .07}s" href="scripts.html?id=${s.id}">
                ${s.thumb ? `<img src="${s.thumb}" alt="${s.game}" loading="lazy" onerror="this.remove()">` : ''}
                <span class="feat-rank">${s.outdated ? 'Outdated' : i ? '🆕 New' : '🔥 New & working'}</span>
                <div class="feat-info"><h3>${s.title}</h3><span>${s.isNew ? '<span>🔑 Free key</span><span>📱 Mobile</span>' : `<span>⭐ ${s.rating}</span><span>📥 ${s.downloads}</span>`}<span>${s.category}</span></span></div>
            </a>`).join('');
    }

    // --- hero counters ---
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.dataset.count = v; };
    set('st-scripts', scripts.length);
    set('st-downloads', scripts.reduce((t, s) => t + num(s.downloads), 0));
    const rated = scripts.filter(s => s.rating);
    set('st-rating', Math.round(rated.reduce((t, s) => t + s.rating, 0) / (rated.length || 1) * 10));
    const fmt = (v, el) => el.id === 'st-rating' ? (v / 10).toFixed(1) : v >= 1e6 ? (v / 1e6).toFixed(1) + 'M' : v >= 1e3 ? Math.round(v / 1e3) + 'K' : v;
    document.querySelectorAll('[data-count]').forEach(el => {
        const to = +el.dataset.count, t0 = performance.now();
        const step = t => {
            const k = still ? 1 : Math.min(1, (t - t0) / 1600);
            el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3))), el);
            if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });

    // --- scroll reveal ---
    document.querySelectorAll('.hero-feature-card, .faq-item, .featured-head').forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();

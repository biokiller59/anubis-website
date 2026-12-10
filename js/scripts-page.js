// ===================================
// SCRIPTS PAGE FUNCTIONALITY
// ===================================

// Import scripts from data file
const allScripts = typeof anubisScripts !== 'undefined' ? anubisScripts : [];

class ScriptsPageManager {
    constructor() {
        this.scripts = allScripts;
        this.filteredScripts = [...this.scripts];
        this.currentFilter = 'all';
        this.currentSort = 'popular';
        this.init();
    }

    init() {
        this.setupFilters();
        this.setupSort();
        this.setupSearch();

        // Hide categories that have no scripts
        document.querySelectorAll('.filter-btn').forEach(btn => {
            const c = btn.dataset.category;
            if (c !== 'all' && !this.scripts.some(s => s.category === c)) btn.remove();
        });

        // ?id=3 opens that script right away (links from the home page)
        const idParam = Number(new URLSearchParams(window.location.search).get('id'));
        if (idParam) setTimeout(() => this.viewScript(idParam), 300);

        // Check URL for category parameter
        const urlParams = new URLSearchParams(window.location.search);
        const categoryParam = urlParams.get('category');

        if (categoryParam) {
            // Find and activate the corresponding filter button
            const filterButtons = document.querySelectorAll('.filter-btn');
            filterButtons.forEach(btn => {
                if (btn.dataset.category === categoryParam) {
                    btn.classList.add('active');
                    // Remove active from "All" button
                    filterButtons.forEach(b => {
                        if (b.dataset.category === 'all') {
                            b.classList.remove('active');
                        }
                    });
                }
            });
            // Apply the filter
            this.filterByCategory(categoryParam);
        } else {
            this.render();
        }
    }

    setupFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');

        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(b => b.classList.remove('active'));

                // Add active class to clicked button
                btn.classList.add('active');

                // Filter scripts
                const category = btn.dataset.category;
                this.filterByCategory(category);
            });
        });
    }

    setupSort() {
        const sortSelect = document.getElementById('sort-select');

        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.sortScripts(e.target.value);
            });
        }
    }

    setupSearch() {
        const searchInput = document.getElementById('search-input');

        if (searchInput) {
            let searchTimeout;
            searchInput.addEventListener('input', (e) => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => {
                    this.searchScripts(e.target.value);
                }, 300);
            });
        }
    }

    filterByCategory(category) {
        this.currentFilter = category;

        if (category === 'all') {
            this.filteredScripts = [...this.scripts];
        } else {
            this.filteredScripts = this.scripts.filter(s => s.category === category);
        }

        this.sortScripts(this.currentSort);
    }

    sortScripts(sortBy) {
        this.currentSort = sortBy;

        // working scripts always first, outdated ones at the end
        const by = {
            popular: s => parseFloat(s.downloads) || 0,
            downloads: s => parseFloat(s.downloads) || 0,
            rating: s => s.rating || 0,
            newest: s => s.id
        }[sortBy] || (s => s.id);
        this.filteredScripts.sort((a, b) => (!!a.outdated - !!b.outdated) || by(b) - by(a) || b.id - a.id);

        this.render();
    }

    searchScripts(query) {
        query = query.toLowerCase();

        if (query === '') {
            this.filterByCategory(this.currentFilter);
            return;
        }

        this.filteredScripts = this.scripts.filter(script => {
            return script.title.toLowerCase().includes(query) ||
                   script.description.toLowerCase().includes(query) ||
                   script.category.toLowerCase().includes(query);
        });

        this.render();
    }

    render() {
        const grid = document.getElementById('scripts-grid');
        const noResults = document.getElementById('no-results');

        if (!grid) return;

        // Clear current scripts
        grid.innerHTML = '';

        // Show/hide no results message
        if (this.filteredScripts.length === 0) {
            grid.style.display = 'none';
            noResults.style.display = 'flex';
            return;
        } else {
            grid.style.display = 'grid';
            noResults.style.display = 'none';
        }

        // Render filtered scripts
        this.filteredScripts.forEach((script, index) => {
            const card = this.createScriptCard(script, index);
            grid.appendChild(card);
        });

        // Reinitialize card effects
        setTimeout(() => {
            if (typeof initCardEffects === 'function') {
                initCardEffects();
            }
        }, 100);
    }

    createScriptCard(script, index) {
        const card = document.createElement('div');
        card.className = 'script-card' + (script.outdated ? ' is-outdated' : '');
        card.style.animationDelay = `${index * 0.05}s`;

        card.innerHTML = `
            <div class="card-glow"></div>
            <div class="card-cover">
                ${script.thumb ? `<img src="${script.thumb}" alt="${script.game}" loading="lazy" onerror="this.remove()">` : ''}
                <span class="cover-fallback">${script.icon}</span>
                <span class="card-badge">${script.category}</span>
                ${script.outdated ? '<span class="card-live outdated">Outdated</span>' : '<span class="card-live">Working</span>'}
            </div>
            <div class="card-head">
                ${script.iconImg ? `<img class="card-gicon" src="${script.iconImg}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'card-gicon',textContent:'${script.icon}'}))">` : `<span class="card-gicon">${script.icon}</span>`}
                <div>
                    <h3 class="card-title">${script.title}</h3>
                    <span class="card-game">${script.game}</span>
                </div>
            </div>
            <p class="card-description">${script.description}</p>
            <div class="card-stats">${this.statsHtml(script)}</div>
            <div class="card-actions">
                <button class="card-button" data-script-id="${script.id}">View Script</button>
                <button class="card-copy" title="Copy loadstring">Copy</button>
            </div>
        `;

        card.querySelector('.card-button').addEventListener('click', (e) => {
            e.stopPropagation();
            this.viewScript(script.id, card);
        });
        card.querySelector('.card-copy').addEventListener('click', (e) => {
            e.stopPropagation();
            const b = e.currentTarget;
            navigator.clipboard.writeText(script.code).then(() => {
                b.textContent = '✓ Copied';
                b.classList.add('done');
                setTimeout(() => { b.textContent = 'Copy'; b.classList.remove('done'); }, 1600);
            });
        });
        card.addEventListener('click', () => this.viewScript(script.id, card));

        return card;
    }

    statsHtml(script) {
        if (script.isNew) return `
                <div class="stat"><span class="stat-icon">🆕</span><span class="stat-value">New</span></div>
                <div class="stat"><span class="stat-icon">🔑</span><span class="stat-value">Free key</span></div>`;
        return `
                <div class="stat"><span class="stat-icon">⭐</span><span class="stat-value">${script.rating}</span></div>
                <div class="stat"><span class="stat-icon">📥</span><span class="stat-value">${script.downloads}</span></div>`;
    }

    viewScript(scriptId, fromEl) {
        const script = this.scripts.find(s => s.id === scriptId);
        if (!script) return;

        this.showScriptModal(script, fromEl);
    }

    // "Auto a, auto b and c. Mobile friendly." -> ["Auto a", "auto b", "c"]
    featureList(script) {
        if (!script.isNew) return [];
        return script.description
            .replace(/\.?\s*Mobile friendly\.?\s*$/i, '')
            .replace(/\.$/, '')
            .split(/,\s*/)
            .map(s => s.trim())
            .filter(Boolean);
    }

    showScriptModal(script, fromEl) {
        const esc = t => this.escapeHtml(t);
        const features = this.featureList(script);
        const icon = script.iconImg
            ? `<img class="sm-gicon" src="${script.iconImg}" alt="" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'sm-gicon',textContent:'${script.icon}'}))">`
            : `<div class="sm-gicon">${script.icon}</div>`;

        const modal = document.createElement('div');
        modal.className = 'script-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', script.title);
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="sm-panel">
                <div class="sm-hero">
                    <span class="sm-fallback">${script.icon}</span>
                    ${script.thumb ? `<img class="sm-cover" src="${script.thumb}" alt="${esc(script.game)}" onerror="this.remove()">` : ''}
                    <button class="sm-close" aria-label="Close">✕</button>
                    <div class="sm-head">
                        ${icon}
                        <div>
                            <h2 class="sm-title">${esc(script.title)}</h2>
                            <div class="sm-tags">
                                <span class="sm-tag cat">${esc(script.category)}</span>
                                ${script.outdated ? '<span class="sm-tag live off">Outdated</span>' : '<span class="sm-tag live">Working</span>'}
                                ${script.isNew ? '<span class="sm-tag">🔑 Free key</span><span class="sm-tag">📱 Mobile</span>'
                                    : `<span class="sm-tag">⭐ ${script.rating}</span><span class="sm-tag">📥 ${script.downloads}</span>`}
                            </div>
                        </div>
                    </div>
                </div>
                <div class="sm-body">
                    ${features.length
                        ? `<div><div class="sm-label">Features</div><div class="sm-features">${features.map(f => `<span class="sm-feature">${esc(f)}</span>`).join('')}</div></div>`
                        : `<p class="sm-desc">${esc(script.description)}</p>`}
                    ${script.outdated ? '<p class="sm-warn">⚠️ This script is outdated and may not work after recent game updates.</p>' : ''}
                    ${script.isNew ? `<div><div class="sm-label">How to get the key</div><div class="sm-steps">
                        <div class="sm-step"><i>1</i>Copy the code and <b>run it</b> in your executor</div>
                        <div class="sm-step"><i>2</i>Press <b>Get key</b> in the window</div>
                        <div class="sm-step"><i>3</i>Finish <b>one short link</b></div>
                        <div class="sm-step"><i>4</i>Paste the key, press <b>Redeem</b>. Lasts 12 hours</div>
                    </div></div>` : ''}
                    <div><div class="sm-label">Script</div><div class="sm-code">
                        <pre><code>${esc(script.code)}</code></pre>
                        <button class="sm-copy">📋 Copy</button>
                    </div></div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // окно растёт из той карточки, по которой нажали (offset* не зависят от transform)
        if (fromEl) {
            const r = fromEl.getBoundingClientRect();
            const panel = modal.querySelector('.sm-panel');
            const cx = Math.min(Math.max(r.left + r.width / 2, 0), window.innerWidth);
            const cy = Math.min(Math.max(r.top + r.height / 2, 0), window.innerHeight);
            modal.style.setProperty('--ox', `${cx - panel.offsetLeft}px`);
            modal.style.setProperty('--oy', `${cy - panel.offsetTop}px`);
        }
        document.body.classList.add('modal-open');
        void modal.offsetHeight; // зафиксировать начальное состояние, чтобы анимация сработала
        modal.classList.add('is-open');

        const close = () => this.closeModal(modal, escHandler);
        const escHandler = (e) => { if (e.key === 'Escape') close(); };
        document.addEventListener('keydown', escHandler);
        modal.querySelector('.sm-close').addEventListener('click', close);
        modal.querySelector('.modal-overlay').addEventListener('click', close);
        modal.querySelector('.sm-close').focus({ preventScroll: true });

        const copyBtn = modal.querySelector('.sm-copy');
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(script.code).then(() => {
                copyBtn.textContent = '✓ Copied';
                copyBtn.classList.add('done');
                setTimeout(() => { copyBtn.textContent = '📋 Copy'; copyBtn.classList.remove('done'); }, 1800);
            });
        });
    }

    closeModal(modal, escHandler) {
        if (modal.classList.contains('is-closing')) return;
        document.removeEventListener('keydown', escHandler);
        modal.classList.add('is-closing');
        modal.classList.remove('is-open');
        document.body.classList.remove('modal-open');
        setTimeout(() => modal.remove(), 320);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ScriptsPageManager();
    console.log('✨ Scripts page initialized!');
});

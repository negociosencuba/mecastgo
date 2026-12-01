/* ============================================
   Mecanógrafo — Script principal
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- Año dinámico ---------- */
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Fecha legal (Siempre una semana antes de hoy) ---------- */
    const legalDateEl = document.getElementById('legalDate');
    if (legalDateEl) {
        const today = new Date();
        // Restamos 7 días (una semana antes)
        today.setDate(today.getDate() - 7);
        
        legalDateEl.textContent = today.toLocaleDateString('es-ES', {
            year: 'numeric', month: 'long', day: 'numeric'
        });
    }

    /* ---------- Menú móvil ---------- */
    const menuToggle = document.querySelector('.menu-toggle');
    const primaryNav = document.getElementById('primary-nav');

    if (menuToggle && primaryNav) {
        menuToggle.addEventListener('click', () => {
            const isOpen = primaryNav.classList.toggle('is-open');
            menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
        });

        primaryNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (primaryNav.classList.contains('is-open')) {
                    primaryNav.classList.remove('is-open');
                    menuToggle.setAttribute('aria-expanded', 'false');
                    menuToggle.setAttribute('aria-label', 'Abrir menú');
                }
            });
        });

        document.addEventListener('click', (e) => {
            if (primaryNav.classList.contains('is-open') &&
                !primaryNav.contains(e.target) &&
                !menuToggle.contains(e.target)) {
                primaryNav.classList.remove('is-open');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth >= 900 && primaryNav.classList.contains('is-open')) {
                primaryNav.classList.remove('is-open');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /* ---------- Carrusel ---------- */
    const track = document.getElementById('carousel-track');
    if (track) {
        const cards = track.querySelectorAll('.testimonial-card');
        const prevBtn = document.querySelector('.carousel-prev');
        const nextBtn = document.querySelector('.carousel-next');
        const dotsContainer = document.querySelector('.carousel-dots');
        let currentIndex = 0;

        cards.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.classList.add('dot');
            dot.setAttribute('aria-label', `Ir a la opinión ${i + 1}`);
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });
        const dots = dotsContainer.querySelectorAll('.dot');

        function goToSlide(index) {
            if (index < 0) index = cards.length - 1;
            if (index >= cards.length) index = 0;
            currentIndex = index;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
        }

        prevBtn?.addEventListener('click', () => goToSlide(currentIndex - 1));
        nextBtn?.addEventListener('click', () => goToSlide(currentIndex + 1));
        goToSlide(0);
        setInterval(() => goToSlide(currentIndex + 1), 7000);
    }

    /* ---------- FAQ ---------- */
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        });
    });

    /* ---------- Formulario → WhatsApp ---------- */
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name')?.value.trim();
            const phone = document.getElementById('phone')?.value.trim();
            const service = document.getElementById('service')?.value;
            const message = document.getElementById('message')?.value.trim();

            const text = `Hola, soy ${name}.%0A` +
                         `Teléfono: ${phone}%0A` +
                         `Servicio: ${service}%0A` +
                         `Mensaje: ${message}`;

            window.open(`https://wa.me/5355635471?text=${text}`, '_blank');
            form.reset();
        });
    }

    /* ============================================
       CATÁLOGO DE SERVICIOS — v2 mejorado
       ============================================ */
    const catalogGrid = document.getElementById('catalog-grid');
    if (catalogGrid) {

        // --- Datos ---
        const services = [
            { name: 'Transcripción de audios', category: 'Transcripción', desc: 'Transcribo audios de reuniones, entrevistas o clases con precisión y entregas puntuales.', price: 500, tag: 'Popular', tagType: 'popular' },
            { name: 'Transcripción de documentos', category: 'Transcripción', desc: 'Paso documentos manuscritos o impresos a formato digital (Word, PDF).', price: 400, tag: '', tagType: '' },
            { name: 'Digitalización de archivos', category: 'Digitalización', desc: 'Convierto documentos físicos a PDF, Word o Excel con calidad profesional.', price: 350, tag: '', tagType: '' },
            { name: 'Conversión entre formatos', category: 'Digitalización', desc: 'PDF ↔ Word ↔ Excel ↔ imágenes. Conservo el formato original.', price: 300, tag: '', tagType: '' },
            { name: 'Organización de datos en Excel', category: 'Datos Excel', desc: 'Creo listas, tablas y registros con fórmulas y formato profesional.', price: 600, tag: 'Recomendado', tagType: 'recomendado' },
            { name: 'Captura de datos desde imágenes', category: 'Datos Excel', desc: 'Extraigo información de imágenes o PDFs y la organizo en Excel.', price: 550, tag: '', tagType: '' },
            { name: 'Corrección de ortografía', category: 'Corrección', desc: 'Reviso y corrijo ortografía, gramática y estilo de tus documentos.', price: 250, tag: '', tagType: '' },
            { name: 'Corrección y redacción profesional', category: 'Corrección', desc: 'Redacto o mejoro textos para que queden claros, profesionales y sin errores.', price: 450, tag: 'Nuevo', tagType: 'nuevo' },
            { name: 'Asesoría informática presencial', category: 'Asesoría', desc: 'Instalación de programas, configuración y solución de problemas en tu PC.', price: 700, tag: 'Presencial', tagType: 'presencial' },
            { name: 'Asesoría informática a distancia', category: 'Asesoría', desc: 'Resuelvo tus dudas y problemas por videollamada o mensajería.', price: 500, tag: 'A distancia', tagType: 'distancia' }
        ];

        // --- Estado (se inicializa desde URL) ---
        const params = new URLSearchParams(window.location.search);
        let currentCategory = params.get('cat') || 'Todos';
        let currentPrice    = params.get('price') || 'all';
        let currentSearch   = params.get('q') || '';
        let currentSort     = params.get('sort') || 'featured';

        // --- Elementos ---
        const grid            = catalogGrid;
        const catFilters      = document.getElementById('catalog-filters');
        const priceFilters    = document.getElementById('price-filters');
        const searchInput     = document.getElementById('search-input');
        const sortSelect      = document.getElementById('sort-select');
        const resultsCount    = document.getElementById('results-count');
        const clearAllBtn     = document.getElementById('clear-all');

        // --- Sincronizar inputs con URL ---
        searchInput.value = currentSearch;
        sortSelect.value  = currentSort;

        // --- Utilidades ---
        const formatPrice = (n) => n.toLocaleString('es-CU') + ' CUP';

        const categories = ['Todos', ...new Set(services.map(s => s.category))];

        const priceRanges = [
            { id: 'all',  label: 'Todos los precios' },
            { id: 'low',  label: 'Menos de 400 CUP' },
            { id: 'mid',  label: '400 – 600 CUP' },
            { id: 'high', label: 'Más de 600 CUP' }
        ];

        function matchesPrice(price, range) {
            if (range === 'all')  return true;
            if (range === 'low')  return price < 400;
            if (range === 'mid')  return price >= 400 && price <= 600;
            if (range === 'high') return price > 600;
            return true;
        }

        function updateURL() {
            const url = new URL(window.location);
            if (currentCategory !== 'Todos') url.searchParams.set('cat', currentCategory); else url.searchParams.delete('cat');
            if (currentPrice !== 'all')      url.searchParams.set('price', currentPrice); else url.searchParams.delete('price');
            if (currentSearch)               url.searchParams.set('q', currentSearch); else url.searchParams.delete('q');
            if (currentSort !== 'featured')  url.searchParams.set('sort', currentSort); else url.searchParams.delete('sort');
            history.replaceState({}, '', url);
        }

        function hasActiveFilters() {
            return currentCategory !== 'Todos' || currentPrice !== 'all' || currentSearch !== '' || currentSort !== 'featured';
        }

        // --- Render filtros categoría ---
        function renderCategoryFilters() {
            catFilters.innerHTML = '';
            categories.forEach(cat => {
                const btn = document.createElement('button');
                btn.className = 'filter-btn' + (cat === currentCategory ? ' active' : '');
                btn.textContent = cat;
                btn.setAttribute('aria-pressed', cat === currentCategory ? 'true' : 'false');
                btn.addEventListener('click', () => {
                    currentCategory = cat;
                    renderCategoryFilters();
                    renderCatalog();
                });
                catFilters.appendChild(btn);
            });
        }

        // --- Render filtros precio ---
        function renderPriceFilters() {
            priceFilters.innerHTML = '';
            priceRanges.forEach(range => {
                const btn = document.createElement('button');
                btn.className = 'filter-btn' + (range.id === currentPrice ? ' active' : '');
                btn.textContent = range.label;
                btn.setAttribute('aria-pressed', range.id === currentPrice ? 'true' : 'false');
                btn.addEventListener('click', () => {
                    currentPrice = range.id;
                    renderPriceFilters();
                    renderCatalog();
                });
                priceFilters.appendChild(btn);
            });
        }

        // --- Render catálogo ---
        function renderCatalog() {
            let filtered = services.filter(s => {
                const matchesCategory = currentCategory === 'Todos' || s.category === currentCategory;
                const matchesSearch = s.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
                                       s.desc.toLowerCase().includes(currentSearch.toLowerCase());
                const matchesPriceRange = matchesPrice(s.price, currentPrice);
                return matchesCategory && matchesSearch && matchesPriceRange;
            });

            // Orden
            filtered.sort((a, b) => {
                if (currentSort === 'featured') {
                    const aFeat = a.tag ? 1 : 0;
                    const bFeat = b.tag ? 1 : 0;
                    if (bFeat !== aFeat) return bFeat - aFeat;
                    return a.name.localeCompare(b.name);
                }
                if (currentSort === 'name-asc')   return a.name.localeCompare(b.name);
                if (currentSort === 'price-asc')  return a.price - b.price;
                if (currentSort === 'price-desc') return b.price - a.price;
                return 0;
            });

            // Render
            grid.innerHTML = '';

            if (filtered.length === 0) {
                grid.innerHTML = `
                    <div class="catalog-empty">
                        <p>No se encontraron servicios con esos filtros.</p>
                        <button class="btn-secondary" id="empty-clear">Limpiar filtros</button>
                    </div>
                `;
                document.getElementById('empty-clear')?.addEventListener('click', clearAll);
                resultsCount.textContent = '0 servicios encontrados';
            } else {
                filtered.forEach((s, i) => {
                    const card = document.createElement('article');
                    card.className = 'catalog-card';
                    card.style.animationDelay = `${i * 40}ms`;
                    card.innerHTML = `
                        ${s.tag ? `<span class="tag" data-type="${s.tagType}">${s.tag}</span>` : ''}
                        <h3>${s.name}</h3>
                        <p class="desc">${s.desc}</p>
                        <p class="price">${formatPrice(s.price)}</p>
                        <a href="https://wa.me/5355635471?text=${encodeURIComponent('Hola, me interesa el servicio: ' + s.name + ' (' + formatPrice(s.price) + ')')}"
                           class="btn-primary" target="_blank" rel="noopener noreferrer">Solicitar</a>
                    `;
                    grid.appendChild(card);
                });
                resultsCount.textContent = `${filtered.length} servicio${filtered.length !== 1 ? 's' : ''} encontrado${filtered.length !== 1 ? 's' : ''}`;
            }

            // Mostrar/ocultar botón limpiar
            clearAllBtn.hidden = !hasActiveFilters();

            updateURL();
        }

        function clearAll() {
            currentCategory = 'Todos';
            currentPrice    = 'all';
            currentSearch   = '';
            currentSort     = 'featured';
            searchInput.value = '';
            sortSelect.value  = 'featured';
            renderCategoryFilters();
            renderPriceFilters();
            renderCatalog();
        }

        // --- Eventos ---
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value;
            renderCatalog();
        });

        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderCatalog();
        });

        clearAllBtn.addEventListener('click', clearAll);

        // --- Init ---
        renderCategoryFilters();
        renderPriceFilters();
        renderCatalog();
    }

});
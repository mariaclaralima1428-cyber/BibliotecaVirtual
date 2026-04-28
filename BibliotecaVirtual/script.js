
// ═══════════════════════════════════════
// DATA
// ═══════════════════════════════════════
let currentRole = 'leitor';
let currentFilter = 'Todos';
let currentBook = null;
let favorites = new Set();

const PALETTES = ['ca', 'cb', 'cc', 'cd', 'ce2', 'cf', 'cg', 'ch', 'ci', 'cj', 'ck', 'cl'];
const EMOJIS = ['👁️', '📡', '🌹', '💍', '🎭', '⚡', '🌫️', '🏹', '🔮', '🌿', '🦅', '🕊️', '⚔️', '🌙', '☀️', '🦁'];

let books = [
    // Row 1 – Destaques
    { id: 1, title: 'Dom Casmurro', author: 'Machado de Assis', cat: 'Clássico', pages: 256, year: 1899, rating: 4.8, rcount: 120, status: 'disponivel', desc: 'Bentinho e Capitu vivem um amor marcado por desconfianças e ciúmes. Neste clássico da literatura brasileira, Machado de Assis explora a complexidade da mente humana e a subjetividade das relações.', emoji: '👁️', pal: 'ca' },
    { id: 2, title: '1984', author: 'George Orwell', cat: 'Ficção', pages: 328, year: 1949, rating: 4.6, rcount: 98, status: 'disponivel', desc: 'Em um futuro distópico, Winston Smith luta contra um regime totalitário que controla até os pensamentos. Uma obra fundamental da literatura universal.', emoji: '📡', pal: 'cb' },
    { id: 3, title: 'O Pequeno Príncipe', author: 'Antoine de Saint-Exupéry', cat: 'Clássico', pages: 96, year: 1943, rating: 4.9, rcount: 210, status: 'disponivel', desc: 'Um aviador perde-se no deserto e encontra um pequeno príncipe vindo de outro planeta. Uma fábula filosófica sobre amizade, amor e o sentido da vida.', emoji: '🌹', pal: 'cc' },
    { id: 4, title: 'Orgulho e Preconceito', author: 'Jane Austen', cat: 'Romance', pages: 432, year: 1813, rating: 4.7, rcount: 330, status: 'reservado', desc: 'Elizabeth Bennet e Mr. Darcy protagonizam um dos romances mais amados da literatura inglesa. Uma história sobre amor, classe social e julgamentos precipitados.', emoji: '💍', pal: 'cd' },
    { id: 5, title: 'A Culpa é das Estrelas', author: 'John Green', cat: 'Romance', pages: 313, year: 2012, rating: 4.6, rcount: 112, status: 'disponivel', desc: 'Hazel Grace Lancaster e Augustus Waters, dois adolescentes com câncer, se apaixonam em um grupo de apoio. Uma história emocionante sobre amor e perda.', emoji: '🎭', pal: 'ce2' },
    { id: 6, title: 'Harry Potter e a Pedra Filosofal', author: 'J. K. Rowling', cat: 'Fantasia', pages: 264, year: 1997, rating: 4.9, rcount: 520, status: 'disponivel', desc: 'Harry Potter descobre que é um bruxo e começa sua jornada em Hogwarts. O início de uma das maiores sagas da literatura moderna.', emoji: '⚡', pal: 'cf' },
    { id: 7, title: 'O Senhor dos Anéis', author: 'J. R. R. Tolkien', cat: 'Fantasia', pages: 1178, year: 1954, rating: 4.8, rcount: 375, status: 'reservado', desc: 'Frodo Bolseiro embarca em uma jornada épica para destruir o Um Anel e salvar a Terra-Média. A obra fundadora do gênero fantasia moderno.', emoji: '💍', pal: 'cg' },
    { id: 8, title: 'Ensaio sobre a Cegueira', author: 'José Saramago', cat: 'Ficção', pages: 310, year: 1995, rating: 4.5, rcount: 86, status: 'disponivel', desc: 'Uma epidemia de cegueira branca assola uma cidade, revelando o quanto a civilização é frágil. Saramago cria uma alegoria perturbadora da condição humana.', emoji: '🌫️', pal: 'ch' },
    { id: 9, title: 'Cem Anos de Solidão', author: 'Gabriel García Márquez', cat: 'Ficção', pages: 422, year: 1967, rating: 4.9, rcount: 440, status: 'disponivel', desc: 'A saga da família Buendía em Macondo ao longo de sete gerações. A obra-prima do realismo mágico latino-americano.', emoji: '🌿', pal: 'ci' },
    { id: 10, title: 'Crime e Castigo', author: 'Fiódor Dostoiévski', cat: 'Clássico', pages: 545, year: 1866, rating: 4.7, rcount: 290, status: 'disponivel', desc: 'Raskólnikov, um estudante pobre, comete um crime e lida com as consequências psicológicas. Uma profunda investigação sobre culpa e redenção.', emoji: '🔮', pal: 'cj' },

    // Row 2 – Aventura
    { id: 11, title: 'O Alquimista', author: 'Paulo Coelho', cat: 'Aventura', pages: 208, year: 1988, rating: 4.5, rcount: 615, status: 'disponivel', desc: 'Santiago, um jovem pastor andaluz, viaja em busca de um tesouro e descobre que ele está dentro de si mesmo. Uma fábula sobre seguir os sonhos.', emoji: '🌙', pal: 'ck' },
    { id: 12, title: 'Moby Dick', author: 'Herman Melville', cat: 'Aventura', pages: 635, year: 1851, rating: 4.3, rcount: 190, status: 'disponivel', desc: 'O Capitão Ahab persegue obsessivamente a baleia branca Moby Dick. Uma das maiores epopéias da literatura americana.', emoji: '🦅', pal: 'ca' },
    { id: 13, title: 'A Ilha do Tesouro', author: 'Robert Louis Stevenson', cat: 'Aventura', pages: 292, year: 1883, rating: 4.4, rcount: 165, status: 'disponivel', desc: 'Jim Hawkins encontra um mapa que leva a uma ilha com um tesouro enterrado por piratas. Uma das aventuras mais emocionantes da literatura.', emoji: '🏹', pal: 'cb' },
    { id: 14, title: 'Viagem ao Centro da Terra', author: 'Júlio Verne', cat: 'Aventura', pages: 256, year: 1864, rating: 4.4, rcount: 142, status: 'reservado', desc: 'O professor Lidenbrock lidera uma expedição ao interior da Terra. Um dos maiores clássicos da ficção científica e literatura de aventura.', emoji: '🔥', pal: 'cc' },
    { id: 15, title: 'Robinson Crusoé', author: 'Daniel Defoe', cat: 'Aventura', pages: 320, year: 1719, rating: 4.2, rcount: 200, status: 'disponivel', desc: 'Após um naufrágio, Robinson Crusoé sobrevive por 28 anos numa ilha deserta. O romance fundador da literatura de aventura moderna.', emoji: '🌴', pal: 'cd' },
    { id: 16, title: 'As Aventuras de Tom Sawyer', author: 'Mark Twain', cat: 'Aventura', pages: 274, year: 1876, rating: 4.5, rcount: 310, status: 'disponivel', desc: 'Tom Sawyer vive aventuras e travessuras às margens do Rio Mississippi. Um retrato divertido e nostálgico da infância americana.', emoji: '🎣', pal: 'ce2' },
    { id: 17, title: 'O Conde de Monte Cristo', author: 'Alexandre Dumas', cat: 'Aventura', pages: 1276, year: 1844, rating: 4.8, rcount: 480, status: 'disponivel', desc: 'Edmond Dantès é injustamente preso e planeja uma vingança elaborada contra seus inimigos. Uma obra épica de intrigas e reviravoltas.', emoji: '⚔️', pal: 'cf' },
    { id: 18, title: 'Gulliver em Lilliput', author: 'Jonathan Swift', cat: 'Aventura', pages: 306, year: 1726, rating: 4.1, rcount: 120, status: 'disponivel', desc: 'Lemuel Gulliver naufra e se encontra na ilha de Lilliput, habitada por pequeninos. Uma sátira mordaz da política e da sociedade europeia.', emoji: '🦋', pal: 'cg' },
    { id: 19, title: 'A Odisseia', author: 'Homero', cat: 'Aventura', pages: 400, year: -800, rating: 4.6, rcount: 380, status: 'disponivel', desc: 'Ulisses tenta regressar a Ítaca após a guerra de Troia, enfrentando monstros e deuses. O maior poema épico da antiguidade clássica.', emoji: '⛵', pal: 'ch' },
    { id: 20, title: 'Don Quixote', author: 'Miguel de Cervantes', cat: 'Aventura', pages: 1023, year: 1605, rating: 4.7, rcount: 290, status: 'reservado', desc: 'Alonso Quijano acredita ser um cavaleiro andante e parte em aventuras com seu fiel escudeiro Sancho Pança. O primeiro romance moderno.', emoji: '🛡️', pal: 'ci' },

    // Row 3 – Ciência & História
    { id: 21, title: 'Sapiens', author: 'Yuval Noah Harari', cat: 'Ciência', pages: 464, year: 2011, rating: 4.7, rcount: 890, status: 'disponivel', desc: 'Uma história da humanidade desde o surgimento do Homo sapiens até os dias atuais. Uma obra que transforma nossa compreensão de nós mesmos.', emoji: '🌍', pal: 'cj' },
    { id: 22, title: 'Cosmos', author: 'Carl Sagan', cat: 'Ciência', pages: 365, year: 1980, rating: 4.8, rcount: 560, status: 'disponivel', desc: 'Carl Sagan guia o leitor por uma jornada pelo universo, desde as origens do cosmos até a evolução da vida e da inteligência.', emoji: '🌌', pal: 'ck' },
    { id: 23, title: 'Uma Breve História do Tempo', author: 'Stephen Hawking', cat: 'Ciência', pages: 212, year: 1988, rating: 4.6, rcount: 670, status: 'disponivel', desc: 'Hawking explica os conceitos mais complexos da física moderna de forma acessível ao grande público. De buracos negros ao Big Bang.', emoji: '⏱️', pal: 'cl' },
    { id: 24, title: 'Guns, Germs and Steel', author: 'Jared Diamond', cat: 'Ciência', pages: 480, year: 1997, rating: 4.5, rcount: 420, status: 'reservado', desc: 'Por que algumas civilizações dominaram outras? Diamond explora como geografia e biologia moldaram a história humana.', emoji: '🌱', pal: 'ca' },
    { id: 25, title: 'O Gene Egoísta', author: 'Richard Dawkins', cat: 'Ciência', pages: 360, year: 1976, rating: 4.6, rcount: 380, status: 'disponivel', desc: 'A evolução vista da perspectiva dos genes. Uma das obras mais influentes e controversas da biologia evolutiva.', emoji: '🧬', pal: 'cb' },
    { id: 26, title: 'Homo Deus', author: 'Yuval Noah Harari', cat: 'Ciência', pages: 448, year: 2015, rating: 4.5, rcount: 540, status: 'disponivel', desc: 'Harari projeta o futuro da humanidade: inteligência artificial, bioengenharia e o fim do humanismo como o conhecemos.', emoji: '🤖', pal: 'cc' },
    { id: 27, title: 'A Guerra do Peloponeso', author: 'Tucídides', cat: 'História', pages: 640, year: -400, rating: 4.5, rcount: 180, status: 'disponivel', desc: 'O relato mais completo da guerra entre Atenas e Esparta. Considerada a primeira obra da historiografia científica ocidental.', emoji: '🏛️', pal: 'cd' },
    { id: 28, title: 'O Príncipe', author: 'Nicolau Maquiavel', cat: 'História', pages: 168, year: 1513, rating: 4.4, rcount: 445, status: 'disponivel', desc: 'Um tratado sobre política e poder que ainda hoje é referência. Maquiavel analisa como os líderes conquistam e mantêm o poder.', emoji: '👑', pal: 'ce2' },
    { id: 29, title: 'História da Filosofia Ocidental', author: 'Bertrand Russell', cat: 'História', pages: 895, year: 1945, rating: 4.6, rcount: 230, status: 'disponivel', desc: 'Um panorama abrangente da filosofia ocidental desde os pré-socráticos até o início do século XX. Acessível e profundo.', emoji: '🦉', pal: 'cf' },
    { id: 30, title: 'O Diário de Anne Frank', author: 'Anne Frank', cat: 'História', pages: 283, year: 1947, rating: 4.9, rcount: 1200, status: 'reservado', desc: 'O diário de Anne Frank durante dois anos escondida dos nazistas em Amsterdam. Um testemunho comovente do Holocausto e da resiliência humana.', emoji: '✍️', pal: 'cg' },
];

// ═══════════════════════════════════════
// CAROUSELS STATE
// ═══════════════════════════════════════
const carouselState = {}; // { rowId: { idx, timer } }

// ═══════════════════════════════════════
// AUTH
// ═══════════════════════════════════════
function setRole(r) {
    currentRole = r;
    document.getElementById('roleLeitor').classList.toggle('sel', r === 'leitor');
    document.getElementById('roleAdmin').classList.toggle('sel', r === 'admin');
}

function doLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPass').value.trim();
    if (!email || !pass) { showToast('⚠️ Preencha e-mail e senha'); return; }
    // Simple mock: accept anything
    const name = email.split('@')[0].slice(0, 2).toUpperCase();
    document.getElementById('avatarEl').textContent = name;
    document.getElementById('userNameEl').textContent = 'Olá, ' + email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1) + '!';
    document.getElementById('userRoleEl').textContent = currentRole === 'admin' ? 'Administrador' : 'Leitor';
    document.getElementById('adminBox').style.display = currentRole === 'admin' ? 'block' : 'none';

    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('appPage').classList.add('active');
    renderCatalog();
}

function logout() {
    document.getElementById('appPage').classList.remove('active');
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPass').value = '';
}

// ═══════════════════════════════════════
// PANELS
// ═══════════════════════════════════════
function showPanel(name) {
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    if (name === 'catalog') {
        document.getElementById('catalogPanel').classList.add('active');
        document.querySelectorAll('nav a')[0].classList.add('active');
        renderCatalog();
    } else if (name === 'detail') {
        document.getElementById('detailPanel').classList.add('active');
    } else if (name === 'favs') {
        document.getElementById('favsPanel').classList.add('active');
        document.querySelectorAll('nav a')[7].classList.add('active');
        renderFavs();
    }
}

// ═══════════════════════════════════════
// CATALOG RENDER
// ═══════════════════════════════════════
const ROW_DEFS = [
    { id: 'row-destaque', label: '⭐ Destaques do Catálogo', cats: ['Clássico', 'Ficção', 'Romance', 'Fantasia'] },
    { id: 'row-aventura', label: '🏹 Aventura & Ação', cats: ['Aventura'] },
    { id: 'row-ciencia', label: '🔬 Ciência & História', cats: ['Ciência', 'História'] },
    { id: 'row-all', label: '📚 Todos os Livros', cats: null },
];

function getBooksForRow(row) {
    let pool = books.filter(b => currentFilter === 'Todos' || b.cat === currentFilter);
    if (!row.cats) return pool;
    return pool.filter(b => row.cats.includes(b.cat));
}

function renderCatalog() {
    const container = document.getElementById('rowsContainer');
    container.innerHTML = '';
    // Stop all timers
    Object.values(carouselState).forEach(s => clearInterval(s.timer));

    ROW_DEFS.forEach(row => {
        const items = getBooksForRow(row);
        if (!items.length) return;
        const section = document.createElement('div');
        section.className = 'row-section';
        section.innerHTML = `
      <div class="row-header">
        <div class="row-title">${row.label}</div>
        <div class="row-nav">
          <button class="row-btn" onclick="slideRow('${row.id}',-1)">&#8592;</button>
          <button class="row-btn" onclick="slideRow('${row.id}',1)">&#8594;</button>
        </div>
      </div>
      <div class="carousel-wrap" id="wrap-${row.id}">
        <div class="carousel" id="${row.id}"></div>
      </div>`;
        container.appendChild(section);

        const carousel = section.querySelector('#' + row.id);
        items.forEach(b => {
            carousel.appendChild(buildCard(b));
        });

        // Init state
        carouselState[row.id] = { idx: 0, count: items.length };
        startAutoScroll(row.id, items.length);
        updateCarousel(row.id);
    });
}

function buildCard(book) {
    const div = document.createElement('div');
    div.className = 'book-card';
    const isFav = favorites.has(book.id);
    div.innerHTML = `
    <button class="fav-btn ${isFav ? 'on' : ''}" onclick="toggleFav(event,${book.id})">${isFav ? '❤️' : '🤍'}</button>
    <div class="cover ${book.pal}">
      <span class="ce">${book.emoji}</span>
      ${book.title}
    </div>
    <div class="card-info">
      <div class="card-title">${book.title}</div>
      <div class="card-author">${book.author}</div>
      <div class="stars">
        <span class="sico">${starsStr(book.rating)}</span>
        <span class="scnt">${book.rating} (${book.rcount})</span>
      </div>
    </div>`;
    div.querySelector('.cover').addEventListener('click', () => openDetail(book));
    div.querySelector('.card-info').addEventListener('click', () => openDetail(book));
    return div;
}

function starsStr(r) {
    const full = Math.floor(r);
    const half = (r - full) >= 0.5 ? 1 : 0;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

// ═══════════════════════════════════════
// CAROUSEL LOGIC
// ═══════════════════════════════════════
function updateCarousel(rowId) {
    const wrap = document.getElementById('wrap-' + rowId);
    const car = document.getElementById(rowId);
    if (!wrap || !car) return;
    const state = carouselState[rowId];
    const cardW = (wrap.offsetWidth - 3 * 14) / 4; // 4 visible, 3 gaps
    // Set card widths
    car.querySelectorAll('.book-card').forEach(c => c.style.width = cardW + 'px');
    const offset = state.idx * (cardW + 14);
    car.style.transform = `translateX(-${offset}px)`;
}

function slideRow(rowId, dir) {
    const state = carouselState[rowId];
    if (!state) return;
    const visible = 4;
    const max = Math.max(0, state.count - visible);
    state.idx += dir;
    if (state.idx > max) state.idx = 0;      // loop to start
    if (state.idx < 0) state.idx = max;    // loop to end
    updateCarousel(rowId);
    // Reset timer
    clearInterval(state.timer);
    startAutoScroll(rowId, state.count);
}

function startAutoScroll(rowId, count) {
    const visible = 4;
    const max = Math.max(0, count - visible);
    const timer = setInterval(() => {
        const state = carouselState[rowId];
        if (!state) return;
        state.idx++;
        if (state.idx > max) state.idx = 0;
        updateCarousel(rowId);
    }, 3500);
    carouselState[rowId].timer = timer;
}

window.addEventListener('resize', () => {
    Object.keys(carouselState).forEach(id => updateCarousel(id));
});

// ═══════════════════════════════════════
// FILTER
// ═══════════════════════════════════════
function filterCat(el, cat) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    currentFilter = cat;
    renderCatalog();
}

function onSearch() {
    const q = document.getElementById('searchInput').value.toLowerCase();
    document.querySelectorAll('#rowsContainer .book-card').forEach(card => {
        const title = card.querySelector('.card-title').textContent.toLowerCase();
        const author = card.querySelector('.card-author').textContent.toLowerCase();
        card.style.display = (title.includes(q) || author.includes(q)) ? '' : 'none';
    });
}

// ═══════════════════════════════════════
// DETAIL
// ═══════════════════════════════════════
function openDetail(book) {
    currentBook = book;
    const isFav = favorites.has(book.id);
    const avail = book.status === 'disponivel';

    document.getElementById('detailContent').innerHTML = `
    <div>
      <div class="detail-cover ${book.pal}">
        <span style="font-size:42px">${book.emoji}</span>
        ${book.title}
      </div>
    </div>
    <div class="detail-right">
      <h1>${book.title}</h1>
      <div class="by">${book.author}</div>
      <div class="detail-tags">
        <span class="dtag">${book.cat}</span>
        ${avail
            ? '<span class="status-badge badge-ok">✅ Disponível</span>'
            : '<span class="status-badge badge-res">🔴 Reservado</span>'}
      </div>
      <div class="dstars">
        <span class="sico" style="font-size:20px">${starsStr(book.rating)}</span>
        <span class="sval">${book.rating}</span>
        <span class="scnt">(${book.rcount} avaliações)</span>
      </div>
      <h2>Resumo</h2>
      <p>${book.desc}</p>
      <table class="meta-table">
        <tr><td>Autor</td><td>${book.author}</td></tr>
        <tr><td>Gênero</td><td>${book.cat}</td></tr>
        <tr><td>Páginas</td><td>${book.pages}</td></tr>
        <tr><td>Idioma</td><td>Português</td></tr>
        <tr><td>Publicado em</td><td>${book.year < 0 ? Math.abs(book.year) + ' a.C.' : book.year}</td></tr>
      </table>
      <div class="action-row">
        ${avail
            ? `<button class="btn-read" onclick="showToast('📖 Abrindo livro…')">📖 Ler Agora</button>
             <button class="btn-reserve" onclick="showToast('🗓️ Reserva feita!')">🗓️ Reservar</button>`
            : `<button class="btn-read" onclick="openReserveModal()">📋 Entrar na Lista de Espera</button>`}
        <button class="btn-fav ${isFav ? 'on' : ''}" id="detFavBtn" onclick="toggleFavDetail(${book.id})">${isFav ? '❤️' : '🤍'}</button>
      </div>
    </div>`;

    // Rating breakdown (mock)
    const ratings = [92, 18, 7, 2, 1];
    const total = ratings.reduce((a, b) => a + b, 0);
    document.getElementById('detailRating').innerHTML = `
    <div class="rating-box">
      <h2>Avaliações dos leitores</h2>
      <div class="rating-top">
        <div>
          <div class="big-num">${book.rating}</div>
          <div style="color:#f59e0b;font-size:20px;margin-top:4px">${starsStr(book.rating)}</div>
          <div style="font-size:12px;color:var(--muted);margin-top:4px">com base em ${book.rcount} avaliações</div>
        </div>
        <div class="bars">
          ${[5, 4, 3, 2, 1].map((s, i) => `
            <div class="bar-row">
              <span class="bar-lbl">${s}</span>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.round((ratings[i] / total) * 100)}%"></div></div>
              <span class="bar-cnt">${ratings[i]}</span>
            </div>`).join('')}
        </div>
      </div>
      <div class="review-card">
        <div class="rev-top">
          <div class="rev-user">
            <div class="rev-av">MO</div>
            <div><div class="rev-name">Maria Oliveira</div><div class="rev-date">Darmova alias</div></div>
          </div>
          <span class="rev-stars">★★★★★</span>
        </div>
        <div class="rev-text">Obra-prima da literatura brasileira! A forma como o autor explorou a narrativa é simplesmente genial. Recomendo a todos.</div>
      </div>
    </div>`;

    showPanel('detail');
}

// ═══════════════════════════════════════
// FAVORITES
// ═══════════════════════════════════════
function toggleFav(e, id) {
    e.stopPropagation();
    const btn = e.currentTarget;
    if (favorites.has(id)) {
        favorites.delete(id);
        btn.textContent = '🤍'; btn.classList.remove('on');
        showToast('💔 Removido dos favoritos');
    } else {
        favorites.add(id);
        btn.textContent = '❤️'; btn.classList.add('on');
        showToast('❤️ Adicionado aos favoritos');
    }
}

function toggleFavDetail(id) {
    const btn = document.getElementById('detFavBtn');
    if (favorites.has(id)) {
        favorites.delete(id);
        btn.textContent = '🤍'; btn.classList.remove('on');
        showToast('💔 Removido dos favoritos');
    } else {
        favorites.add(id);
        btn.textContent = '❤️'; btn.classList.add('on');
        showToast('❤️ Adicionado aos favoritos');
    }
}

function renderFavs() {
    const grid = document.getElementById('favsGrid');
    const empty = document.getElementById('favsEmpty');
    const favBooks = books.filter(b => favorites.has(b.id));
    if (!favBooks.length) {
        grid.innerHTML = ''; grid.style.display = 'none'; empty.style.display = 'block'; return;
    }
    grid.style.display = 'grid'; empty.style.display = 'none';
    grid.innerHTML = '';
    favBooks.forEach(b => {
        const card = buildCard(b);
        grid.appendChild(card);
    });
}

// ═══════════════════════════════════════
// RESERVE MODAL
// ═══════════════════════════════════════
function openReserveModal() {
    document.getElementById('reserveModal').classList.add('open');
}
function closeModal() {
    document.getElementById('reserveModal').classList.remove('open');
}
function confirmReserve() {
    closeModal();
    showToast('✅ Você entrou na lista de espera!');
}

// ═══════════════════════════════════════
// ADMIN ADD BOOK
// ═══════════════════════════════════════
function addBook() {
    const title = document.getElementById('aTitle').value.trim();
    const author = document.getElementById('aAuthor').value.trim();
    const cat = document.getElementById('aCat').value;
    const pages = parseInt(document.getElementById('aPages').value) || 200;
    const year = parseInt(document.getElementById('aYear').value) || 2024;
    const rating = parseFloat(document.getElementById('aRating').value) || 4.0;
    const rcount = parseInt(document.getElementById('aRatCount').value) || 0;
    const status = document.getElementById('aStatus').value;
    const desc = document.getElementById('aDesc').value.trim();

    if (!title || !author || !cat || !desc) { showToast('⚠️ Preencha todos os campos obrigatórios'); return; }

    const newBook = {
        id: Date.now(),
        title, author, cat, pages, year,
        rating: Math.min(5, Math.max(0, rating)),
        rcount, status, desc,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        pal: PALETTES[Math.floor(Math.random() * PALETTES.length)],
    };
    books.push(newBook);

    // Clear fields
    ['aTitle', 'aAuthor', 'aPages', 'aYear', 'aRating', 'aRatCount', 'aDesc'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('aCat').selectedIndex = 0;
    document.getElementById('aStatus').selectedIndex = 0;

    showToast('✅ Livro "' + title + '" adicionado ao catálogo!');
    renderCatalog();
}

// ═══════════════════════════════════════
// TOAST
// ═══════════════════════════════════════
let toastTimer = null;
function showToast(msg) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    if (toastTimer) clearTimeout(toastTimer);
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    toastTimer = setTimeout(() => t.remove(), 3000);
}

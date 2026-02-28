// ============================================================
// DATA & STATE
// ============================================================
let adminCreds = { email: 'LGEST@Lern.com', password: '422517' };
const ACTIVATION_CODE = 'imogeeee422517';
const SITE_START_KEY = 'lgest_site_start';
const ACTIVATION_KEY = 'lgest_activated';
const EXPIRY_DAYS = 30;

// Initial courses with real image URLs
let courses = [
  {
    id: 1,
    title: 'Curso Completo de Excel Avançado',
    desc: 'Domina todas as funcionalidades do Excel para análise de dados, tabelas dinâmicas, macros e automação de tarefas empresariais.',
    category: 'tecnologia',
    price: 25000,
    duration: '40 horas',
    level: 'Intermédio',
    img: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80',
    emoji: '📊',
    badge: 'Mais Vendido'
  },
  {
    id: 2,
    title: 'Gestão de Negócios e Empreendedorismo',
    desc: 'Aprende a criar, gerir e escalar o teu negócio com estratégias modernas de gestão empresarial e empreendedorismo.',
    category: 'negocios',
    price: 35000,
    duration: '60 horas',
    level: 'Todos os Níveis',
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80',
    emoji: '💼',
    badge: 'Destaque'
  },
  {
    id: 3,
    title: 'Design Gráfico com Adobe Photoshop',
    desc: 'Do básico ao profissional: aprende Photoshop para criação de logótipos, cartazes, identidade visual e muito mais.',
    category: 'design',
    price: 30000,
    duration: '50 horas',
    level: 'Iniciante',
    img: 'https://images.unsplash.com/photo-1626785774625-0b1c2c4eab67?w=600&q=80',
    emoji: '🎨',
    badge: null
  },
  {
    id: 4,
    title: 'Inglês do Zero ao Avançado',
    desc: 'Curso completo de inglês com foco em conversação, gramática, vocabulário de negócios e preparação para certificações internacionais.',
    category: 'idiomas',
    price: 28000,
    duration: '80 horas',
    level: 'Todos os Níveis',
    img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80',
    emoji: '🇬🇧',
    badge: 'Novo'
  },
  {
    id: 5,
    title: 'Programação Web: HTML, CSS e JavaScript',
    desc: 'Aprende a criar sites modernos e responsivos do zero com as tecnologias mais usadas no desenvolvimento web mundial.',
    category: 'tecnologia',
    price: 40000,
    duration: '70 horas',
    level: 'Iniciante',
    img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80',
    emoji: '💻',
    badge: null
  },
  {
    id: 6,
    title: 'Contabilidade e Fiscalidade em Angola',
    desc: 'Domine a contabilidade, o plano de contas angolano, impostos, declarações fiscais e a legislação tributária de Angola.',
    category: 'negocios',
    price: 32000,
    duration: '45 horas',
    level: 'Intermédio',
    img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80',
    emoji: '🧾',
    badge: null
  },
  {
    id: 7,
    title: 'Direito Empresarial Angolano',
    desc: 'Conheça as leis, contratos, propriedade intelectual e os aspectos jurídicos essenciais para operar um negócio em Angola.',
    category: 'juridico',
    price: 38000,
    duration: '55 horas',
    level: 'Intermédio',
    img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80',
    emoji: '⚖️',
    badge: null
  },
  {
    id: 8,
    title: 'Marketing Digital e Redes Sociais',
    desc: 'Estratégias de marketing digital, gestão de redes sociais, publicidade paga, SEO e criação de conteúdo para marcas.',
    category: 'negocios',
    price: 27000,
    duration: '35 horas',
    level: 'Todos os Níveis',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    emoji: '📱',
    badge: 'Tendência'
  },
  {
    id: 9,
    title: 'Enfermagem e Cuidados de Saúde',
    desc: 'Fundamentos de enfermagem, cuidados ao paciente, procedimentos clínicos e ética profissional na área da saúde.',
    category: 'saude',
    price: 45000,
    duration: '100 horas',
    level: 'Iniciante',
    img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80',
    emoji: '🏥',
    badge: null
  },
];

let cart = [];
let currentFilter = 'todos';
let editingCourseId = null;

// ============================================================
// ACTIVATION SYSTEM
// ============================================================
function checkActivation() {
  // Check if already activated in this session
  const activated = sessionStorage.getItem(ACTIVATION_KEY);
  if (activated === 'yes') return;

  // Check site start date
  let siteStart = localStorage.getItem(SITE_START_KEY);
  if (!siteStart) {
    siteStart = Date.now().toString();
    localStorage.setItem(SITE_START_KEY, siteStart);
  }

  const daysSinceStart = (Date.now() - parseInt(siteStart)) / (1000 * 60 * 60 * 24);

  if (daysSinceStart >= EXPIRY_DAYS) {
    document.getElementById('activation-overlay').classList.add('active');
  }
}

function submitActivationCode() {
  const code = document.getElementById('activation-code-input').value.trim();
  const errEl = document.getElementById('activation-error');
  if (code === ACTIVATION_CODE) {
    // Reset the timer
    localStorage.setItem(SITE_START_KEY, Date.now().toString());
    sessionStorage.setItem(ACTIVATION_KEY, 'yes');
    document.getElementById('activation-overlay').classList.remove('active');
    errEl.style.display = 'none';
    showToast('✅ Site activado com sucesso!', 'success');
  } else {
    errEl.style.display = 'block';
  }
}

document.getElementById('activation-code-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') submitActivationCode();
});

// ============================================================
// COURSES RENDERING
// ============================================================
function formatPrice(p) {
  return p.toLocaleString('pt-AO') + ' KZ';
}

function renderCourses(filter = 'todos') {
  const grid = document.getElementById('courses-grid');
  const filtered = filter === 'todos' ? courses : courses.filter(c => c.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-light);font-size:16px">Nenhum curso encontrado nesta categoria.</div>';
    return;
  }

  grid.innerHTML = filtered.map(course => {
    const inCart = cart.some(i => i.id === course.id);
    const imgHTML = course.img
      ? `<img class="card-img" src="${course.img}" alt="${course.title}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
      + `<div class="card-img-placeholder" style="display:none">${course.emoji || '📚'}</div>`
      : `<div class="card-img-placeholder">${course.emoji || '📚'}</div>`;

    return `
      <div class="course-card" data-category="${course.category}">
        <div class="card-img-wrap">
          ${imgHTML}
          ${course.badge ? `<div class="card-badge">${course.badge}</div>` : ''}
        </div>
        <div class="card-body">
          <div class="card-category">${getCategoryLabel(course.category)}</div>
          <div class="card-title">${course.title}</div>
          <div class="card-desc">${course.desc}</div>
          <div class="card-meta">
            <span>⏱ ${course.duration || '—'}</span>
            <span>📶 ${course.level || '—'}</span>
          </div>
          <div class="card-footer">
            <div class="card-price">${formatPrice(course.price)}<br><small>à vista</small></div>
            <button class="btn-cart ${inCart ? 'added' : ''}" onclick="addToCart(${course.id})">
              🛒 ${inCart ? 'Adicionado' : 'Comprar'}
            </button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function getCategoryLabel(cat) {
  const map = { tecnologia: '💻 Tecnologia', negocios: '💼 Negócios', design: '🎨 Design', saude: '🏥 Saúde', idiomas: '🌍 Idiomas', juridico: '⚖️ Jurídico', outros: '📦 Outros' };
  return map[cat] || cat;
}

function filterCourses(cat, el) {
  currentFilter = cat;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderCourses(cat);
}

// ============================================================
// CART
// ============================================================
function addToCart(id) {
  const course = courses.find(c => c.id === id);
  if (!course) return;
  if (cart.some(i => i.id === id)) {
    showToast('Curso já está no carrinho!');
    return;
  }
  cart.push(course);
  updateCartUI();
  renderCourses(currentFilter);
  showToast(`✅ "${course.title}" adicionado ao carrinho!`, 'success');
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
  renderCourses(currentFilter);
}

function updateCartUI() {
  document.getElementById('cart-count').textContent = cart.length;
  const list = document.getElementById('cart-items-list');
  const totalEl = document.getElementById('cart-total');

  if (cart.length === 0) {
    list.innerHTML = '<div class="cart-empty"><div class="empty-icon">🛒</div><p>O seu carrinho está vazio.</p></div>';
    totalEl.style.display = 'none';
    return;
  }

  list.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.img ? `<img src="${item.img}" style="width:100%;height:100%;border-radius:8px;object-fit:cover">` : item.emoji || '📚'}</div>
      <div class="cart-item-info">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑</button>
    </div>
  `).join('');

  const total = cart.reduce((s, i) => s + i.price, 0);
  document.getElementById('cart-total-price').textContent = formatPrice(total);
  totalEl.style.display = 'block';

  // Build WhatsApp message
  const items = cart.map(i => `- ${i.title}: ${formatPrice(i.price)}`).join('%0A');
  const msg = `Olá! Tenho interesse nos seguintes cursos da LGEST:%0A%0A${items}%0A%0ATotal: ${formatPrice(total)}%0A%0APor favor, como posso proceder com o pagamento?`;
  document.getElementById('checkout-wa-link').href = `https://wa.me/956147758?text=${msg}`;
}

function checkoutWhatsapp() {
  if (cart.length === 0) return;
  const total = cart.reduce((s, i) => s + i.price, 0);
  const items = cart.map(i => `- ${i.title}: ${formatPrice(i.price)}`).join('%0A');
  const msg = `Olá! Tenho interesse nos seguintes cursos da LGEST:%0A%0A${items}%0A%0ATotal: ${formatPrice(total)}%0A%0APor favor, como posso proceder com o pagamento?`;
  window.open(`https://wa.me/956147758?text=${msg}`, '_blank');
}

function openCart() {
  document.getElementById('cart-overlay').classList.add('open');
  document.getElementById('cart-sidebar').classList.add('open');
}

function closeCart() {
  document.getElementById('cart-overlay').classList.remove('open');
  document.getElementById('cart-sidebar').classList.remove('open');
}

// ============================================================
// ADMIN LOGIN
// ============================================================
function openAdminLogin() {
  document.getElementById('admin-login-overlay').classList.add('active');
}

function closeAdminLogin() {
  document.getElementById('admin-login-overlay').classList.remove('active');
  document.getElementById('login-error').style.display = 'none';
}

function doAdminLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-password').value;
  const errEl = document.getElementById('login-error');

  if (email === adminCreds.email && pass === adminCreds.password) {
    errEl.style.display = 'none';
    document.getElementById('admin-login-overlay').classList.remove('active');
    document.getElementById('main-site').style.display = 'none';
    document.getElementById('admin-panel').classList.add('active');
    renderAdminTable();
    updateDashboardStats();
  } else {
    errEl.style.display = 'block';
  }
}

document.getElementById('login-password').addEventListener('keydown', e => {
  if (e.key === 'Enter') doAdminLogin();
});

function doLogout() {
  document.getElementById('admin-panel').classList.remove('active');
  document.getElementById('main-site').style.display = '';
}

// ============================================================
// ADMIN PANEL
// ============================================================
function showAdminSection(name, el) {
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.admin-nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById(`admin-${name}`).classList.add('active');
  el.classList.add('active');
}

function updateDashboardStats() {
  document.getElementById('stat-total-cursos').textContent = courses.length;
  const cats = new Set(courses.map(c => c.category));
  document.getElementById('stat-categorias').textContent = cats.size;
}

function renderAdminTable() {
  const tbody = document.getElementById('admin-courses-tbody');
  tbody.innerHTML = courses.map(c => `
    <tr>
      <td><strong>${c.title}</strong></td>
      <td>${getCategoryLabel(c.category)}</td>
      <td>${formatPrice(c.price)}</td>
      <td>
        <button class="btn-edit" onclick="openEditCourse(${c.id})">✏️ Editar</button>
        <button class="btn-danger" onclick="deleteCourse(${c.id})">🗑 Eliminar</button>
      </td>
    </tr>
  `).join('');
}

function addNewCourse() {
  const title = document.getElementById('new-title').value.trim();
  const desc = document.getElementById('new-desc').value.trim();
  const cat = document.getElementById('new-cat').value;
  const price = parseInt(document.getElementById('new-price').value);
  const duration = document.getElementById('new-duration').value.trim();
  const level = document.getElementById('new-level').value;
  const img = document.getElementById('new-img').value.trim();
  const emoji = document.getElementById('new-emoji').value.trim() || '📚';

  if (!title || !desc || !price) {
    showToast('❌ Preencha todos os campos obrigatórios!');
    return;
  }

  const newId = courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1;
  courses.push({ id: newId, title, desc, category: cat, price, duration, level, img, emoji, badge: null });

  document.getElementById('new-title').value = '';
  document.getElementById('new-desc').value = '';
  document.getElementById('new-price').value = '';
  document.getElementById('new-duration').value = '';
  document.getElementById('new-img').value = '';
  document.getElementById('new-emoji').value = '';

  const successEl = document.getElementById('add-success');
  successEl.style.display = 'block';
  setTimeout(() => successEl.style.display = 'none', 3000);

  renderAdminTable();
  updateDashboardStats();
  showToast('✅ Curso adicionado com sucesso!', 'success');
}

function deleteCourse(id) {
  if (!confirm('Tem a certeza que deseja eliminar este curso?')) return;
  courses = courses.filter(c => c.id !== id);
  cart = cart.filter(i => i.id !== id);
  renderAdminTable();
  updateDashboardStats();
  updateCartUI();
  renderCourses(currentFilter);
  showToast('🗑 Curso eliminado.', 'success');
}

// EDIT COURSE
function openEditCourse(id) {
  const c = courses.find(x => x.id === id);
  if (!c) return;
  editingCourseId = id;
  document.getElementById('edit-course-id').value = id;
  document.getElementById('edit-title').value = c.title;
  document.getElementById('edit-desc').value = c.desc;
  document.getElementById('edit-cat').value = c.category;
  document.getElementById('edit-price').value = c.price;
  document.getElementById('edit-img').value = c.img || '';
  document.getElementById('edit-modal-overlay').classList.add('active');
}

function saveEditCourse() {
  const id = editingCourseId;
  const idx = courses.findIndex(c => c.id === id);
  if (idx === -1) return;
  courses[idx].title = document.getElementById('edit-title').value.trim();
  courses[idx].desc = document.getElementById('edit-desc').value.trim();
  courses[idx].category = document.getElementById('edit-cat').value.trim();
  courses[idx].price = parseInt(document.getElementById('edit-price').value) || courses[idx].price;
  courses[idx].img = document.getElementById('edit-img').value.trim();
  closeEditModal();
  renderAdminTable();
  renderCourses(currentFilter);
  showToast('✅ Curso actualizado!', 'success');
}

function closeEditModal() {
  document.getElementById('edit-modal-overlay').classList.remove('active');
  editingCourseId = null;
}

// CREDENTIALS
function updateCredentials() {
  const email = document.getElementById('new-email').value.trim();
  const pass = document.getElementById('new-pass').value;
  const confirm = document.getElementById('confirm-pass').value;
  const errEl = document.getElementById('cred-error');
  const successEl = document.getElementById('cred-success');
  errEl.style.display = 'none';
  successEl.style.display = 'none';

  if (!email && !pass) { errEl.textContent = 'Preencha pelo menos um campo.'; errEl.style.display = 'block'; return; }
  if (pass && pass !== confirm) { errEl.textContent = 'As senhas não coincidem!'; errEl.style.display = 'block'; return; }
  if (email.length > 0) adminCreds.email = email;
  if (pass.length > 0) adminCreds.password = pass;

  document.getElementById('new-email').value = '';
  document.getElementById('new-pass').value = '';
  document.getElementById('confirm-pass').value = '';
  successEl.style.display = 'block';
  setTimeout(() => successEl.style.display = 'none', 3000);
  showToast('✅ Credenciais actualizadas!', 'success');
}

// PALETTE
['primary','accent','accent2','bg'].forEach(name => {
  const picker = document.getElementById(`color-${name}`);
  const hex = document.getElementById(`color-${name}-hex`);
  picker.addEventListener('input', () => { hex.value = picker.value; });
  hex.addEventListener('input', () => { if (/^#[0-9a-fA-F]{6}$/.test(hex.value)) picker.value = hex.value; });
});

function applyColors() {
  const primary = document.getElementById('color-primary').value;
  const accent = document.getElementById('color-accent').value;
  const accent2 = document.getElementById('color-accent2').value;
  const bg = document.getElementById('color-bg').value;
  const root = document.documentElement;
  root.style.setProperty('--primary', primary);
  root.style.setProperty('--accent', accent);
  root.style.setProperty('--accent2', accent2);
  root.style.setProperty('--bg', bg);
  root.style.setProperty('--gradient', `linear-gradient(135deg, ${primary} 0%, ${adjustColor(primary, 20)} 100%)`);
  const successEl = document.getElementById('color-success');
  successEl.style.display = 'block';
  setTimeout(() => successEl.style.display = 'none', 2500);
  showToast('🎨 Cores aplicadas!', 'success');
}

function adjustColor(hex, amount) {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, (num >> 16) + amount);
  const g = Math.min(255, ((num >> 8) & 0x00FF) + amount);
  const b = Math.min(255, (num & 0x0000FF) + amount);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// ============================================================
// TOAST
// ============================================================
function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type}`;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
function menu(){
  let admin_sidebar = document.querySelector('.admin-sidebar')
  if (admin_sidebar.style.display !== 'none'){
    admin_sidebar.style.display = 'none'
  }
  else{
    admin_sidebar.style.display = 'block'
  }
}
// ============================================================
// INIT
// ============================================================
checkActivation();
renderCourses();
updateCartUI();

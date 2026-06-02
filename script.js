/* =============================================
   SMART STUDENT PORTAL — script.js
   Vidhata Kumar
   Shared JS for ALL pages
============================================= */

/* ─────────────────────────────────
   NAVIGATION — mobile hamburger
───────────────────────────────── */
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

/* ─────────────────────────────────
   MODULE 1 — PORTFOLIO
   Contact Form Validation
───────────────────────────────── */
function submitContact() {
  let valid = true;
  const name  = document.getElementById('c-name').value.trim();
  const email = document.getElementById('c-email').value.trim();
  const msg   = document.getElementById('c-msg').value.trim();

  document.querySelectorAll('.form-error').forEach(e => e.style.display = 'none');

  if (!name) {
    document.getElementById('err-name').style.display = 'block';
    valid = false;
  }
  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    document.getElementById('err-email').style.display = 'block';
    valid = false;
  }
  if (!msg) {
    document.getElementById('err-msg').style.display = 'block';
    valid = false;
  }

  if (valid) {
    document.getElementById('c-name').value  = '';
    document.getElementById('c-email').value = '';
    document.getElementById('c-msg').value   = '';
    const ok = document.getElementById('contact-msg');
    ok.style.display = 'block';
    setTimeout(() => ok.style.display = 'none', 4000);
  }
}

/* ─────────────────────────────────
   MODULE 2 — TO-DO LIST
───────────────────────────────── */
let todos      = JSON.parse(localStorage.getItem('vk-todos') || '[]');
let todoFilter = 'all';

function saveTodos() {
  localStorage.setItem('vk-todos', JSON.stringify(todos));
}

function addTodo() {
  const inp  = document.getElementById('todo-input');
  const text = inp.value.trim();
  if (!text) return;

  todos.unshift({
    id:   Date.now(),
    text: text,
    done: false,
    date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
  });

  saveTodos();
  renderTodos();
  inp.value = '';
}

function toggleTodo(id) {
  const t = todos.find(t => t.id === id);
  if (t) { t.done = !t.done; saveTodos(); renderTodos(); }
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  saveTodos();
  renderTodos();
}

function setFilter(f, el) {
  todoFilter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  renderTodos();
}

function renderTodos() {
  const list = document.getElementById('todo-list');
  if (!list) return;

  const filtered = todos.filter(t => {
    if (todoFilter === 'active') return !t.done;
    if (todoFilter === 'done')   return  t.done;
    return true;
  });

  if (!filtered.length) {
    list.innerHTML = '<div class="todo-empty">📭 No tasks here yet!</div>';
  } else {
    list.innerHTML = filtered.map(t => `
      <li class="todo-item ${t.done ? 'done' : ''}">
        <div class="todo-check ${t.done ? 'checked' : ''}" onclick="toggleTodo(${t.id})"></div>
        <span class="todo-text">${t.text}</span>
        <span class="todo-date">${t.date}</span>
        <button class="todo-del" onclick="deleteTodo(${t.id})" title="Delete">🗑</button>
      </li>
    `).join('');
  }

  const totalEl  = document.getElementById('stat-total');
  const activeEl = document.getElementById('stat-active');
  const doneEl   = document.getElementById('stat-done');
  if (totalEl)  totalEl.textContent  = todos.length;
  if (activeEl) activeEl.textContent = todos.filter(t => !t.done).length;
  if (doneEl)   doneEl.textContent   = todos.filter(t =>  t.done).length;
}

/* ─────────────────────────────────
   MODULE 3 — QUIZ
───────────────────────────────── */
const questions = [
  { q: "What does HTML stand for?",
    opts: ["HyperText Markup Language","High Tech Modern Language","HyperText Modern Links","HyperText Media Language"], ans: 0 },
  { q: "Which CSS property controls text size?",
    opts: ["text-size","font-style","font-size","text-height"], ans: 2 },
  { q: "Which JavaScript method selects an element by its ID?",
    opts: ["querySelector()","getElement()","getElementById()","selectById()"], ans: 2 },
  { q: "What does CSS stand for?",
    opts: ["Computer Style Sheets","Creative Style System","Cascading Style Sheets","Colorful Style Scripts"], ans: 2 },
  { q: "Which HTML tag is used for the largest heading?",
    opts: ["<h6>","<heading>","<h1>","<head>"], ans: 2 },
  { q: "Which layout model uses rows and columns in CSS?",
    opts: ["Flexbox","Float","Grid","Position"], ans: 2 }
];

let qIdx = 0, qScore = 0, answered = false;

function initQuiz() {
  qIdx = 0; qScore = 0;
  const main   = document.getElementById('quiz-main');
  const result = document.getElementById('quiz-result');
  if (main)   main.style.display   = 'block';
  if (result) result.style.display = 'none';
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  const q = questions[qIdx];
  const numEl     = document.getElementById('q-num');
  const scoreEl   = document.getElementById('q-score-live');
  const barEl     = document.getElementById('q-bar');
  const textEl    = document.getElementById('q-text');
  const feedEl    = document.getElementById('q-feedback');
  const nextEl    = document.getElementById('q-next');
  const optsEl    = document.getElementById('q-options');

  if (numEl)   numEl.textContent   = `Question ${qIdx + 1} of ${questions.length}`;
  if (scoreEl) scoreEl.textContent = `Score: ${qScore}`;
  if (barEl)   barEl.style.width   = `${(qIdx / questions.length) * 100}%`;
  if (textEl)  textEl.textContent  = q.q;
  if (feedEl)  feedEl.textContent  = '';
  if (nextEl)  nextEl.style.display = 'none';

  if (optsEl) {
    optsEl.innerHTML = q.opts.map((o, i) =>
      `<button class="quiz-opt" onclick="answerQ(${i})">${o}</button>`
    ).join('');
  }
}

function answerQ(i) {
  if (answered) return;
  answered = true;
  const q    = questions[qIdx];
  const btns = document.querySelectorAll('.quiz-opt');
  btns.forEach(b => b.disabled = true);
  btns[q.ans].classList.add('correct');

  const fb      = document.getElementById('q-feedback');
  const scoreEl = document.getElementById('q-score-live');
  const nextEl  = document.getElementById('q-next');

  if (i === q.ans) {
    qScore++;
    if (fb) { fb.textContent = '✅ Correct!'; fb.className = 'quiz-feedback ok'; }
  } else {
    btns[i].classList.add('wrong');
    if (fb) { fb.textContent = `❌ Wrong! Correct: "${q.opts[q.ans]}"`; fb.className = 'quiz-feedback no'; }
  }

  if (scoreEl) scoreEl.textContent = `Score: ${qScore}`;
  if (nextEl)  nextEl.style.display = 'flex';
}

function nextQuestion() {
  qIdx++;
  if (qIdx < questions.length) loadQuestion();
  else showResult();
}

function showResult() {
  const mainEl  = document.getElementById('quiz-main');
  const resEl   = document.getElementById('quiz-result');
  const fsEl    = document.getElementById('final-score');
  const ringEl  = document.getElementById('score-ring');
  const titleEl = document.getElementById('result-title');
  const msgEl   = document.getElementById('result-msg');

  if (mainEl) mainEl.style.display = 'none';
  if (resEl)  resEl.style.display  = 'block';
  if (fsEl)   fsEl.textContent     = `${qScore}/${questions.length}`;

  const pct = Math.round((qScore / questions.length) * 100);
  if (ringEl) ringEl.style.setProperty('--pct', `${pct}%`);

  const titles = ['Keep Trying! 💪','Good Effort! 👍','Well Done! 🎉','Excellent! 🌟'];
  const msgs   = [
    'Review the material and try again.',
    "You're getting there! A bit more practice.",
    'Great work, Vidhata!',
    "Perfect score! You're a web dev star! 🚀"
  ];
  const ti = pct < 40 ? 0 : pct < 60 ? 1 : pct < 90 ? 2 : 3;
  if (titleEl) titleEl.textContent = titles[ti];
  if (msgEl)   msgEl.textContent   = msgs[ti];
}

function restartQuiz() { initQuiz(); }

/* ─────────────────────────────────
   MODULE 4 — E-COMMERCE / SHOP
───────────────────────────────── */
const allProducts = [
  { id:1, name:'Scientific Calculator',  cat:'Study Tools',  price:899,  emoji:'🔢' },
  { id:2, name:'Laptop Stand',           cat:'Accessories',  price:1299, emoji:'💻' },
  { id:3, name:'Noise-Cancel Earbuds',   cat:'Audio',        price:2499, emoji:'🎧' },
  { id:4, name:'Sticky Notes Pack',      cat:'Stationery',   price:199,  emoji:'📝' },
  { id:5, name:'USB Study Lamp',         cat:'Lighting',     price:699,  emoji:'💡' },
  { id:6, name:'Programming Book',       cat:'Books',        price:549,  emoji:'📚' },
  { id:7, name:'Mechanical Keyboard',    cat:'Peripherals',  price:3499, emoji:'⌨️' },
  { id:8, name:'Graph Paper Notebook',   cat:'Stationery',   price:149,  emoji:'📓' }
];

let cart    = JSON.parse(localStorage.getItem('vk-cart') || '[]');
let searchQ = '';

function saveCart() {
  localStorage.setItem('vk-cart', JSON.stringify(cart));
  updateCartCount();
}

function filterProducts() {
  const inp = document.getElementById('search-input');
  searchQ = inp ? inp.value.toLowerCase() : '';
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const filtered = allProducts.filter(p =>
    p.name.toLowerCase().includes(searchQ) || p.cat.toLowerCase().includes(searchQ)
  );

  if (!filtered.length) {
    grid.innerHTML = '<p style="color:var(--muted);grid-column:1/-1;text-align:center;padding:40px">No products found.</p>';
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const inCart = cart.some(c => c.id === p.id);
    return `
      <div class="product-card">
        <div class="product-img">${p.emoji}</div>
        <div class="product-info">
          <div class="product-name">${p.name}</div>
          <div class="product-cat">${p.cat}</div>
          <div class="product-row">
            <span class="product-price">₹${p.price.toLocaleString()}</span>
            <button class="add-cart-btn ${inCart ? 'added' : ''}"
                    onclick="addToCart(${p.id})" id="cbtn-${p.id}">
              ${inCart ? '✓ Added' : '+ Cart'}
            </button>
          </div>
        </div>
      </div>`;
  }).join('');

  updateCartCount();
}

function addToCart(id) {
  const p = allProducts.find(p => p.id === id);
  if (!p) return;
  if (!cart.some(c => c.id === id)) { cart.push(p); saveCart(); }
  const btn = document.getElementById(`cbtn-${id}`);
  if (btn) { btn.textContent = '✓ Added'; btn.classList.add('added'); }
  updateCartCount();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  renderCart();
  renderProducts();
}

function updateCartCount() {
  document.querySelectorAll('#cart-count, #cart-count-btn').forEach(el => {
    el.textContent = cart.length;
  });
}

function openCart() {
  const overlay = document.getElementById('cart-overlay');
  const sidebar = document.getElementById('cart-sidebar');
  if (overlay) overlay.classList.add('open');
  if (sidebar) sidebar.classList.add('open');
  renderCart();
}

function closeCart() {
  const overlay = document.getElementById('cart-overlay');
  const sidebar = document.getElementById('cart-sidebar');
  if (overlay) overlay.classList.remove('open');
  if (sidebar) sidebar.classList.remove('open');
}

function renderCart() {
  const el = document.getElementById('cart-items-list');
  if (!el) return;

  if (!cart.length) {
    el.innerHTML = '<div class="cart-empty-msg">🛒<br><br>Your cart is empty.</div>';
    const totalEl = document.getElementById('cart-total');
    if (totalEl) totalEl.textContent = '₹0';
    return;
  }

  el.innerHTML = cart.map(p => `
    <div class="cart-item">
      <div class="cart-item-emoji">${p.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-price">₹${p.price.toLocaleString()}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${p.id})">🗑</button>
    </div>
  `).join('');

  const total = cart.reduce((sum, p) => sum + p.price, 0);
  const totalEl = document.getElementById('cart-total');
  if (totalEl) totalEl.textContent = `₹${total.toLocaleString()}`;
}

function checkout() {
  if (!cart.length) { alert('Your cart is empty!'); return; }
  const total = cart.reduce((sum, p) => sum + p.price, 0);
  alert(`🎉 Order placed! Total: ₹${total.toLocaleString()}\nThank you, Vidhata!`);
  cart = [];
  saveCart();
  renderCart();
  renderProducts();
  closeCart();
}

/* Store Login */
function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-pass').value.trim();
  let ok = true;

  const errEmail = document.getElementById('err-lemail');
  const errPass  = document.getElementById('err-lpass');
  if (errEmail) errEmail.style.display = 'none';
  if (errPass)  errPass.style.display  = 'none';

  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    if (errEmail) errEmail.style.display = 'block'; ok = false;
  }
  if (!pass) {
    if (errPass) errPass.style.display = 'block'; ok = false;
  }
  if (ok) {
    const successEl = document.getElementById('login-success');
    if (successEl) successEl.style.display = 'block';
    setTimeout(() => {
      const modal = document.getElementById('loginModal');
      if (modal) modal.classList.remove('open');
      if (successEl) successEl.style.display = 'none';
    }, 1800);
  }
}

/* ─────────────────────────────────
   INIT — Auto-run on page load
───────────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {
  updateCartCount();
  renderTodos();

  // Quiz init (only if quiz elements exist on this page)
  if (document.getElementById('quiz-main')) {
    initQuiz();
  }

  // Shop init (only if products grid exists on this page)
  if (document.getElementById('products-grid')) {
    renderProducts();
  }
});

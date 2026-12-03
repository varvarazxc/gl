// ===== это локалсторадж просто чтоб посмотрели всею.Таблица users → имя, телефон, email, пароль.Таблица orders → список товаров, общая сумма, дата.это структура которая должна бцть в будущей бд ее нужно делать уже когда будет вторая чпасть
const DB = {
  init: () => {
    if (!localStorage.getItem('lph_users')) localStorage.setItem('lph_users', JSON.stringify([]));
    if (!localStorage.getItem('lph_orders')) localStorage.setItem('lph_orders', JSON.stringify([]));
  },
  addUser: (user) => {
    const users = JSON.parse(localStorage.getItem('lph_users'));
    users.push(user);
    localStorage.setItem('lph_users', JSON.stringify(users));
  },
  findUser: (email) => {
    const users = JSON.parse(localStorage.getItem('lph_users'));
    return users.find(u => u.email === email);
  },
  addOrder: (order) => {
    const orders = JSON.parse(localStorage.getItem('lph_orders'));
    orders.push(order);
    localStorage.setItem('lph_orders', JSON.stringify(orders));
  },
  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem('lph_current_user'));
  },
  setCurrentUser: (user) => {
    if (user) {
      localStorage.setItem('lph_current_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('lph_current_user');
    }
  }
};
DB.init();


const CATS = [
  { id: 'all', name: 'Все товары' }, { id: 'combo', name: 'Комбо наборы'},
  { id: 'burgers', name: 'Бургеры и Сэндвичи'}, { id: 'wings', name: 'Крылышки и Наггетсы'},
  { id: 'sides', name: 'Гарниры и Закуски' }, { id: 'rolls', name: 'Роллы'},
  { id: 'drinks', name: 'Напитки' }, { id: 'desserts', name: 'Десерты'},
  { id: 'sauces', name: 'Соусы' }
];

const CAT_BG = { combo: '#fdeccd', burgers: '#f7d9b0', wings: '#f6c99f', sides: '#fdeec2', rolls: '#f3ddc2', drinks: '#d6ecf7', desserts: '#f9d9e2', sauces: '#efe3cf' };

const menu = [
  { name: 'Комбо «Гус»', desc: 'Бургер «Фринг», картофель фри, напиток 0,5 л', price: 490, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Хайзенберг»', desc: 'Двойной бургер, острые крылья, кола', price: 690, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Дж strokes»: 0', desc: '', price: 0, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Саламанка»', desc: 'Двойной бургер, наггетсы, лимонад «Фринг»', price: 640, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Братья»', desc: 'Сэндвич, луковые кольца, айс-ти', price: 540, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Голубое небо»', desc: 'Чикен-бургер, фри, десерт, напиток', price: 560, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Повар»', desc: '2 набора крылышек, картофель, соус, кола', price: 790, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Семейное»', desc: '4 бургера, 2 картофеля, 4 напитка', price: 1490, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Дуэт»', desc: '2 комбо по спеццене', price: 850, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Обеденное»', desc: 'Сэндвич, картофель, напиток. С 11 до 16', price: 350, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Ночное»', desc: 'Крылья, кольца, 2 соуса, 2 колы', price: 720, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Альбукерке»', desc: 'Бургер «Альбукерке», чили-фри, лимонад', price: 520, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Куриный микс»', desc: 'Наггетсы, стрипсы, картофель, соусы', price: 610, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Острое»', desc: 'Острый бургер, чили-фри, айс-ти', price: 580, cat: 'combo', emoji: '🍱' },
  { name: 'Комбо «Детское»', desc: 'Росетсы, картофель, сок, игрушка', price: 299, cat: 'combo', emoji: '🍱' },
  { name: 'Бургер «Хайзенберг»', desc: 'Двойная куриная котлета, острый соус', price: 380, cat: 'burgers', emoji: '🍔' },
  { name: 'Бургер «Фринг»', desc: 'Куриное филе, сыр чеддер, салат, томаты', price: 290, cat: 'burgers', emoji: '🍔' },
  { name: 'Сэндвич «Братья»', desc: 'Филе в панировке, соус ранч, булочка с кунжутом', price: 290, cat: 'burgers', emoji: '🍔' },
  { name: 'Чикенбургер Классик', desc: 'Классика с майонезом и салатом', price: 199, cat: 'burgers', emoji: '🍔' },
  { name: 'Двойной «Фринг»', desc: 'Две котлеты, двойной сыр', price: 390, cat: 'burgers', emoji: '🍔' },
  { name: 'Острый чикен', desc: 'Жгучий соус халапеньо', price: 320, cat: 'burgers', emoji: '🍔' },
  { name: 'Бургер «Лос Поллос»', desc: 'Фирменный соус и хрустящее филе', price: 340, cat: 'burgers', emoji: '🍔' },
  { name: 'Бургер «Альбукерке»', desc: 'Соус барбекю, лук, сыр', price: 330, cat: 'burgers', emoji: '🍔' },
  { name: 'Бургер «Голубое небо»', desc: 'С голубым сыром дорблю', price: 420, cat: 'burgers', emoji: '🍔' },
  { name: 'Крыло-бургер', desc: 'Крылышки в булочке с соусом', price: 360, cat: 'burgers', emoji: '🍔' },
  { name: 'Мини-бургер', desc: 'Для маленьких гостей', price: 149, cat: 'burgers', emoji: '🍔' },
  { name: 'Чикен-ролл Классик', desc: 'Лаваш, филе, соус, овощи', price: 249, cat: 'burgers', emoji: '🍔' },
  { name: 'Чикен-ролл Острый', desc: 'С чили-соусом', price: 259, cat: 'burgers', emoji: '🍔' },
  { name: 'Бургер с яйцом', desc: 'Завтрак с 7:00 до 11:00', price: 219, cat: 'burgers', emoji: '🍔' },
  { name: 'Бургер «Гриль»', desc: 'Котлета на гриле, овощи, фирменный соус', price: 430, cat: 'burgers', emoji: '🍔' },
  { name: 'Большой бургер «Гус»', desc: 'Большой бургер по-нашему', price: 449, cat: 'burgers', emoji: '🍔' },
  { name: 'Бургер веган', desc: 'Растительная котлета, соус на выбор', price: 299, cat: 'burgers', emoji: '🍔' },
  { name: 'Тост-сэндвич', desc: 'С сыром и ветчиной', price: 189, cat: 'burgers', emoji: '🍔' },
  { name: 'Филе-бургер без булочки', desc: 'Салатный лист вместо булочки', price: 269, cat: 'burgers', emoji: '🍔' },
  { name: 'Бургер «Саламанка»', desc: 'Двойная острота, халапеньо', price: 399, cat: 'burgers', emoji: '🍔' },
  { name: 'Крылышки «Абби» (6 шт)', desc: 'Острые, в фирменном соусе Фринга', price: 350, cat: 'wings', emoji: '🍗' },
  { name: 'Крылышки «Абби» (12 шт)', desc: 'Двойная порция острых крыльев', price: 650, cat: 'wings', emoji: '🍗' },
  { name: 'Крылышки барбекю (6 шт)', desc: 'Мягкий вкус барбекю', price: 340, cat: 'wings', emoji: '🍗' },
  { name: 'Крылышки медово-горчичные (6 шт)', desc: 'Сладко-острый вкус', price: 360, cat: 'wings', emoji: '🍗' },
  { name: 'Крылышки «Огонёк» (12 шт)', desc: 'Максимальная острота', price: 670, cat: 'wings', emoji: '🍗' },
  { name: 'Крылья баффало (6 шт)', desc: 'Классика баффало', price: 355, cat: 'wings', emoji: '🍗' },
  { name: 'Наггетсы (6 шт)', desc: 'Хрустящие, с соусом на выбор', price: 180, cat: 'wings', emoji: '🍗' },
  { name: 'Наггетсы (10 шт)', desc: 'Большая порция', price: 260, cat: 'wings', emoji: '🍗' },
  { name: 'Наггетсы (20 шт)', desc: 'Семейная порция', price: 480, cat: 'wings', emoji: '🍗' },
  { name: 'Стрипсы (3 шт)', desc: 'Нежное филе в панировке', price: 220, cat: 'wings', emoji: '🍗' },
  { name: 'Стрипсы (5 шт)', desc: 'Большая порция', price: 330, cat: 'wings', emoji: '🍗' },
  { name: 'Крылья «Орёл» (9 шт)', desc: 'Фирменный микс соусов', price: 480, cat: 'wings', emoji: '🍗' },
  { name: 'Куриные ножки (2 шт)', desc: 'Классические ножки гриль', price: 260, cat: 'wings', emoji: '🍗' },
  { name: 'Куриные ножки (4 шт)', desc: 'Большая порция', price: 470, cat: 'wings', emoji: '🍗' },
  { name: 'Шашлык куриный (3 шт)', desc: 'Мини-шашлычки на гриле', price: 350, cat: 'wings', emoji: '🍗' },
  { name: 'Фри с чили', desc: 'Картофель фри с чили-сырным соусом', price: 180, cat: 'sides', emoji: '🍟' },
  { name: 'Картофель фри малый', desc: 'Классический хрустящий', price: 99, cat: 'sides', emoji: '🍟' },
  { name: 'Картофель фри средний', desc: 'Большая порция', price: 149, cat: 'sides', emoji: '🍟' },
  { name: 'Картофель фри большой', desc: 'Целиком на компанию', price: 189, cat: 'sides', emoji: '🍟' },
  { name: 'Луковые кольца (6 шт)', desc: 'Хрустящая панировка', price: 180, cat: 'sides', emoji: '🧅' },
  { name: 'Луковые кольца (9 шт)', desc: 'Большая порция', price: 240, cat: 'sides', emoji: '🧅' },
  { name: 'Сырные палочки (4 шт)', desc: 'Сырные палочки в панировке', price: 199, cat: 'sides', emoji: '🧀' },
  { name: 'Начос с сыром', desc: 'Чипсы начос, сырный соус', price: 219, cat: 'sides', emoji: '🧀' },
  { name: 'Салат «Цезарь»', desc: 'С курицей и пармезаном', price: 259, cat: 'sides', emoji: '🥗' },
  { name: 'Салат овощной', desc: 'Свежие овощи', price: 149, cat: 'sides', emoji: '🥗' },
  { name: 'Кукуруза в стакане', desc: 'Со сливочным маслом', price: 99, cat: 'sides', emoji: '🌽' },
  { name: 'Картофель по-деревенски', desc: 'С кожурой и специями', price: 139, cat: 'sides', emoji: '🥔' },
  { name: 'Морковные палочки', desc: 'Со сливочным соусом', price: 119, cat: 'sides', emoji: '🥕' },
  { name: 'Яблочные дольки', desc: 'Свежие, без сахара', price: 89, cat: 'sides', emoji: '🍎' },
  { name: 'Рис с овощами', desc: 'Гарнир дня', price: 129, cat: 'sides', emoji: '🍚' },
  { name: 'Ролл с курицей', desc: 'Лаваш, филе, соус, овощи', price: 249, cat: 'rolls', emoji: '🌯' },
  { name: 'Ролл острый', desc: 'С чили-соусом', price: 259, cat: 'rolls', emoji: '🌯' },
  { name: 'Ролл «Цезарь»', desc: 'С пармезаном и соусом цезарь', price: 279, cat: 'rolls', emoji: '🌯' },
  { name: 'Ролл барбекю', desc: 'С соусом барбекю', price: 269, cat: 'rolls', emoji: '🌯' },
  { name: 'Ролл большой', desc: 'Двойное филе', price: 329, cat: 'rolls', emoji: '🌯' },
  { name: 'Ролл вегетарианский', desc: 'Только овощи и соус', price: 199, cat: 'rolls', emoji: '🌯' },
  { name: 'Ролл с сыром', desc: 'Хрустящий сырный', price: 289, cat: 'rolls', emoji: '🌯' },
  { name: 'Ролл мини', desc: 'Маленький формат', price: 149, cat: 'rolls', emoji: '🌯' },
  { name: 'Ролл терияки', desc: 'Соус терияки', price: 269, cat: 'rolls', emoji: '🌯' },
  { name: 'Ролл «Куско»', desc: 'Фирменный с копчёным сыром', price: 299, cat: 'rolls', emoji: '🌯' },
  { name: 'Лимонад «Фринг»', desc: 'Домашний лимонад без лишних добавок', price: 120, cat: 'drinks', emoji: '🥤' },
  { name: 'Лимонад «Голубое небо»', desc: 'Голубой, как небо над Альбукерке', price: 140, cat: 'drinks', emoji: '🥤' },
  { name: 'Кола 0,5 л', desc: 'Классическая', price: 110, cat: 'drinks', emoji: '🥤' },
  { name: 'Кола 1 л', desc: 'Большая', price: 180, cat: 'drinks', emoji: '🥤' },
  { name: 'Лимонад «Мята-лайм»', desc: 'Освежающий, с мятой', price: 130, cat: 'drinks', emoji: '🥤' },
  { name: 'Апельсиновый сок', desc: '100% сок', price: 139, cat: 'drinks', emoji: '🧃' },
  { name: 'Яблочный сок', desc: '100% сок', price: 129, cat: 'drinks', emoji: '🧃' },
  { name: 'Молочный коктейль ваниль', desc: 'Густой и сладкий', price: 169, cat: 'drinks', emoji: '🥛' },
  { name: 'Молочный коктейль шоколад', desc: 'С шоколадным сиропом', price: 169, cat: 'drinks', emoji: '🥛' },
  { name: 'Американо', desc: 'Горячий кофе', price: 129, cat: 'drinks', emoji: '☕' },
  { name: 'Капучино', desc: 'С молочной пенкой', price: 159, cat: 'drinks', emoji: '☕' },
  { name: 'Чай чёрный', desc: 'Горячий, с сахаром или без', price: 89, cat: 'drinks', emoji: '🍵' },
  { name: 'Айс-ти персик', desc: 'Холодный чай', price: 129, cat: 'drinks', emoji: '🧊' },
  { name: 'Вода 0,5 л', desc: 'Без газа', price: 69, cat: 'drinks', emoji: '💧' },
  { name: 'Горячий шоколад', desc: 'Густой, тёплый', price: 159, cat: 'drinks', emoji: '🍫' },
  { name: 'Мороженое-рожок', desc: 'Ванильное, в вафельном рожке', price: 99, cat: 'desserts', emoji: '🍦' },
  { name: 'Мороженое «Голубое небо»', desc: 'Голубая глазурь и вафельная крошка', price: 129, cat: 'desserts', emoji: '🍦' },
  { name: 'Пончик глазированный', desc: 'Классический', price: 89, cat: 'desserts', emoji: '🍩' },
  { name: 'Пончик шоколадный', desc: 'С шоколадной глазурью', price: 99, cat: 'desserts', emoji: '🍩' },
  { name: 'Яблочный пирог', desc: 'Тёплый, с корицей', price: 119, cat: 'desserts', emoji: '🥧' },
  { name: 'Печенье шоколадное (2 шт)', desc: 'Тёплое печенье', price: 79, cat: 'desserts', emoji: '🍪' },
  { name: 'Чизкейк', desc: 'Нью-Йоркский', price: 189, cat: 'desserts', emoji: '🍰' },
  { name: 'Маффин ванильный', desc: 'С шоколадной крошкой', price: 109, cat: 'desserts', emoji: '🧁' },
  { name: 'Брауни', desc: 'Шоколадный, влажный', price: 139, cat: 'desserts', emoji: '🍫' },
  { name: 'Фруктовый салат', desc: 'Свежие фрукты', price: 149, cat: 'desserts', emoji: '🍓' },
  { name: 'Соус «Фринг» (фирменный)', desc: 'Наш секретный рецепт', price: 59, cat: 'sauces', emoji: '🥣' },
  { name: 'Соус сырный', desc: 'Тёплый чеддер', price: 49, cat: 'sauces', emoji: '🥣' },
  { name: 'Соус чили', desc: 'Острый', price: 49, cat: 'sauces', emoji: '🥣' },
  { name: 'Соус барбекю', desc: 'Копчёный', price: 49, cat: 'sauces', emoji: '🥣' },
  { name: 'Соус ранч', desc: 'Нежный, с травами', price: 49, cat: 'sauces', emoji: '🥣' },
  { name: 'Кетчуп', desc: 'Классический', price: 39, cat: 'sauces', emoji: '🥣' },
  { name: 'Горчичный соус', desc: 'Медово-горчичный', price: 49, cat: 'sauces', emoji: '🥣' },
  { name: 'Соус халапеньо', desc: 'Очень острый', price: 59, cat: 'sauces', emoji: '🥣' },
  { name: 'Соус тартар', desc: 'К огурчикам', price: 49, cat: 'sauces', emoji: '🥣' },
  { name: 'Соус карри', desc: 'Пряный', price: 49, cat: 'sauces', emoji: '🥣' }
].map((item, i) => Object.assign({ id: i + 1 }, item));

let cart = {};
let currentCat = 'all';
let searchQuery = '';

const sidebar = document.getElementById('sidebar');
sidebar.innerHTML = CATS.map(c => `
  <div class="category-item ${c.id === 'all' ? 'active' : ''}" data-cat="${c.id}" onclick="filterProducts('${c.id}')">
    <span>${c.name}</span>
  </div>
`).join('');

function renderProducts() {
  const grid = document.getElementById('products-grid');
  const titleEl = document.getElementById('filter-title');
  let list = currentCat === 'all' ? menu : menu.filter(m => m.cat === currentCat);
  let title = (CATS.find(c => c.id === currentCat) || CATS[0]).name;

  const q = searchQuery.trim().toLowerCase();
  if (q) {
    list = menu.filter(m => m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q));
    title = 'Поиск: «' + searchQuery.trim() + '»';
  }

  titleEl.textContent = title;
  document.getElementById('count-total').textContent = list.length;

  if (list.length === 0) {
    grid.innerHTML = '<p class="no-results">Ничего не найдено. Гус в недоумении.</p>';
    return;
  }

  grid.innerHTML = list.map(item => `
    <div class="product-card">
      <div class="product-img" style="background: ${CAT_BG[item.cat]}">${item.emoji}</div>
      <div class="product-info">
        <h3 class="product-name">${item.name}</h3>
        <p class="product-desc">${item.desc}</p>
        <div class="product-footer">
          <span class="price">${item.price} ₽</span>
          <button class="add-to-cart" onclick="addToCart(${item.id})">В корзину</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterProducts(catId) {
  currentCat = catId;
  searchQuery = '';
  document.getElementById('search-input').value = '';
  document.querySelectorAll('.category-item').forEach(el => el.classList.toggle('active', el.dataset.cat === catId));
  renderProducts();
}

function onSearch() {
  searchQuery = document.getElementById('search-input').value;
  renderProducts();
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  updateCartUI();
}
function changeQty(id, delta) {
  cart[id] += delta;
  if (cart[id] <= 0) delete cart[id];
  updateCartUI();
}
function cartTotal() {
  return Object.keys(cart).reduce((s, id) => s + menu.find(m => m.id == id).price * cart[id], 0);
}
function updateCartUI() {
  const list = document.getElementById('cart-items-list');
  const ids = Object.keys(cart);
  let itemsCount = 0;

  if (ids.length === 0) {
    list.innerHTML = '<p class="cart-empty">Корзина пуста. Гус расстроен.</p>';
  } else {
    list.innerHTML = ids.map(id => {
      const item = menu.find(m => m.id == id);
      itemsCount += cart[id];
      return `
        <div class="cart-item">
          <span class="ci-name">${item.name}</span>
          <button class="qty-btn" onclick="changeQty(${id}, -1)">−</button>
          <span class="qty-num">${cart[id]}</span>
          <button class="qty-btn" onclick="changeQty(${id}, 1)">+</button>
          <span class="ci-total">${item.price * cart[id]} ₽</span>
        </div>
      `;
    }).join('');
  }
  document.getElementById('cart-count').textContent = itemsCount;
  document.getElementById('cart-total-val').textContent = cartTotal() + ' ₽';
  document.getElementById('order-form').classList.add('hidden');
  document.getElementById('order-success').classList.add('hidden');
}

function openCart() { document.getElementById('cart-panel').classList.add('open'); document.getElementById('cart-overlay').classList.add('active'); }
function closeCart() { document.getElementById('cart-panel').classList.remove('open'); document.getElementById('cart-overlay').classList.remove('active'); }
function showCheckout() { 
  if (Object.keys(cart).length === 0) return; 
  
  const currentUser = DB.getCurrentUser();
  if (currentUser) {
    document.getElementById('f-name').value = currentUser.name || '';
    document.getElementById('f-phone').value = currentUser.phone || '';
  }

  document.getElementById('order-form').classList.remove('hidden'); 
  document.getElementById('f-name').focus(); 
}

function submitOrder(e) {
  e.preventDefault();
  const promo = document.getElementById('f-promo').value.trim().toUpperCase();
  let total = cartTotal();
  if (promo === 'WERNERZIEGLER') total = Math.round(total * 0.9);
  closeCart();
  openPay(total);
}

function openOtherPart() { document.getElementById('other-overlay').classList.add('active'); }
function closeOtherPart() { document.getElementById('other-overlay').classList.remove('active'); }

function openAuth() { 
  document.getElementById('auth-overlay').classList.add('active'); 
  document.getElementById('auth-success').classList.add('hidden'); 
}
function closeAuth() { document.getElementById('auth-overlay').classList.remove('active'); }

function switchAuthTab(tab) {
  document.getElementById('tab-reg').classList.toggle('active', tab === 'reg');
  document.getElementById('tab-log').classList.toggle('active', tab === 'log');
  document.getElementById('auth-form-reg').classList.toggle('hidden', tab === 'log');
  document.getElementById('auth-form-log').classList.toggle('hidden', tab === 'reg');
}

function updateCount(inputId, counterId, max) {
  const val = document.getElementById(inputId).value;
  document.getElementById(counterId).textContent = val.length;
}

function submitRegistration(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value;
  const phone = document.getElementById('reg-phone').value;
  const email = document.getElementById('reg-email').value;
  const pass = document.getElementById('reg-pass').value;

  if (DB.findUser(email)) {
    alert('Пользователь с таким Email уже зарегистрирован!');
    return;
  }

  const newUser = { name, phone, email, pass, date: new Date().toLocaleString() };
  DB.addUser(newUser);
  DB.setCurrentUser(newUser);

  document.getElementById('auth-form-reg').classList.add('hidden');
  const s = document.getElementById('auth-success');
  s.classList.remove('hidden');
  s.querySelector('h3').textContent = 'Вы зарегистрированы!';
  s.querySelector('p').textContent = 'Добро пожаловать в семью, ' + name + '!';
  document.getElementById('auth-btn').textContent = 'Мой профиль';
  setTimeout(closeAuth, 2000);
}

function submitLogin(e) {
  e.preventDefault();
  const email = document.getElementById('log-email').value;
  const pass = document.getElementById('log-pass').value;
  const user = DB.findUser(email);

  if (!user || user.pass !== pass) {
    alert('Неверный Email или пароль!');
    return;
  }

  DB.setCurrentUser(user);
  document.getElementById('auth-form-log').classList.add('hidden');
  const s = document.getElementById('auth-success');
  s.classList.remove('hidden');
  s.querySelector('h3').textContent = 'Вы вошли!';
  s.querySelector('p').textContent = 'С возвращением, ' + user.name + '!';
  document.getElementById('auth-btn').textContent = 'Мой профиль';
  setTimeout(closeAuth, 2000);
}

function handleProfileClick() {
  const user = DB.getCurrentUser();
  if (user) {
    openProfile();
  } else {
    openAuth();
  }
}

function openProfile() {
  const user = DB.getCurrentUser();
  if (!user) return;
  
  document.getElementById('profile-name').textContent = user.name;
  document.getElementById('profile-phone').textContent = user.phone;
  document.getElementById('profile-email').textContent = user.email;
  
  document.getElementById('profile-overlay').classList.add('active');
}

function closeProfile() {
  document.getElementById('profile-overlay').classList.remove('active');
}

function logout() {
  DB.setCurrentUser(null);
  closeProfile();
  document.getElementById('auth-btn').textContent = 'Войти / Регистрация';
  alert('Вы вышли из аккаунта.');
}

function openPay(total) {
  document.getElementById('pay-total').textContent = total + ' ₽';
  document.getElementById('pay-overlay').classList.add('active');
  document.getElementById('pay-form').classList.remove('hidden');
  document.getElementById('pay-success').classList.add('hidden');
}
function closePay() { document.getElementById('pay-overlay').classList.remove('active'); }

function formatCard(input) {
  let val = input.value.replace(/\D/g, '').slice(0, 16);
  input.value = val.replace(/(.{4})/g, '$1 ').trim();
}
function formatExp(input) {
  let val = input.value.replace(/\D/g, '').slice(0, 4);
  if (val.length > 2) val = val.slice(0, 2) + '/' + val.slice(2);
  input.value = val;
}

function submitPayment(e) {
  e.preventDefault();
  
  const order = {
    items: cart,
    total: cartTotal(),
    date: new Date().toLocaleString()
  };
  DB.addOrder(order);

  document.getElementById('pay-form').classList.add('hidden');
  const s = document.getElementById('pay-success');
  s.classList.remove('hidden');
  cart = {};
  updateCartUI();
  setTimeout(closePay, 2500);
}

renderProducts();
updateCartUI();

const currentUser = DB.getCurrentUser();
if (currentUser) {
  document.getElementById('auth-btn').textContent = 'Мой профиль';
}
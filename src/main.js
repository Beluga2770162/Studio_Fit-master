import { appState, saveUser, getCurrentUser } from './data/products.js';
import { loadView } from './modules/views-loader.js';

class App {
  constructor() {
    this.activeCategory = 'all';
    this.searchTerm = '';
    this.init();
  }

  init() {
    getCurrentUser();
    this.renderPage('home');
  }

 
  navigateTo(page, param = null) {
    this.renderPage(page, param);
  }

  async renderPage(page, param = null) {
    await loadView(page);
    
    switch (page) {
      case 'catalog':   this.initCatalog(); break;
      case 'product':   this.initProductDetail(param); break;
      case 'cart':      this.renderCart(); break;
      case 'admin':     this.renderAdmin(); break;
      case 'checkout':  this.initCheckout(); break;
      case 'invoice':   this.renderInvoice(); break;
      case 'auction':   this.renderAuction(); break;
      case 'community': this.renderCommunity(); break;
    }
    window.scrollTo(0, 0);
  }

  initCatalog() {
    const input = document.getElementById('searchInput');
    if (input) {
      input.addEventListener('input', (e) => {
        this.searchTerm = e.target.value.toLowerCase();
        this.applyFilters();
      });
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeCategory = btn.dataset.category;
        this.applyFilters();
      };
    });
    this.applyFilters();
  }

  applyFilters() {
    const container = document.getElementById('catalogContainer');
    if (!container) return;

    const filtered = appState.products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(this.searchTerm);
      const matchCat = this.activeCategory === 'all' || p.category === this.activeCategory;
      return matchSearch && matchCat;
    });
    this.renderProducts(filtered, container);
  }

  renderProducts(products, container) {
    if (products.length === 0) {
      container.innerHTML = `<p style="color:#d4af37; grid-column:1/-1; text-align:center;">No hay resultados en el arsenal.</p>`;
      return;
    }

    container.innerHTML = products.map(p => `
      <div class="product-card" style="background:#0a0e27; border:1px solid #d4af37; border-radius:12px; padding:1.2rem; text-align:center; color:white; position:relative;">
        ${p.tag ? `<span style="position:absolute; top:10px; left:10px; background:#d4af37; color:black; padding:2px 8px; border-radius:5px; font-size:0.7rem; font-weight:bold;">${p.tag}</span>` : ''}
        <img src="${p.image}" onclick="app.navigateTo('product', ${p.id})" style="width:100%; height:160px; object-fit:cover; border-radius:8px; cursor:pointer;">
        <h3 style="color:#d4af37; font-size:1.1rem; margin:0.5rem 0;">${p.name}</h3>
        <p style="font-size:1.3rem; font-weight:bold; margin-bottom:1rem;">$${p.price}</p>
        <button onclick="app.addToCart(${p.id}, 1)" class="btn btn-primary" style="width:100%; cursor:pointer;">AÑADIR AL CARRITO</button>
      </div>`).join('');
  }

  
  initProductDetail(id) {
    const product = appState.products.find(p => p.id === parseInt(id));
    if (!product) return;

    document.getElementById('detImage').src = product.image;
    document.getElementById('detName').textContent = product.name;
    document.getElementById('detPrice').textContent = `$${product.price}`;
    document.getElementById('detDesc').textContent = product.description;

    const btnAdd = document.getElementById('btnAddCart');
    if (btnAdd) {
      btnAdd.onclick = () => {
        const qty = parseInt(document.getElementById('detQty').value) || 1;
        this.addToCart(product.id, qty);
      };
    }

    // Algoritmo de sugerencias cruzadas por categoría
    const related = appState.products
      .filter(item => item.category === product.category && item.id !== product.id)
      .slice(0, 3);

    const relatedContainer = document.getElementById('relatedContainer');
    if (relatedContainer) {
      relatedContainer.innerHTML = related.map(r => `
        <div onclick="app.navigateTo('product', ${r.id})" style="cursor:pointer; text-align:center; width:80px;">
          <img src="${r.image}" style="width:100%; height:60px; object-fit:cover; border-radius:5px; border:1px solid #333;">
          <p style="font-size:0.65rem; margin-top:5px; color:#aaa; overflow:hidden; white-space:nowrap; text-overflow:ellipsis;">${r.name}</p>
        </div>`).join('');
    }
  }


  addToCart(id, qty = 1) {
    const productId = parseInt(id);
    const existingItem = appState.cart.find(item => item.id === productId);

    if (existingItem) {
      existingItem.quantity += qty;
    } else {
      const product = appState.products.find(p => p.id === productId);
      if (product) {
        appState.cart.push({ ...product, quantity: qty });
      }
    }
    this.showAlert('success', `¡Añadido al carrito!`);
  }

  updateQuantity(id, delta) {
    const item = appState.cart.find(i => i.id === id);
    if (item) {
      item.quantity += delta;
      if (item.quantity <= 0) this.removeFromCart(id);
      else this.renderCart();
    }
  }

  renderCart() {
    const container = document.getElementById('cartContainer');
    if (!container) return;

    if (appState.cart.length === 0) {
      container.innerHTML = `<p style="color:#888; text-align:center; padding:3rem;">Tu carrito está vacío.</p>`;
      return;
    }

    const total = appState.cart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
    container.innerHTML = `
      <div style="background:#0a0e27; border:1px solid #d4af37; border-radius:12px; padding:1.5rem;">
        ${appState.cart.map(i => `
          <div style="display:flex; align-items:center; gap:15px; border-bottom:1px solid #222; padding:15px 0;">
            <img src="${i.image}" style="width:50px; height:50px; object-fit:cover; border-radius:5px;">
            <div style="flex-grow:1;">
              <h4 style="margin:0; color:#d4af37;">${i.name}</h4>
              <p style="margin:0; color:#888; font-size:0.8rem;">$${i.price} c/u</p>
            </div>
            <div style="display:flex; align-items:center; gap:10px; background:#050813; padding:5px 10px; border-radius:15px;">
              <button onclick="app.updateQuantity(${i.id}, -1)" style="color:#d4af37; background:none; border:none; cursor:pointer;">-</button>
              <span style="font-weight:bold; color:white;">${i.quantity}</span>
              <button onclick="app.updateQuantity(${i.id}, 1)" style="color:#d4af37; background:none; border:none; cursor:pointer;">+</button>
            </div>
            <div style="min-width:70px; text-align:right;">$${i.price * i.quantity}</div>
            <button onclick="app.removeFromCart(${i.id})" style="background:none; border:none; color:#ff4d4d; cursor:pointer;"><i class="fas fa-trash"></i></button>
          </div>`).join('')}
        <div style="margin-top:20px; text-align:right;">
          <h2 style="color:#d4af37; margin-bottom:1rem;">Total: $${total}</h2>
          <button onclick="app.navigateTo('checkout')" class="btn btn-primary" style="width:100%; padding:12px;">IR A PAGAR</button>
        </div>
      </div>`;
  }

  removeFromCart(id) {
    appState.cart = appState.cart.filter(i => i.id !== id);
    this.renderCart();
  }

  
  initCheckout() {
    const total = appState.cart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
    const totalEl = document.getElementById('checkoutTotal');
    
    if (total === 0) {
      this.showAlert('error', 'No tienes artículos para facturar.');
      this.navigateTo('catalog');
      return;
    }
    if (totalEl) totalEl.textContent = `$${total}`;
  }

  togglePaymentMethod(method) {
    document.querySelectorAll('.pay-method-form').forEach(f => f.style.display = 'none');
    const selectedForm = document.getElementById(`form-${method}`);
    if (selectedForm) selectedForm.style.display = 'block';
  }

  processPayment(event) {
    event.preventDefault();
    this.showAlert('success', 'Validando transacción con la pasarela...');
    const btn = event.target.querySelector('button[type="submit"]');
    if (btn) {
      btn.disabled = true;
      btn.textContent = "PROCESANDO PAGO SEGURADO...";
    }

    setTimeout(() => {
      const total = appState.cart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
      const orderId = `ORD-${Math.floor(Math.random() * 9000) + 1000}`;
      const customerName = document.getElementById('payName')?.value || appState.currentUser?.name || 'Guerrero Invitado';
      
      const newOrder = { 
        id: orderId, 
        customer: customerName, 
        date: new Date().toISOString().split('T')[0], 
        total: total, 
        status: 'Pagado',
        items: [...appState.cart]
      };

      appState.orders.push(newOrder);
      appState.currentInvoice = newOrder; 
      appState.cart = []; 

      this.showAlert('success', `Transacción autorizada. Código: ${orderId}`);
      this.navigateTo('confirmation');
    }, 2000);
  }

  renderInvoice() {
    const inv = appState.currentInvoice;
    if (!inv) { this.navigateTo('home'); return; }
    
    document.getElementById('invFolio').textContent = inv.id;
    document.getElementById('invDate').textContent = inv.date;
    document.getElementById('invName').textContent = inv.customer;
    document.getElementById('invTotal').textContent = `$${inv.total}`;
    
    document.getElementById('invItems').innerHTML = inv.items.map(i => 
      `<div style="display:flex; justify-content:space-between; border-bottom:1px solid #eee; padding:8px 0; color:black;">
        <span>${i.quantity}x ${i.name}</span><span>$${i.price * i.quantity}</span>
      </div>`
    ).join('');
  }


  renderAuction() {
    const container = document.getElementById('auctionApp');
    if (!container) return;
    container.innerHTML = `
      <img src="${appState.auction.image}" style="width:100%; max-height:280px; object-fit:cover; border-radius:10px; border:1px solid #333;">
      <h2 style="color:#d4af37; margin:15px 0 5px;">${appState.auction.itemName}</h2>
      <p style="color:#888; margin:0 0 15px;">Pujador líder: <strong style="color:white;">${appState.auction.leader}</strong></p>
      <h1 style="color:#4CAF50; margin:10px 0;">Oferta Actual: $${appState.auction.currentBid}</h1>
      <div style="display:flex; gap:10px; margin-top:20px; justify-content:center;">
        <input type="number" id="bidAmount" value="${appState.auction.currentBid + 50}" min="${appState.auction.currentBid + 10}" style="padding:12px; width:120px; background:#050813; color:white; border:1px solid #d4af37; border-radius:5px; font-weight:bold; text-align:center;">
        <button onclick="app.placeBid()" class="btn btn-primary" style="padding:12px 25px;">INGRESAR PUJA</button>
      </div>
    `;
  }

  placeBid() {
    const bidInput = document.getElementById('bidAmount');
    const bid = parseInt(bidInput.value);
    if (bid > appState.auction.currentBid) {
      appState.auction.currentBid = bid;
      appState.auction.leader = appState.currentUser?.name || 'César Wacho';
      this.renderAuction();
      this.showAlert('success', '¡Tu puja ha sido registrada como líder!');
    } else {
      this.showAlert('error', 'La oferta debe superar el valor actual.');
    }
  }

  renderCommunity() {
    const list = document.getElementById('commentsList');
    if (!list) return;
    list.innerHTML = appState.comments.map(c => `
      <div style="background:#0a0e27; padding:15px; border-radius:10px; margin-bottom:15px; border-left:4px solid #d4af37; border-top:1px solid #222;">
        <h4 style="margin:0; color:#d4af37;">${c.user} <span style="color:#555; font-size:0.8rem; font-weight:normal; margin-left:10px;">${c.date}</span></h4>
        <p style="margin:8px 0 0; color:#ddd; font-style:italic;">"${c.text}"</p>
      </div>
    `).join('');
  }

  postComment(event) {
    event.preventDefault();
    const input = document.getElementById('newComment');
    if (!input) return;
    
    appState.comments.unshift({ 
      user: appState.currentUser?.name || 'Guerrero Anónimo', 
      text: input.value, 
      date: new Date().toISOString().split('T')[0] 
    });
    this.renderCommunity();
    event.target.reset();
    this.showAlert('success', 'Comentario añadido al muro de la comunidad.');
  }

  switchAdminTab(tab) {
    const productsSec = document.getElementById('section-products');
    const ordersSec = document.getElementById('section-orders');
    const title = document.getElementById('adminTitle');
    const tabProd = document.getElementById('tab-products');
    const tabOrd = document.getElementById('tab-orders');

    if (tab === 'products') {
      if (productsSec) productsSec.style.display = 'block';
      if (ordersSec) ordersSec.style.display = 'none';
      if (title) title.textContent = "Gestión de Productos";
      if (tabProd) { tabProd.style.color = "#d4af37"; tabProd.style.background = "rgba(212, 175, 55, 0.1)"; }
      if (tabOrd) { tabOrd.style.color = "#888"; tabOrd.style.background = "transparent"; }
      this.renderAdmin();
    } else {
      if (productsSec) productsSec.style.display = 'none';
      if (ordersSec) ordersSec.style.display = 'block';
      if (title) title.textContent = "Historial de Pedidos";
      if (tabProd) { tabProd.style.color = "#888"; tabProd.style.background = "transparent"; }
      if (tabOrd) { tabOrd.style.color = "#d4af37"; tabOrd.style.background = "rgba(212, 175, 55, 0.1)"; }
      this.renderOrders();
    }
  }

  renderAdmin() {
    const table = document.getElementById('adminTable');
    if (!table) return;
    
    document.getElementById('countProd').textContent = appState.products.length;
    document.getElementById('countOrders').textContent = appState.orders.length;

    table.innerHTML = appState.products.map(p => `
      <tr style="border-bottom: 1px solid #222;">
        <td style="padding:15px; display:flex; align-items:center; gap:12px;">
          <img src="${p.image}" style="width:40px; height:40px; object-fit:cover; border-radius:6px; border:1px solid #333;"> ${p.name}
        </td>
        <td style="padding:15px; text-transform:capitalize;">${p.category}</td>
        <td style="padding:15px; color:#d4af37; font-weight:bold;">$${p.price}</td>
        <td style="padding:15px; text-align:center;">
          <button onclick="app.openProductModal(${p.id})" style="background:none; border:none; color:#d4af37; cursor:pointer; font-size:1.1rem; margin-right:15px;"><i class="fas fa-edit"></i></button>
          <button onclick="app.deleteProduct(${p.id})" style="background:none; border:none; color:#ff4d4d; cursor:pointer; font-size:1.1rem;"><i class="fas fa-trash"></i></button>
        </td>
      </tr>`).join('');
  }

  renderOrders() {
    const table = document.getElementById('ordersTable');
    if (!table) return;
    
    document.getElementById('countOrders').textContent = appState.orders.length;

    table.innerHTML = appState.orders.map(o => `
      <tr style="border-bottom:1px solid #222;">
        <td style="padding:15px; font-family:monospace; color:#d4af37;">${o.id}</td>
        <td style="padding:15px;">${o.customer}</td>
        <td style="padding:15px; font-weight:bold;">$${o.total}</td>
        <td style="padding:15px; text-align:center;">
          <span style="padding:4px 12px; border-radius:20px; font-size:0.75rem; background:${this.getStatusColor(o.status)}; color:black; font-weight:bold;">
            ${o.status.toUpperCase()}
          </span>
        </td>
      </tr>`).join('');
  }

  getStatusColor(status) {
    switch (status) {
      case 'Pagado':    return '#4CAF50';
      case 'Entregado': return '#2196F3';
      case 'Pendiente': return '#FFC107';
      default:          return '#888';
    }
  }

  openProductModal(id = null) {
    const modal = document.getElementById('productModal');
    if (!modal) return;
    modal.style.display = 'flex';
    
    if (id) {
      const p = appState.products.find(prod => prod.id === id);
      document.getElementById('modalTitle').textContent = "Editar Producto";
      document.getElementById('formProductId').value = p.id;
      document.getElementById('prodName').value = p.name;
      document.getElementById('prodPrice').value = p.price;
      document.getElementById('prodImage').value = p.image;
    } else {
      document.getElementById('modalTitle').textContent = "Añadir Producto";
      document.getElementById('productModal').querySelector('form').reset();
      document.getElementById('formProductId').value = "";
    }
  }

  closeProductModal() { 
    document.getElementById('productModal').style.display = 'none'; 
  }

  handleProductSubmit(event) {
    event.preventDefault();
    const idValue = document.getElementById('formProductId').value;
    const data = {
      name: document.getElementById('prodName').value,
      price: parseFloat(document.getElementById('prodPrice').value),
      image: document.getElementById('prodImage').value,
      category: 'suplementos',
      tag: 'Nuevo'
    };

    if (idValue) {
      const idx = appState.products.findIndex(p => p.id === parseInt(idValue));
      appState.products[idx] = { ...appState.products[idx], ...data };
      this.showAlert('success', 'Producto modificado con éxito.');
    } else {
      appState.products.push({ ...data, id: Date.now() });
      this.showAlert('success', 'Producto agregado al inventario.');
    }
    this.closeProductModal();
    this.renderAdmin();
  }

  deleteProduct(id) {
    if (confirm('¿Seguro que deseas eliminar este producto de la base de datos?')) {
      appState.products = appState.products.filter(p => p.id !== id);
      this.renderAdmin();
    }
  }

  handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    saveUser({ name: 'César Wacho', email: email });
    this.showAlert('success', 'Acceso autorizado. ¡Bienvenido!');
    this.navigateTo('home');
  }

  handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPass').value;

    if (pass.length < 6) {
      this.showAlert('error', 'La clave requiere un nivel de entropía mayor (mínimo 6 caracteres).');
      return;
    }

    saveUser({ name: name, email: email });
    this.showAlert('success', 'Cuenta de usuario creada con éxito.');
    setTimeout(() => this.navigateTo('catalog'), 1200);
  }

  showAlert(type, message) {
    const alert = document.createElement('div');
    alert.style.cssText = `position:fixed; top:85px; right:20px; padding:12px 22px; background:#0a0e27; border:1px solid #d4af37; color:white; z-index:100000; border-radius:8px; font-weight:600; font-size:0.9rem; box-shadow:0 10px 25px rgba(0,0,0,0.4);`;
    alert.textContent = message;
    document.body.appendChild(alert);
    setTimeout(() => alert.remove(), 2500);
  }
}

window.app = new App();
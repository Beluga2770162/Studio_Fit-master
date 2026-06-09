import { getCurrentUser } from '../data/products.js';

const views = {
  home: '/src/views/home.html',
  catalog: '/src/views/catalog.html',
  about: '/src/views/about.html',
  classes: '/src/views/classes.html',
  contact: '/src/views/contact-page.html',
  login: '/src/views/login.html',
  register: '/src/views/register.html', 
  profile: '/src/views/profile.html',
  admin: '/src/views/admin.html',
  cart: '/src/views/cart.html',
  checkout: '/src/views/checkout.html', 
  auction: '/src/views/auction.html',
  community: '/src/views/community.html',
  confirmation: '/src/views/confirmation.html',
  invoice: '/src/views/invoice.html'
};

export async function loadView(viewName) {
  const viewPath = views[viewName];
  if (!viewPath) return;
  try {
    const r = await fetch(viewPath);
    const html = await r.text();
    document.getElementById('app').innerHTML = html;
    updateHeaderNav();
  } catch (e) { 
    console.error("Error cargando vista:", e); 
  }
}

export function updateHeaderNav() {
  const u = getCurrentUser();
  const link = document.getElementById('profile-link');
  if (link) { 
    link.textContent = u ? 'Mi Perfil' : 'Iniciar Sesión'; 
  }
}
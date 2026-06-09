// 1. Base de datos con los 8 productos originales
export const productsData = [
  { 
    id: 1, 
    name: 'Creatina Birdman', 
    price: 349, 
    category: 'suplementos', 
    tag: 'Oferta', 
    image: 'https://imgs.search.brave.com/PMGO5PGxkriGhN-scgM6hBhrDOWy7HStz-V5NkP9yTQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tdXRy/aS5teC9jZG4vc2hv/cC9wcm9kdWN0cy9i/aXJkbWFuLXBlcmZv/cm1hbmNlLWNyZWF0/aW5hLW1vbm9oaWRy/YXRhZGEtNDUwLWdy/LTI4NTcwNjA3NDUy/MjQ3XzkwMHhfZjM1/YzI4ODQtYzlhYi00/ZTc0LWE0NmEtMjEx/Y2U2NGNmNTI0LnBu/Zz92PTE2NzgyOTk2/OTUmd2lkdGg9MTk0/Ng', 
    description: 'Creatina monohidratada de alta pureza para fuerza explosiva.' 
  },
  { 
    
    id: 2, 
    name: 'Proteína Whey', 
    price: 499, 
    category: 'suplementos', 
    tag: 'Nuevo', 
    image: 'https://imgs.search.brave.com/Ku4KRXqmYQGQwPXvPh84QlzVGQugqOYVc3lhU2gekSk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9odHRw/Mi5tbHN0YXRpYy5j/b20vRF9OUV9OUF82/MTQ5OTItTUxBOTk1/NzA3NDgxNzhfMTIy/MDI1LU8ud2VicA', 
    description: 'Proteína de suero aislada para una recuperación muscular óptima.' 
  },
  { 
    id: 3, 
    name: 'BCAA 3000', 
    price: 299, 
    category: 'suplementos', 
    tag: '', 
    image: 'https://imgs.search.brave.com/_vnlmA-nNEYCdkOhgYPHX2HndZQP4aY2SY2aw_eX2Iw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmVi/YXlpbWcuY29tL2lt/YWdlcy9nL2lDRUFB/T1N3VVhSbkVYUWsv/cy1sNTAwLmpwZw', 
    description: 'Aminoácidos esenciales para proteger tus músculos durante el entreno.' 
  },
  { 
    id: 4, 
    name: 'Playera Compresión', 
    price: 399, 
    category: 'ropa', 
    tag: 'Nuevo', 
    image: 'https://imgs.search.brave.com/N9dtQ59O05P7CWNeFrDGqWt55C6VdHUTxgpRDTKeLfw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzExLzU2LzE0LzE4/LzM2MF9GXzExNTYx/NDE4MDVfQWhHVHJi/YVc0ZEV2ZVRaU0Qw/cWJIUWl4NnpVazQ0/WEcuanBn', 
    description: 'Tela transpirable de alto rendimiento para entrenamientos intensos.' 
  },
  { 
    id: 5, 
    name: 'Straps Pro', 
    price: 249, 
    category: 'accesorios', 
    tag: 'Oferta', 
    image: 'https://imgs.search.brave.com/oglzMZoRBcnLVtXlQtaDGLO9Rj6x1td6RI3iPY9zrY0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Z2FyYWdlZ3ltcmV2/aWV3cy5jb20vd3At/Y29udGVudC91cGxv/YWRzLzIwMjQvMDEv/ZWxlbWVudDI2X3dl/aWdodGxpZnRpbmdf/c3RyYXBzLmpwZw', 
    description: 'Correas de levantamiento con agarre extra para pesos máximos.' 
  },
  { 
    id: 6, 
    name: 'Cuerda Saltar', 
    price: 199, 
    category: 'accesorios', 
    tag: '', 
    image: 'https://imgs.search.brave.com/_A__i6HjbUmF3hhoFDnhZJP4-Ssx3uoHZZCRLOUxC-4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9odHRw/Mi5tbHN0YXRpYy5j/b20vRF9RX05QXzJY/Xzk1NzA3Mi1NTE05/MTg5MjMzOTc1N18w/OTIwMjUtVi1jdWVy/ZGEtcGFyYS1zYWx0/YXItY3Jvc3NmaXQt/Ym94LWd5bS1saWdl/cmEtcHJvZmVzaW9u/YWwtMzYwLndlYnA', 
    description: 'Cuerda de velocidad ajustable para quemar grasa y mejorar agilidad.' 
  },
  { 
    id: 7, 
    name: 'Guantes Grip', 
    price: 229, 
    category: 'accesorios', 
    tag: '', 
    image: 'https://imgs.search.brave.com/2bekbSTt5f57jXS4ZPqmeMUG6BhPcBOggMqWkTbGrmc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9odHRw/Mi5tbHN0YXRpYy5j/b20vRF9RX05QXzJY/Xzc1MjgyNy1DQlQ3/MzExNzIwMDk5MV8x/MTIwMjMtVi1ndWFu/dGVzLWRlLWd5bS1j/b24tbXVuZXF1ZXJh/c2d1YW50ZXMtZ2lt/bmFzaW8tcGFyYS1o/b21icmVzLndlYnA', 
    description: 'Guantes con muñequera integrada para máxima protección.' 
  },
  { 
    id: 8, 
    name: 'Cinturón Gym', 
    price: 549, 
    category: 'accesorios', 
    tag: 'Nuevo', 
    image: 'https://imgs.search.brave.com/fWdqTGw-UMLPndFuhPfEUQy-BP1Pz7BOs29x4Uyj2Cg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9odHRw/Mi5tbHN0YXRpYy5j/b20vRF9RX05QXzJY/XzcxMDg5NC1NTE00/NTkyODMwNzUxNV8w/NTIwMjEtVi1mYWph/LWNpbnR1cm9uLWRl/cG9ydGl2YS1jcm9z/c2ZpdC1neW0ud2Vi/cA', 
    description: 'Soporte lumbar de cuero genuino para sentadillas y peso muerto.' 
  }
];

export const appState = {
  isLoggedIn: false,
  currentUser: null,
  products: [...productsData],
  cart: [],
  orders: [],
  comments: [
    { user: 'Abraham Simpson', text: 'Yo sabia te conocia, te di un plato de avena en el 47', date: '2026-06-08' }
  ],
  auction: { 
    id: 1, 
    itemName: 'Kit de Pesas Premium (Edición Limitada)', 
    currentBid: 1200, 
    leader: 'Sistema', 
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=500' 
  },
  currentInvoice: null
};

export const saveUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
  appState.currentUser = user;
  appState.isLoggedIn = true;
};

export const getCurrentUser = () => {
  const saved = localStorage.getItem('user');
  if (saved) {
    appState.currentUser = JSON.parse(saved);
    appState.isLoggedIn = true;
    return appState.currentUser;
  }
  return null;
};

export const getProductById = (id) => {
  return appState.products.find(p => p.id === parseInt(id));
};
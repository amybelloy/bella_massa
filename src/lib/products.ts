export interface Product {
  id: string;
  name: string;
  category: 'Tradicionais' | 'Especiais' | 'Doces' | 'Bebidas';
  price: number;
  desc: string;
  image: string;
}

export const PRODUTOS: Product[] = [
  // Tradicionais
  { 
    id: '1', 
    name: 'Marguerita', 
    category: 'Tradicionais', 
    price: 55, 
    desc: 'Mussarela, tomate e manjericão fresco.', 
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: '2', 
    name: 'Calabresa', 
    category: 'Tradicionais', 
    price: 50, 
    desc: 'Calabresa fatiada, cebola e azeitonas.', 
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 'mussa', 
    name: 'Mussarela', 
    category: 'Tradicionais', 
    price: 48, 
    desc: 'Generosa camada de mussarela sobre molho artesanal.', 
    image: 'https://images.unsplash.com/photo-1571066811602-716837d681de?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 'portu', 
    name: 'Portuguesa', 
    category: 'Tradicionais', 
    price: 60, 
    desc: 'Presunto, queijo, ovos, cebola, azeitonas e ervilhas.', 
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 'frang', 
    name: 'Frango com Catupiry', 
    category: 'Tradicionais', 
    price: 58, 
    desc: 'Frango desfiado temperado coberto com autêntico Catupiry.', 
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop' 
  },

  // Especiais
  { 
    id: '3', 
    name: 'Pepperoni Premium', 
    category: 'Especiais', 
    price: 62, 
    desc: 'Pepperoni duplo e parmesão.', 
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: '4', 
    name: 'Quatro Queijos', 
    category: 'Especiais', 
    price: 65, 
    desc: 'Mussarela, provolone, gorgonzola e catupiry.', 
    image: 'https://images.unsplash.com/photo-1513442542250-854d436a73f2?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 'parma', 
    name: 'Parma e Rúcula', 
    category: 'Especiais', 
    price: 72, 
    desc: 'Presunto di Parma fininho, mussarela de búfala e rúcula.', 
    image: 'https://images.unsplash.com/photo-1506280754576-f6fa8a873ce4?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 'cogu', 
    name: 'Cogumelos Trufados', 
    category: 'Especiais', 
    price: 75, 
    desc: 'Mix de cogumelos, azeite trufado e queijo brie.', 
    image: 'https://plus.unsplash.com/premium_photo-1675103909712-47525287e07a?q=80&w=600&auto=format&fit=crop' 
  },

  // Doces
  { 
    id: '5', 
    name: 'Brigadeiro', 
    category: 'Doces', 
    price: 45, 
    desc: 'Chocolate ao leite com granulado.', 
    image: 'https://images.unsplash.com/photo-1576458088443-04a19bb13da6?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 'nut', 
    name: 'Morango com Nutella', 
    category: 'Doces', 
    price: 55, 
    desc: 'Generosa camada de Nutella e morangos frescos fatiados.', 
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 'bana', 
    name: 'Banana Nevada', 
    category: 'Doces', 
    price: 42, 
    desc: 'Rodelas de banana com canela e leite condensado moça.', 
    image: 'https://images.unsplash.com/photo-1560801619-01d21dc4de63?q=80&w=600&auto=format&fit=crop' 
  },

  // Bebidas
  { 
    id: '6', 
    name: 'Refrigerante 2L', 
    category: 'Bebidas', 
    price: 15, 
    desc: 'Coca-cola geladinha.', 
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 'suco', 
    name: 'Suco de Uva 1L', 
    category: 'Bebidas', 
    price: 22, 
    desc: 'Suco de uva integral sem adição de açúcares.', 
    image: 'https://images.unsplash.com/photo-1613478881404-1801c0be1bba?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 'cerv', 
    name: 'Cerveja Artesanal', 
    category: 'Bebidas', 
    price: 25, 
    desc: 'Cerveja IPA local 500ml gelada.', 
    image: 'https://images.unsplash.com/photo-1585228581023-e18ddf0c76ce?q=80&w=600&auto=format&fit=crop' 
  }
];

'use client';

import { useState } from 'react';
import { useCart } from '@/store/useCart';
import { Plus, Search } from 'lucide-react';

const CATEGORIAS = ['Todas', 'Tradicionais', 'Especiais', 'Doces', 'Bebidas'];

import { PRODUTOS, Product } from '@/lib/products';

export default function Cardapio() {
  const [activeTab, setActiveTab] = useState('Todas');
  const [search, setSearch] = useState('');
  const [addedPopup, setAddedPopup] = useState<string | null>(null);
  const { addItem } = useCart();

  const filteredProducts = PRODUTOS.filter(p => {
    const matchCategory = activeTab === 'Todas' || p.category === activeTab;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleAdd = (produto: typeof PRODUTOS[0]) => {
    addItem({
      id: produto.id,
      name: produto.name,
      price: produto.price,
      size: produto.category === 'Bebidas' ? 'Único' : 'Grande',
      quantity: 1,
      image: produto.image
    });
    setAddedPopup(produto.id);
    setTimeout(() => setAddedPopup(null), 2000);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-pizzaria-cream">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-pizzaria-red mb-8 text-center">Nosso Cardápio</h1>
        
        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Buscar pizza ou bebida..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pizzaria-red/50 shadow-sm"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 scrollbar-hide">
            {CATEGORIAS.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2 rounded-full whitespace-nowrap font-medium transition-colors ${
                  activeTab === cat 
                    ? 'bg-pizzaria-red text-white shadow-md' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid de Produtos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(produto => (
            <div key={produto.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-orange-50 hover:shadow-xl transition-all flex flex-col">
              <div 
                className="h-56 bg-gray-200 w-full bg-cover bg-center" 
                style={{ backgroundImage: `url(${produto.image})` }}
              />
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{produto.name}</h3>
                  <span className="text-lg font-bold text-pizzaria-green">R$ {produto.price.toFixed(2)}</span>
                </div>
                <p className="text-sm text-gray-500 mb-6 flex-grow">{produto.desc}</p>
                
                <button 
                  onClick={() => handleAdd(produto)}
                  className="w-full bg-pizzaria-red/10 text-pizzaria-red hover:bg-pizzaria-red hover:text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 relative overflow-hidden"
                >
                  <Plus size={20} /> Adicionar
                  {addedPopup === produto.id && (
                    <div className="absolute inset-0 bg-green-500 text-white flex items-center justify-center font-bold">
                      Adicionado!
                    </div>
                  )}
                </button>
              </div>
            </div>
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-500">
              Nenhum produto encontrado com essa busca.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

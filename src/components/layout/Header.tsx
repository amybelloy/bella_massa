'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, Menu, X, Pizza } from 'lucide-react';
import { useCart } from '@/store/useCart';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { items } = useCart();
  
  const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 backdrop-blur-sm py-4 border-b border-gray-100'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-pizzaria-red">
          <Pizza className="text-pizzaria-green" size={32} />
          Bella Massa
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-medium">
          <Link href="/" className="text-gray-700 hover:text-pizzaria-red transition-colors">Início</Link>
          <Link href="/cardapio" className="text-gray-700 hover:text-pizzaria-red transition-colors">Cardápio</Link>
          <Link href="/sobre" className="text-gray-700 hover:text-pizzaria-red transition-colors">Sobre Nós</Link>
          <Link href="/contato" className="text-gray-700 hover:text-pizzaria-red transition-colors">Contato</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link href="/checkout" className="relative p-2 text-gray-700 hover:text-pizzaria-red transition-colors">
            <ShoppingCart size={24} />
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 bg-pizzaria-red text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1 -translate-y-1">
                {cartItemCount}
              </span>
            )}
          </Link>
          
          <Link href="/cardapio" className="hidden md:inline-flex bg-pizzaria-red text-white px-5 py-2 rounded-full font-semibold hover:bg-pizzaria-green transition-colors">
            Fazer Pedido
          </Link>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 py-4 px-4 flex flex-col gap-4">
          <Link href="/" className="text-lg font-medium text-gray-800 p-2 hover:bg-gray-50 rounded" onClick={() => setIsMenuOpen(false)}>Início</Link>
          <Link href="/cardapio" className="text-lg font-medium text-gray-800 p-2 hover:bg-gray-50 rounded" onClick={() => setIsMenuOpen(false)}>Cardápio</Link>
          <Link href="/sobre" className="text-lg font-medium text-gray-800 p-2 hover:bg-gray-50 rounded" onClick={() => setIsMenuOpen(false)}>Sobre Nós</Link>
          <Link href="/contato" className="text-lg font-medium text-gray-800 p-2 hover:bg-gray-50 rounded" onClick={() => setIsMenuOpen(false)}>Contato</Link>
          <Link href="/cardapio" className="bg-pizzaria-red text-white text-center py-3 rounded-full font-bold mt-2" onClick={() => setIsMenuOpen(false)}>
            Fazer Pedido
          </Link>
        </div>
      )}
    </header>
  );
}

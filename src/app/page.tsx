import Link from 'next/link';
import { ShoppingBag, Star, Clock, MapPin, ArrowRight } from 'lucide-react';
import { PRODUTOS } from '@/lib/products';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center bg-pizzaria-red overflow-hidden">
        {/* Placeholder for background image */}
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <span className="text-pizzaria-gold font-semibold tracking-wider uppercase mb-4 text-sm md:text-base">Tradição Italiana</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            A Verdadeira Pizza <br/> <span className="text-pizzaria-gold">Artesanal</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
            Ingredientes selecionados, massa de longa fermentação e assada no forno a lenha. Sabor incomparável na sua casa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href="/cardapio" 
              className="bg-pizzaria-gold hover:bg-yellow-500 text-pizzaria-red font-bold py-4 px-8 rounded-full transition-all flex items-center justify-center gap-2 transform hover:scale-105"
            >
              Fazer Pedido <ShoppingBag size={20} />
            </Link>
            <Link 
              href="/cardapio" 
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold py-4 px-8 rounded-full transition-all border border-white/30"
            >
              Ver Cardápio Completo
            </Link>
          </div>
        </div>
      </section>

      {/* Destaques / Features */}
      <section className="py-16 bg-pizzaria-cream">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border border-orange-50">
              <div className="w-16 h-16 bg-pizzaria-red/10 rounded-full flex items-center justify-center text-pizzaria-red mb-4">
                <Star size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Ingredientes Frescos</h3>
              <p className="text-gray-600">Selecionamos os melhores tomates e queijos diariamente para garantir o frescor perfeito.</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border border-orange-50">
              <div className="w-16 h-16 bg-pizzaria-red/10 rounded-full flex items-center justify-center text-pizzaria-red mb-4">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Entrega Rápida</h3>
              <p className="text-gray-600">Sua pizza chega quentinha. Embalagem térmica especial que mantém o calor e a crocância.</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border border-orange-50">
              <div className="w-16 h-16 bg-pizzaria-red/10 rounded-full flex items-center justify-center text-pizzaria-red mb-4">
                <MapPin size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Massa Artesanal</h3>
              <p className="text-gray-600">Fermentação natural de 48h. Massa leve, borda alveolada e crocante como na Itália.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mais Vendidas Promo */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-pizzaria-red mb-4">As Mais Pedidas</h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">Nossas estrelas da casa. As pizzas que conquistaram o coração e o paladar dos nossos clientes.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUTOS.slice(0, 4).map(produto => (
              <div key={produto.id} className="group rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="h-48 w-full bg-gray-200 relative overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500" 
                    style={{ backgroundImage: `url(${produto.image})` }}
                  />
                </div>
                <div className="p-5 text-left bg-white">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{produto.name}</h3>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">{produto.desc}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-pizzaria-green">R$ {produto.price.toFixed(2)}</span>
                    <Link href="/cardapio" className="text-pizzaria-red font-semibold hover:text-red-700 flex items-center text-sm gap-1">
                      Pedir <ArrowRight size={16}/>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12">
            <Link href="/cardapio" className="inline-flex items-center gap-2 bg-transparent text-pizzaria-red border-2 border-pizzaria-red hover:bg-pizzaria-red hover:text-white font-bold py-3 px-8 rounded-full transition-all">
              Ver Cardápio Completo
            </Link>
          </div>
        </div>
      </section>

      {/* Promotions Banner */}
      <section className="py-20 bg-pizzaria-red text-white relative overflow-hidden">
        {/* Decorative background element (pizza icon placeholder) */}
        <div className="absolute right-[-50px] top-[-20px] opacity-10 rotate-12 pointer-events-none">
          <ShoppingBag size={300} className="text-pizzaria-gold" />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-pizzaria-gold tracking-tight uppercase">
            Terça do Frete Grátis!
          </h2>
          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-gray-100 font-medium">
            Peça qualquer pizza grande ou família hoje e o frete é por nossa conta. <br className="hidden md:block" /> Aproveite!
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
            <div className="bg-black/20 backdrop-blur-sm border-2 border-dashed border-pizzaria-gold/50 px-8 py-4 rounded-xl">
              <p className="text-xl md:text-2xl font-bold">
                CUPOM: <span className="text-pizzaria-gold">FRETEZERO</span>
              </p>
            </div>
            
            <Link 
              href="/cardapio"
              className="group bg-gradient-to-r from-orange-600 to-pizzaria-red hover:from-orange-500 hover:to-red-600 text-white font-bold py-4 px-10 rounded-xl transition-all shadow-lg hover:shadow-orange-500/20 flex items-center gap-2 uppercase tracking-wide"
            >
              Peça Agora <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

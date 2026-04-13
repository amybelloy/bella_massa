import Image from 'next/image';
import { Star } from 'lucide-react';

export default function Sobre() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-pizzaria-red mb-6">Nossa História</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Desde 1998, a Bella Massa tem um único propósito: trazer a autêntica experiência da pizza italiana para a mesa da sua família. Nascida do amor pela culinária e pelo encontro de pessoas queridas.
          </p>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="rounded-3xl overflow-hidden shadow-2xl h-[500px] relative">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542834369-f10ebf06d3e0?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Tradição de Família</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Tudo começou em uma pequena cozinha no bairro, onde Nonno Giuseppe assava suas primeiras redondas para os amigos. O segredo? Uma massa de longa fermentação, molho de tomates frescos colhidos no ponto certo e muito, muito afeto em cada etapa do processo.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Anos depois, crescemos e modernizamos nosso delivery, mas o essencial continua intocável: nossos fornos a lenha ainda crepitam diariamente e nossos pizzaiolos ainda abrem a massa com as mãos, respeitando o tempo da verdadeira pizza napoletana.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-pizzaria-cream p-5 rounded-2xl border border-orange-50">
                <h4 className="text-pizzaria-red font-bold text-xl mb-1">+25 Anos</h4>
                <p className="text-sm text-gray-500">De pura tradição</p>
              </div>
              <div className="bg-pizzaria-cream p-5 rounded-2xl border border-orange-50">
                <h4 className="text-pizzaria-red font-bold text-xl mb-1">100%</h4>
                <p className="text-sm text-gray-500">Artesanal</p>
              </div>
            </div>
          </div>
        </div>

        {/* Missão, Visão e Valores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mt-20">
          <div className="p-8 bg-gray-50 rounded-3xl">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-pizzaria-gold shadow-sm mx-auto mb-6">
              <Star size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Nossa Missão</h3>
            <p className="text-gray-600">Proporcionar momentos inesquecíveis através do sabor único de uma verdadeira pizza artesanal, entregue sempre quente e no prazo.</p>
          </div>
          <div className="p-8 bg-pizzaria-red text-white rounded-3xl transform md:-translate-y-4 shadow-xl">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-pizzaria-gold shadow-sm mx-auto mb-6">
              <Star size={32} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-pizzaria-gold">Nossa Visão</h3>
            <p className="text-gray-100">Ser a pizzaria de referência na cidade não apenas pelo sabor, mas pelo melhor e mais acolhedor atendimento ao cliente.</p>
          </div>
          <div className="p-8 bg-gray-50 rounded-3xl">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-pizzaria-gold shadow-sm mx-auto mb-6">
              <Star size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Nossos Valores</h3>
            <p className="text-gray-600">Qualidade inegociável dos ingredientes, respeito aos métodos artesanais e amor por servir bem todas as pessoas.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

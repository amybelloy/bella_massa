'use client';

import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contato() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Obrigado pelo contato! Esta funcionalidade será conectada ao banco de dados no futuro.");
  };

  return (
    <div className="pt-28 pb-20 min-h-screen bg-pizzaria-cream">
      <div className="container mx-auto px-4">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-pizzaria-red mb-4">Fale Conosco</h1>
          <p className="text-gray-600">Tem alguma dúvida, sugestão ou quer fazer uma reserva de grande porte? Entre em contato pelos canais abaixo.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Informações */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-orange-50 flex items-start gap-4">
              <div className="w-12 h-12 bg-pizzaria-red/10 rounded-full flex items-center justify-center text-pizzaria-red shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Telefone e WhatsApp</h3>
                <p className="text-gray-600 mb-1">Dúvidas rápidas e pedidos via mensagem.</p>
                <a href="#" className="text-pizzaria-red font-semibold hover:underline text-lg">(11) 99999-9999</a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-orange-50 flex items-start gap-4">
              <div className="w-12 h-12 bg-pizzaria-red/10 rounded-full flex items-center justify-center text-pizzaria-red shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Nossa Unidade</h3>
                <p className="text-gray-600 mb-1">Rua Fictícia Italiana, 123 - Centro.</p>
                <p className="text-gray-600">São Paulo, SP - 01000-000</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-orange-50 flex items-start gap-4">
              <div className="w-12 h-12 bg-pizzaria-red/10 rounded-full flex items-center justify-center text-pizzaria-red shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Horário de Atendimento</h3>
                <p className="text-gray-600">Terça a Domingo: 18:00 às 23:30</p>
                <p className="text-gray-400 text-sm mt-1">Segunda-feira: Fechado</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl shadow-gray-200/50">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Envie uma Mensagem</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pizzaria-red/50 focus:border-pizzaria-red outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                <input required type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pizzaria-red/50 focus:border-pizzaria-red outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Assunto</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pizzaria-red/50 focus:border-pizzaria-red outline-none transition-all bg-white">
                  <option>Dúvida sobre cardápio</option>
                  <option>Reclamação/Elogio</option>
                  <option>Reserva para eventos</option>
                  <option>Outros</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mensagem</label>
                <textarea required rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pizzaria-red/50 focus:border-pizzaria-red outline-none transition-all"></textarea>
              </div>
              <button className="w-full bg-pizzaria-red hover:bg-red-800 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-red-500/30">
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

'use client';

import { useCart } from '@/store/useCart';
import { useState } from 'react';
import Link from 'next/link';
import { Trash2, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';

export default function Checkout() {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCart();
  
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    cep: '',
    endereco: '',
    numero: '',
    referencia: '',
    pagamento: 'pix',
    troco: '',
    observacoes: ''
  });

  const taxaEntrega = 10;
  const subtotal = getTotal();
  const total = subtotal + taxaEntrega;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return alert('Seu carrinho está vazio!');

    let mensagem = `*NOVO PEDIDO - Bella Massa Pizzaria* 🍕\n\n`;
    mensagem += `*Cliente:* ${formData.nome}\n`;
    mensagem += `*Telefone:* ${formData.telefone}\n\n`;
    
    mensagem += `*🛒 Itens do Pedido:*\n`;
    items.forEach(item => {
      mensagem += `- ${item.quantity}x ${item.name} (${item.size}) - R$ ${(item.price * item.quantity).toFixed(2)}\n`;
    });
    
    mensagem += `\n*Subtotal:* R$ ${subtotal.toFixed(2)}\n`;
    mensagem += `*Taxa de Entrega:* R$ ${taxaEntrega.toFixed(2)}\n`;
    mensagem += `*TOTAL:* R$ ${total.toFixed(2)}\n\n`;
    
    mensagem += `*📍 Endereço de Entrega:*\n`;
    mensagem += `${formData.endereco}, ${formData.numero}\n`;
    if (formData.referencia) mensagem += `Ref: ${formData.referencia}\n`;
    
    mensagem += `\n*💳 Pagamento:* ${formData.pagamento.toUpperCase()}`;
    if (formData.pagamento === 'dinheiro' && formData.troco) {
      mensagem += ` (Troco para R$ ${formData.troco})\n`;
    }
    
    if (formData.observacoes) {
      mensagem += `\n\n*📝 Observações:* ${formData.observacoes}`;
    }

    const encoded = encodeURIComponent(mensagem);
    const wppLink = `https://wa.me/5511999999999?text=${encoded}`;
    
    clearCart();
    window.open(wppLink, '_blank');
  };

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-20 min-h-screen bg-white text-center flex flex-col items-center justify-center">
        <ShoppingBag size={64} className="text-gray-300 mb-6" />
        <h2 className="text-2xl font-bold text-gray-700 mb-4">Seu carrinho está vazio</h2>
        <p className="text-gray-500 mb-8">Volte ao cardápio e escolha suas pizzas favoritas!</p>
        <Link href="/cardapio" className="bg-pizzaria-red text-white py-3 px-8 rounded-full font-bold hover:bg-pizzaria-red/90 transition-colors flex items-center gap-2">
          Ver Cardápio <ArrowRight size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 min-h-screen bg-pizzaria-cream">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/cardapio" className="text-gray-500 hover:text-pizzaria-red transition-colors">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Finalizar Pedido</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Formulário */}
          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Dados da Entrega</h2>
            <form id="checkout-form" onSubmit={handleFinish} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo *</label>
                  <input required name="nome" value={formData.nome} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pizzaria-red/50 focus:border-pizzaria-red outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Telefone (WhatsApp) *</label>
                  <input required name="telefone" value={formData.telefone} onChange={handleInputChange} placeholder="(11) 99999-9999" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pizzaria-red/50 focus:border-pizzaria-red outline-none" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Endereço *</label>
                  <input required name="endereco" value={formData.endereco} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pizzaria-red/50 focus:border-pizzaria-red outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Número *</label>
                  <input required name="numero" value={formData.numero} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pizzaria-red/50 focus:border-pizzaria-red outline-none" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ponto de Referência</label>
                <input name="referencia" value={formData.referencia} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pizzaria-red/50 focus:border-pizzaria-red outline-none" />
              </div>

              <h2 className="text-xl font-bold text-gray-800 mb-6 mt-8">Pagamento</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Forma de Pagamento *</label>
                  <select required name="pagamento" value={formData.pagamento} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pizzaria-red/50 focus:border-pizzaria-red outline-none bg-white">
                    <option value="pix">Pix (Pagamento na Entrega)</option>
                    <option value="cartao">Cartão (Pagamento na Entrega)</option>
                    <option value="dinheiro">Dinheiro</option>
                  </select>
                </div>
                {formData.pagamento === 'dinheiro' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Troco para (R$)</label>
                    <input name="troco" value={formData.troco} onChange={handleInputChange} placeholder="Ex: 100" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pizzaria-red/50 focus:border-pizzaria-red outline-none" />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Observações do Pedido</label>
                <textarea name="observacoes" value={formData.observacoes} onChange={handleInputChange} rows={3} placeholder="Ex: Tirar cebola, campainha quebrada..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pizzaria-red/50 focus:border-pizzaria-red outline-none" />
              </div>
            </form>
          </div>

          {/* Resumo */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Resumo do Pedido</h2>
              
              <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-4 py-4 border-b border-gray-50">
                    <div className="w-16 h-16 rounded-lg bg-gray-200 shrink-0 bg-cover bg-center" style={{ backgroundImage: `url(${item.image})` }} />
                    <div className="flex-grow">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-gray-800 leading-tight">{item.name}</h4>
                        <button onClick={() => removeItem(item.id, item.size)} className="text-red-400 hover:text-red-600 p-1">
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 mb-2">Tam: {item.size}</p>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
                          <button onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)} className="w-6 h-6 rounded flex items-center justify-center bg-white text-gray-600 shadow-sm">-</button>
                          <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)} className="w-6 h-6 rounded flex items-center justify-center bg-white text-gray-600 shadow-sm">+</button>
                        </div>
                        <span className="font-bold text-gray-900">R$ {(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm text-gray-600 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900">R$ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxa de Entrega</span>
                  <span className="font-medium text-gray-900">R$ {taxaEntrega.toFixed(2)}</span>
                </div>
                <div className="pt-3 border-t border-dashed border-gray-200 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-pizzaria-green">R$ {total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                type="submit" 
                form="checkout-form"
                className="w-full bg-pizzaria-green hover:bg-green-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 text-lg shadow-lg shadow-green-600/20"
              >
                Enviar p/ WhatsApp <ArrowRight size={20} />
              </button>
              <p className="text-xs text-center text-gray-400 mt-4 flex items-center justify-center gap-1">
                Você será redirecionado para o WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

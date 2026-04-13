import Link from 'next/link';
import { Pizza, Instagram, Facebook, MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-white mb-6">
              <Pizza className="text-pizzaria-green" size={32} />
              Bella Massa
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              A verdadeira experiência da pizza artesanal italiana na sua casa. Feita com amor, tradição e os melhores ingredientes.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pizzaria-red transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pizzaria-red transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Links Rapidos */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-pizzaria-gold">Links Rápidos</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Início</Link></li>
              <li><Link href="/cardapio" className="text-gray-400 hover:text-white transition-colors">Cardápio Completo</Link></li>
              <li><Link href="/sobre" className="text-gray-400 hover:text-white transition-colors">Nossa História</Link></li>
              <li><Link href="/contato" className="text-gray-400 hover:text-white transition-colors">Contato e Localização</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-pizzaria-gold">Contato</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3 text-gray-400">
                <MapPin className="text-pizzaria-red shrink-0" size={24} />
                <span>Rua Fictícia Italiana, 123 - Centro<br/>São Paulo, SP - 01000-000</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="text-pizzaria-red shrink-0" size={24} />
                <span><a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" className="hover:text-white">(11) 99999-9999</a></span>
              </li>
            </ul>
          </div>

          {/* Horario */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-pizzaria-gold">Horário de Funcionamento</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-gray-400">
                <Clock className="text-pizzaria-red shrink-0" size={24} />
                <div>
                  <p className="text-white font-medium mb-1">Terça a Domingo</p>
                  <p>18:00 às 23:30</p>
                </div>
              </li>
              <li>
                <span className="inline-block px-3 py-1 bg-white/10 text-pizzaria-gold text-sm rounded-full mt-2">Segunda - Fechado</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Bella Massa Pizzaria. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">Desenvolvido com carinho para os amantes de pizza.</p>
        </div>
      </div>
    </footer>
  );
}

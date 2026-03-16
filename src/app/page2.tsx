'use client';

import React, { useState, useEffect } from 'react';
import { ShoppingCartIcon, StarIcon, CheckCircleIcon, PhoneIcon, MapPinIcon, ClockIcon, SparklesIcon } from '@heroicons/react/24/solid';

const services = [
  {
    id: 1,
    title: 'Revisão Completa',
    description: 'Verificação total do seu veículo',
    price: 'R$ 199,00',
    image: '🔧',
    duration: '2h'
  },
  {
    id: 2,
    title: 'Troca de Óleo',
    description: 'Troca de óleo e filtro',
    price: 'R$ 89,00',
    image: '🛢️',
    duration: '30min'
  },
  {
    id: 3,
    title: 'Freios',
    description: 'Reparo e manutenção de freios',
    price: 'R$ 250,00',
    image: '🛑',
    duration: '1h'
  },
  {
    id: 4,
    title: 'Pneus',
    description: 'Troca e balanceamento de pneus',
    price: 'R$ 150,00',
    image: '🛞',
    duration: '45min'
  },
  {
    id: 5,
    title: 'Bateria',
    description: 'Troca e carregamento de bateria',
    price: 'R$ 120,00',
    image: '🔋',
    duration: '30min'
  },
  {
    id: 6,
    title: 'Ar Condicionado',
    description: 'Limpeza e recarga de ar condicionado',
    price: 'R$ 180,00',
    image: '❄️',
    duration: '1h'
  }
];

const parts = [
  {
    id: 1,
    name: 'Filtro de Ar',
    price: 'R$ 45,00',
    image: '💨',
    category: 'Filtros'
  },
  {
    id: 2,
    name: 'Pastilha de Freio',
    price: 'R$ 85,00',
    image: '🛑',
    category: 'Freios'
  },
  {
    id: 3,
    name: 'Óleo Sintetizado',
    price: 'R$ 65,00',
    image: '🛢️',
    category: 'Óleos'
  },
  {
    id: 4,
    name: 'Vela de Ignição',
    price: 'R$ 25,00',
    image: '⚡',
    category: 'Motor'
  },
  {
    id: 5,
    name: 'Amortecedor',
    price: 'R$ 320,00',
    image: '🔩',
    category: 'Suspensão'
  },
  {
    id: 6,
    name: 'Correia de Transmissão',
    price: 'R$ 95,00',
    image: '⚙️',
    category: 'Transmissão'
  }
];

export default function Home() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [cart, setCart] = useState<number>(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-gray-900" />
    );
  }

  const addToCart = () => {
    setCart(cart + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-gray-900">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative border-b border-red-700/50 backdrop-blur-md bg-gray-900/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white text-lg font-bold">
              🔧
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              AutoFix Pro
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#servicos" className="text-gray-400 hover:text-white transition">Serviços</a>
            <a href="#pecas" className="text-gray-400 hover:text-white transition">Peças</a>
            <a href="#sobre" className="text-gray-400 hover:text-white transition">Sobre</a>
            <a href="#contato" className="text-gray-400 hover:text-white transition">Contato</a>
            <button className="relative px-4 py-2 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg hover:shadow-lg hover:shadow-red-500/50 transition flex items-center gap-2">
              <ShoppingCartIcon className="w-5 h-5" />
              <span className="text-sm font-semibold">{cart}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-full">
              <p className="text-sm font-semibold text-red-400">⚙️ Oficina Especializada</p>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              Seu Carro em <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Boas Mãos</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Oficina completa com os melhores profissionais e peças originais. Reparos, manutenção e venda de peças automotivas de qualidade.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-red-500/50 transition">
                Agendar Serviço
              </button>
              <button className="px-8 py-3 border border-gray-700 text-white rounded-lg font-semibold hover:bg-gray-700/50 transition">
                Ver Catálogo
              </button>
            </div>
          </div>
          <div className="relative text-center">
            <div className="bg-gradient-to-br from-red-600/20 to-orange-600/20 rounded-2xl p-12 border border-red-700/50 backdrop-blur">
              <div className="text-9xl mb-4">🏎️</div>
              <p className="text-white text-lg font-semibold">Cuidamos do seu veículo como se fosse nosso</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Clientes Atendidos', value: '2,847', icon: '😊' },
            { label: 'Carros Consertados', value: '5,234', icon: '🚗' },
            { label: 'Anos de Experiência', value: '15+', icon: '⭐' },
            { label: 'Satisfação', value: '98%', icon: '👍' },
          ].map((stat, i) => (
            <div
              key={i}
              className="group p-6 bg-gradient-to-br from-gray-800 to-gray-700/50 rounded-xl border border-red-700/30 hover:border-red-500/50 transition cursor-pointer"
              onMouseEnter={() => setHoveredService(i)}
              onMouseLeave={() => setHoveredService(null)}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                </div>
                <div className="text-3xl">{stat.icon}</div>
              </div>
              {hoveredService === i && (
                <div className="mt-4 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="relative max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Nossos Serviços</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group p-8 bg-gradient-to-br from-gray-800 to-gray-700/50 rounded-xl border border-red-700/30 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/10 transition"
            >
              <div className="text-6xl mb-4">{service.image}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-gray-400 mb-4">{service.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-red-500">{service.price}</span>
                <span className="text-sm text-gray-400 flex items-center gap-1">
                  <ClockIcon className="w-4 h-4" />
                  {service.duration}
                </span>
              </div>
              <button className="w-full mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-semibold">
                Agendar
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Parts Section */}
      <section id="pecas" className="relative max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Peças Automotivas</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {parts.map((part) => (
            <div
              key={part.id}
              className="group p-6 bg-gradient-to-br from-gray-800 to-gray-700/50 rounded-xl border border-orange-700/30 hover:border-orange-500/50 transition"
            >
              <div className="text-5xl mb-4">{part.image}</div>
              <span className="inline-block px-3 py-1 text-xs font-semibold text-orange-400 bg-orange-500/10 rounded-full mb-3">
                {part.category}
              </span>
              <h3 className="text-lg font-semibold text-white mb-2">{part.name}</h3>
              <div className="flex items-center justify-between mt-4">
                <span className="text-2xl font-bold text-orange-500">{part.price}</span>
                <button 
                  onClick={addToCart}
                  className="p-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
                >
                  <ShoppingCartIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="sobre" className="relative max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Por que Nos Escolher?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: 'Profissionais Certificados',
              description: 'Equipe com certificação e experiência comprovada',
              icon: '🎓'
            },
            {
              title: 'Peças Originais',
              description: 'Utilizamos apenas peças de qualidade e originais',
              icon: '✅'
            },
            {
              title: 'Orçamento Transparente',
              description: 'Sem surpresas, valores justos e honestos',
              icon: '💰'
            },
            {
              title: 'Garantia de Serviço',
              description: 'Todos os serviços vêm com garantia de 6 meses',
              icon: '🛡️'
            },
            {
              title: 'Rápido e Eficiente',
              description: 'Serviço ágil sem comprometer a qualidade',
              icon: '⚡'
            },
            {
              title: 'Atendimento 24/7',
              description: 'Sempre disponível para emergências',
              icon: '📞'
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group p-8 bg-gradient-to-br from-gray-800 to-gray-700/50 rounded-xl border border-red-700/30 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/10 transition"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-red-600/20 to-orange-600/20 rounded-2xl border border-red-500/30 p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Fale Conosco</h2>
          <p className="text-xl text-gray-300 mb-8">Estamos prontos para ajudar com seu veículo</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="flex flex-col items-center">
              <PhoneIcon className="w-8 h-8 text-red-500 mb-2" />
              <p className="text-white font-semibold">(11) 98765-4321</p>
              <p className="text-gray-400 text-sm">Ligue agora</p>
            </div>
            <div className="flex flex-col items-center">
              <MapPinIcon className="w-8 h-8 text-red-500 mb-2" />
              <p className="text-white font-semibold">Rua das Oficinas, 123</p>
              <p className="text-gray-400 text-sm">São Paulo, SP</p>
            </div>
            <div className="flex flex-col items-center">
              <ClockIcon className="w-8 h-8 text-red-500 mb-2" />
              <p className="text-white font-semibold">Seg-Sex: 8h-18h</p>
              <p className="text-gray-400 text-sm">Sáb: 8h-14h</p>
            </div>
          </div>

          <button className="px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-red-500/50 transition">
            Agendar Serviço Agora
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-red-700/50 bg-gray-900/50 backdrop-blur-md py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <span>🔧</span> AutoFix Pro
              </h3>
              <p className="text-gray-400 text-sm">Sua oficina de confiança há 15 anos</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Serviços</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Manutenção</a></li>
                <li><a href="#" className="hover:text-white transition">Reparos</a></li>
                <li><a href="#" className="hover:text-white transition">Peças</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Empresa</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Sobre</a></li>
                <li><a href="#" className="hover:text-white transition">Equipe</a></li>
                <li><a href="#" className="hover:text-white transition">Contato</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Redes Sociais</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition">Facebook</a></li>
                <li><a href="#" className="hover:text-white transition">WhatsApp</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-red-700/50 pt-8 flex items-center justify-between">
            <p className="text-gray-400">© 2024 AutoFix Pro. Todos os direitos reservados.</p>
            <p className="text-gray-400">Qualidade e confiança em cada reparo 🔧</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

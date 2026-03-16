'use client';

import React, { useState, useEffect } from 'react';
import { ShoppingCartIcon, MoonIcon, SunIcon } from '@heroicons/react/24/solid';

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
  const [hoveredPart, setHoveredPart] = useState<number | null>(null);
  const [cart, setCart] = useState<number>(0);
  const [isClient, setIsClient] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Verificar tema salvo ou preferência do sistema
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
      applyTheme(savedTheme === 'dark');
    } else {
      setIsDark(prefersDark);
      applyTheme(prefersDark);
    }
  }, []);

  const applyTheme = (dark: boolean) => {
    if (dark) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#111827';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#ffffff';
    }
  };

  const toggleTheme = () => {
    const newDarkState = !isDark;
    setIsDark(newDarkState);
    applyTheme(newDarkState);
    localStorage.setItem('theme', newDarkState ? 'dark' : 'light');
  };

  if (!isClient) {
    return <div className="min-h-screen bg-white" />;
  }

  const addToCart = () => {
    setCart(cart + 1);
  };

  return (
    <div suppressHydrationWarning>
      <style>{`
        body {
          transition: background-color 0.3s ease, color 0.3s ease;
        }
        
        .transition-theme {
          transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
        }
      `}</style>

      <div className={`min-h-screen transition-theme ${isDark ? 'bg-gray-900' : 'bg-gradient-to-b from-white via-blue-50 to-white'}`}>
        
        {/* Navigation */}
        <nav className={`sticky top-0 z-50 transition-theme ${isDark ? 'bg-gray-900/80 border-gray-700' : 'bg-white/80 border-blue-100'} backdrop-blur-md border-b shadow-sm`} suppressHydrationWarning>
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-lg flex items-center justify-center text-white text-xl font-bold shadow-md`}>
                🔧
              </div>
              <div>
                <h1 className={`text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent`}>
                  AutoFix Pro
                </h1>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Oficina Especializada</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <a href="#servicos" className={`transition font-medium ${isDark ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'}`}>Serviços</a>
              <a href="#pecas" className={`transition font-medium ${isDark ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'}`}>Peças</a>
              <a href="#sobre" className={`transition font-medium ${isDark ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'}`}>Sobre</a>
              <a href="#contato" className={`transition font-medium ${isDark ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'}`}>Contato</a>
              
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-theme ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                title="Alternar tema"
              >
                {isDark ? (
                  <SunIcon className="w-5 h-5 text-yellow-500" />
                ) : (
                  <MoonIcon className="w-5 h-5 text-gray-700" />
                )}
              </button>

              <button className={`relative px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-semibold flex items-center gap-2 shadow-md`}>
                <ShoppingCartIcon className="w-5 h-5" />
                <span>{cart}</span>
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className={`inline-block px-4 py-2 rounded-full border transition-theme ${isDark ? 'bg-blue-900/30 border-blue-700' : 'bg-blue-100 border-blue-300'}`}>
                <p className={`text-sm font-semibold ${isDark ? 'text-blue-300' : 'text-blue-700'}`}>⚙️ Oficina Especializada</p>
              </div>
              <h1 className={`text-5xl lg:text-6xl font-bold leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Seu Carro em <span className={isDark ? 'text-blue-400' : 'text-blue-600'}>Boas Mãos</span>
              </h1>
              <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                A oficina completa com os melhores profissionais, peças originais e atendimento de qualidade. Reparos, manutenção e venda de peças automotivas.
              </p>
              <div className="flex gap-4 pt-4">
                <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition shadow-lg">
                  Agendar Serviço
                </button>
                <button className={`px-8 py-3 border-2 rounded-lg font-semibold transition ${isDark ? 'border-blue-400 text-blue-400 hover:bg-gray-800' : 'border-blue-600 text-blue-600 hover:bg-blue-50'}`}>
                  Ver Catálogo
                </button>
              </div>
            </div>
            <div className="relative">
              <div className={`rounded-3xl p-12 border-2 shadow-lg transition-theme ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gradient-to-br from-blue-100 to-blue-50 border-blue-200'}`}>
                <div className="text-9xl mb-4 text-center">🏎️</div>
                <p className={`text-center text-lg font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Cuidamos do seu veículo como se fosse nosso</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className={`relative max-w-7xl mx-auto px-6 py-16 rounded-3xl shadow-sm my-12 transition-theme ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { label: 'Clientes Atendidos', value: '2.847', icon: '😊' },
              { label: 'Carros Consertados', value: '5.234', icon: '🚗' },
              { label: 'Anos de Experiência', value: '15+', icon: '⭐' },
              { label: 'Satisfação', value: '98%', icon: '👍' },
            ].map((stat, i) => (
              <div
                key={i}
                className={`text-center p-6 rounded-2xl border transition-theme ${isDark ? 'bg-gray-700 border-gray-600 hover:shadow-lg' : 'bg-gradient-to-br from-blue-50 to-white border-blue-100 hover:shadow-md'}`}
                onMouseEnter={() => setHoveredService(i)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <p className={`text-3xl font-bold mb-1 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{stat.value}</p>
                <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
                {hoveredService === i && (
                  <div className={`mt-3 h-1 rounded-full ${isDark ? 'bg-blue-400' : 'bg-blue-600'}`}></div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section id="servicos" className="relative max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Nossos Serviços</h2>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Tudo que seu veículo precisa em um único lugar</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className={`p-8 rounded-2xl border-2 transition-theme ${isDark ? 'bg-gray-800 border-gray-700 hover:border-blue-600' : 'bg-white border-blue-100 hover:border-blue-400'} hover:shadow-lg`}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div className="text-6xl mb-4">{service.image}</div>
                <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{service.title}</h3>
                <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{service.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-2xl font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{service.price}</span>
                  <span className={`text-xs rounded-full px-3 py-1 ${isDark ? 'text-gray-400 bg-gray-700' : 'text-gray-500 bg-gray-100'}`}>
                    {service.duration}
                  </span>
                </div>
                <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-semibold">
                  Agendar
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Parts Section */}
        <section id="pecas" className="relative max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Peças Automotivas</h2>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Peças originais com qualidade garantida</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {parts.map((part) => (
              <div
                key={part.id}
                className={`p-6 rounded-2xl border-2 transition-theme ${isDark ? 'bg-gray-800 border-gray-700 hover:border-green-600' : 'bg-white border-green-100 hover:border-green-400'} hover:shadow-lg`}
                onMouseEnter={() => setHoveredPart(part.id)}
                onMouseLeave={() => setHoveredPart(null)}
              >
                <div className="text-5xl mb-3">{part.image}</div>
                <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mb-3 transition-theme ${isDark ? 'text-green-300 bg-green-900/30' : 'text-green-700 bg-green-100'}`}>
                  {part.category}
                </span>
                <h3 className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>{part.name}</h3>
                <div className="flex items-center justify-between">
                  <span className={`text-2xl font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>{part.price}</span>
                  <button 
                    onClick={addToCart}
                    className="p-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition shadow-md"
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
          <div className="text-center mb-12">
            <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Por que Nos Escolher?</h2>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Diferenciais que fazem a diferença</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Profissionais Certificados', description: 'Equipe com certificação e experiência comprovada', icon: '🎓' },
              { title: 'Peças Originais', description: 'Utilizamos apenas peças de qualidade e originais', icon: '✅' },
              { title: 'Orçamento Transparente', description: 'Sem surpresas, valores justos e honestos', icon: '💰' },
              { title: 'Garantia de Serviço', description: 'Todos os serviços vêm com garantia de 6 meses', icon: '🛡️' },
              { title: 'Rápido e Eficiente', description: 'Serviço ágil sem comprometer a qualidade', icon: '⚡' },
              { title: 'Atendimento 24/7', description: 'Sempre disponível para emergências', icon: '📞' },
            ].map((item, i) => (
              <div
                key={i}
                className={`p-8 rounded-2xl border-2 transition-theme ${isDark ? 'bg-gray-800 border-gray-700 hover:border-purple-600' : 'bg-white border-purple-100 hover:border-purple-400'} hover:shadow-lg`}
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.title}</h3>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contato" className="relative max-w-7xl mx-auto px-6 py-16">
          <div className={`rounded-3xl border-2 p-12 text-center transition-theme ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-gradient-to-r from-blue-50 to-blue-100 border-blue-300'}`}>
            <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Fale Conosco</h2>
            <p className={`text-lg mb-12 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Estamos prontos para ajudar com seu veículo</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 bg-blue-600`}>
                  <span className="text-white">📞</span>
                </div>
                <p className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>(11) 98765-4321</p>
                <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Ligue agora</p>
              </div>
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 bg-blue-600`}>
                  <span className="text-white">📍</span>
                </div>
                <p className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Rua das Oficinas, 123</p>
                <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>São Paulo, SP</p>
              </div>
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 bg-blue-600`}>
                  <span className="text-white">🕐</span>
                </div>
                <p className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Seg-Sex: 8h-18h</p>
                <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Sáb: 8h-14h</p>
              </div>
            </div>

            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-lg transition shadow-lg">
              Agendar Serviço Agora
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className={`relative py-12 mt-20 transition-theme ${isDark ? 'bg-gray-950 text-white' : 'bg-gray-900 text-white'}`}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">🔧</span>
                  <h3 className="text-lg font-bold">AutoFix Pro</h3>
                </div>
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
            <div className="border-t border-gray-700 pt-8 flex items-center justify-between">
              <p className="text-gray-400">© 2024 AutoFix Pro. Todos os direitos reservados.</p>
              <p className="text-gray-400">Qualidade e confiança em cada reparo 🔧</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

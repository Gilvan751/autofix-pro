'use client';

import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { CheckCircleIcon, SparklesIcon, ShieldCheckIcon, MagnifyingGlassIcon } from '@heroicons/react/24/solid';

const chartData = [
  { name: 'Jan', inspections: 65, passed: 52, failed: 13 },
  { name: 'Feb', inspections: 78, passed: 65, failed: 13 },
  { name: 'Mar', inspections: 92, passed: 78, failed: 14 },
  { name: 'Apr', inspections: 110, passed: 94, failed: 16 },
  { name: 'May', inspections: 125, passed: 108, failed: 17 },
  { name: 'Jun', inspections: 142, passed: 125, failed: 17 },
];

const qualityData = [
  { name: 'Passed', value: 72 },
  { name: 'Warnings', value: 18 },
  { name: 'Failed', value: 10 },
];

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isClient, setIsClient] = useState(false);

  // Evita erro de hidratação
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Renderiza apenas no cliente
  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative border-b border-slate-700/50 backdrop-blur-md bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-emerald-400 rounded-lg flex items-center justify-center">
              <MagnifyingGlassIcon className="w-6 h-6 text-slate-900 font-bold" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              InspectBay
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition">Features</a>
            <a href="#" className="text-slate-400 hover:text-white transition">Dashboard</a>
            <a href="#" className="text-slate-400 hover:text-white transition">Pricing</a>
            <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-emerald-500 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full">
              <p className="text-sm font-semibold text-blue-400">✨ Inspeção Inteligente</p>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              Inspecione com <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">Precisão</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              Platform de inspeção visual com IA. Detecte problemas antes que se tornem crises. Ganhe insights em tempo real e tome decisões baseadas em dados.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-emerald-500 text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-blue-500/50 transition">
                Começar Agora
              </button>
              <button className="px-8 py-3 border border-slate-700 text-white rounded-lg font-semibold hover:bg-slate-700/50 transition">
                Documentação
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-600/20 to-emerald-600/20 rounded-2xl p-8 border border-slate-700/50 backdrop-blur">
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-16 bg-gradient-to-r from-blue-500/10 to-emerald-500/10 rounded-lg border border-slate-700/30 animate-pulse" style={{ animationDelay: `${i * 100}ms` }}></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Inspeções', value: '2,847', icon: CheckCircleIcon },
            { label: 'Taxa Sucesso', value: '94.2%', icon: ShieldCheckIcon },
            { label: 'Tempo Médio', value: '2.3min', icon: SparklesIcon },
            { label: 'Clientes', value: '342', icon: SparklesIcon },
          ].map((stat, i) => (
            <div
              key={i}
              className="group p-6 bg-gradient-to-br from-slate-800 to-slate-700/50 rounded-xl border border-slate-700/50 hover:border-blue-500/50 transition cursor-pointer"
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                </div>
                <stat.icon className="w-8 h-8 text-blue-400 opacity-50 group-hover:opacity-100 transition" />
              </div>
              {hoveredCard === i && (
                <div className="mt-4 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"></div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Charts Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white mb-12">Métricas em Tempo Real</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Line Chart */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-700/50 rounded-xl border border-slate-700/50 p-8">
            <h3 className="text-lg font-semibold text-white mb-6">Inspeções Mensais</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                  textStyle={{ color: '#e2e8f0' }}
                />
                <Legend />
                <Line type="monotone" dataKey="inspections" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="passed" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-700/50 rounded-xl border border-slate-700/50 p-8">
            <h3 className="text-lg font-semibold text-white mb-6">Distribuição de Qualidade</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={qualityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {qualityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div className="lg:col-span-2 bg-gradient-to-br from-slate-800 to-slate-700/50 rounded-xl border border-slate-700/50 p-8">
            <h3 className="text-lg font-semibold text-white mb-6">Comparação Mensal</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                  textStyle={{ color: '#e2e8f0' }}
                />
                <Legend />
                <Bar dataKey="passed" fill="#10b981" radius={[8, 8, 0, 0]} />
                <Bar dataKey="failed" fill="#ef4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white mb-12">Recursos Principais</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'IA Avançada',
              description: 'Algoritmos de machine learning que aprendem com cada inspeção',
              icon: '🤖'
            },
            {
              title: 'Tempo Real',
              description: 'Resultados instantâneos e alertas configuráveis',
              icon: '⚡'
            },
            {
              title: 'Relatórios',
              description: 'Gere relatórios detalhados em segundos',
              icon: '📊'
            },
            {
              title: 'Integração',
              description: 'Conecte com suas ferramentas favoritas facilmente',
              icon: '🔗'
            },
            {
              title: 'Segurança',
              description: 'Dados criptografados e conformidade GDPR garantida',
              icon: '🔒'
            },
            {
              title: 'Suporte 24/7',
              description: 'Tim dedicado pronto para ajudar a qualquer hora',
              icon: '💬'
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="group p-8 bg-gradient-to-br from-slate-800 to-slate-700/50 rounded-xl border border-slate-700/50 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10 transition"
            >
              <div className="text-4xl mb-4 group-hover:scale-125 transition">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-16 mb-16">
        <div className="bg-gradient-to-r from-blue-600/20 to-emerald-600/20 rounded-2xl border border-blue-500/30 p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Pronto para Transformar suas Inspeções?</h2>
          <p className="text-xl text-slate-300 mb-8">Junte-se a centenas de empresas que já melhoraram sua eficiência com InspectBay</p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-emerald-500 text-white rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-blue-500/50 transition">
            Inicie seu Teste Gratuito
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-slate-700/50 bg-slate-900/50 backdrop-blur-md py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-semibold mb-4">Produto</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Empresa</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contato</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Cookies</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Redes Sociais</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700/50 pt-8 flex items-center justify-between">
            <p className="text-slate-400">© 2024 InspectBay. Todos os direitos reservados.</p>
            <p className="text-slate-400">Feito com ❤️ por InspectBay Team</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

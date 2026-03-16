# 🔍 InspectBay - Platform de Inspeção Visual

Uma plataforma moderna de inspeção visual construída com **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS** e **Recharts**.

## ✨ Características

- 🎨 Design moderno e responsivo com tema escuro
- 📊 Gráficos interativos em tempo real com Recharts
- ⚡ Performance otimizada com Next.js 15
- 🎯 Componentes reutilizáveis e bem estruturados
- 🔐 TypeScript para segurança de tipo
- 📱 Totalmente responsivo para desktop, tablet e mobile
- 🚀 Pronto para produção

## 🚀 Iniciar Rápido

### Pré-requisitos

- Node.js 18+ ou superior
- npm ou yarn

### Instalação

```bash
# Clone ou extraia os arquivos do projeto
cd inspectbay

# Instale as dependências
npm install
# ou
yarn install
```

### Desenvolvimento

```bash
# Inicie o servidor de desenvolvimento
npm run dev
# ou
yarn dev
```

A aplicação estará disponível em `http://localhost:4028`

### Build para Produção

```bash
# Crie uma build otimizada
npm run build

# Inicie o servidor de produção
npm run start
```

## 📁 Estrutura do Projeto

```
inspectbay/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Página principal
│   │   ├── globals.css       # Estilos globais
│   │   └── layout.tsx        # Layout base
│   ├── components/           # Componentes React
│   ├── lib/                  # Utilitários e helpers
│   └── types/               # Tipos TypeScript
├── public/                   # Arquivos estáticos
├── tailwind.config.ts       # Configuração Tailwind
├── next.config.ts           # Configuração Next.js
├── tsconfig.json            # Configuração TypeScript
└── package.json             # Dependências
```

## 🛠️ Scripts Disponíveis

```bash
npm run dev          # Desenvolvimento local
npm run build        # Build para produção
npm run start        # Iniciar servidor de produção
npm run lint         # Verificar código com ESLint
npm run lint:fix     # Corrigir erros de linting
npm run format       # Formatar código com Prettier
npm run type-check   # Verificar tipos TypeScript
```

## 📦 Dependências Principais

- **Next.js 15.1.11** - Framework React
- **React 19.0.3** - Biblioteca UI
- **Tailwind CSS 3.4.6** - Utilitários CSS
- **Recharts 2.15.2** - Gráficos e visualizações
- **TypeScript 5** - Linguagem tipada
- **Heroicons 2.2.0** - Ícones SVG

## 🎨 Customização

### Cores

As cores primárias podem ser customizadas em `src/app/globals.css`:

```css
:root {
  --primary-blue: #3b82f6;
  --primary-emerald: #10b981;
  --primary-slate: #0f172a;
}
```

### Tipografia

As fontes estão importadas em `globals.css`. Para alterar:

1. Atualize a importação do Google Fonts
2. Modifique as variáveis `--font-*` em `:root`
3. Atualize `tailwind.config.ts`

### Temas

O site possui um tema escuro padrão. Para adicionar temas:

1. Modifique `tailwind.config.ts`
2. Crie variáveis CSS para cada tema
3. Adicione suporte a `prefers-color-scheme`

## 📊 Gráficos

Os gráficos usam **Recharts**. Para adicionar novos gráficos:

```tsx
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

<ResponsiveContainer width="100%" height={300}>
  <LineChart data={data}>
    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
    <XAxis stroke="#94a3b8" />
    <YAxis stroke="#94a3b8" />
    <Tooltip contentStyle={{ backgroundColor: '#1e293b' }} />
    <Legend />
    <Line type="monotone" dataKey="value" stroke="#3b82f6" />
  </LineChart>
</ResponsiveContainer>
```

## 🔒 Segurança

- ✅ TypeScript para type safety
- ✅ ESLint para code quality
- ✅ Prettier para code formatting
- ✅ Next.js built-in security headers

## 📱 Responsividade

O site é totalmente responsivo com breakpoints:

- `sm` - 640px
- `md` - 768px
- `lg` - 1024px
- `xl` - 1280px
- `2xl` - 1536px

## 🚀 Deploy

### Netlify

```bash
# O projeto já tem configuração para Netlify
# Basta conectar seu repositório no painel Netlify
```

### Vercel

```bash
# Deploy automático ao fazer push para seu repositório
# https://vercel.com
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 4028
CMD ["npm", "start"]
```

## 🐛 Troubleshooting

### Porta já está em uso

```bash
# Mudar porta em package.json ou usar:
PORT=3000 npm run dev
```

### Erro de módulos

```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Erro de TypeScript

```bash
npm run type-check
```

## 📝 Licença

MIT - Livre para usar em projetos comerciais e pessoais

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📧 Suporte

Para dúvidas ou problemas, abra uma issue no repositório.

---

**Desenvolvido com ❤️ usando Next.js e Tailwind CSS**

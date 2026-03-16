# 🚀 Guia Completo de Instalação - InspectBay

## 📋 Pré-requisitos

Antes de começar, certifique-se que você tem instalado:

- **Node.js** versão 18 ou superior
- **npm** (vem com Node.js) ou **yarn**
- Um editor de código (VS Code recomendado)
- Git (opcional, para versionamento)

### Verificar Versões

```bash
node --version    # Deve ser v18.0.0 ou superior
npm --version     # Qualquer versão recente
```

## 📥 Instalação do Projeto

### Passo 1: Preparar Arquivos

1. Crie uma pasta para seu projeto:
```bash
mkdir inspectbay-project
cd inspectbay-project
```

2. Copie os seguintes arquivos para a pasta:
   - `package.json`
   - `tailwind.config.ts`
   - `next.config.ts`
   - `tsconfig.json`
   - `.eslintrc.js`
   - `.prettierrc.json`
   - `postcss.config.js`
   - `.gitignore`
   - `README.md`
   - `SETUP.md` (este arquivo)

3. Crie a estrutura de pastas:
```bash
mkdir -p src/app src/components src/lib src/types public
```

4. Copie os arquivos de código:
   - `page.tsx` → `src/app/page.tsx`
   - `globals.css` → `src/app/globals.css`

### Passo 2: Instalar Dependências

```bash
# Com npm
npm install

# Ou com yarn
yarn install

# Ou com pnpm
pnpm install
```

Isso vai instalar todas as dependências listadas no `package.json`.
O processo pode levar alguns minutos na primeira vez.

### Passo 3: Estrutura de Pastas Final

Após a instalação, sua pasta deve ficar assim:

```
inspectbay-project/
├── node_modules/          # Dependências instaladas
├── public/                # Assets estáticos (imagens, etc)
├── src/
│   └── app/
│       ├── layout.tsx     # (criar)
│       ├── page.tsx       # Página principal
│       └── globals.css    # Estilos globais
├── .eslintrc.js           # Configuração ESLint
├── .gitignore             # Arquivo Git ignore
├── .prettierrc.json       # Configuração Prettier
├── next.config.ts         # Configuração Next.js
├── package.json           # Dependências
├── postcss.config.js      # Configuração PostCSS
├── README.md              # Documentação
├── tailwind.config.ts     # Configuração Tailwind
├── tsconfig.json          # Configuração TypeScript
└── SETUP.md               # Este arquivo
```

### Passo 4: Criar Arquivo Layout.tsx

Crie o arquivo `src/app/layout.tsx`:

```tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'InspectBay - Inspeção Visual com IA',
  description: 'Platform moderna de inspeção visual com análise em tempo real',
  authors: [{ name: 'InspectBay Team' }],
  keywords: ['inspeção', 'visual', 'IA', 'análise', 'dashboard'],
  openGraph: {
    title: 'InspectBay',
    description: 'Platform de inspeção visual com IA',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

## 🏃 Executar o Projeto

### Desenvolvimento Local

```bash
npm run dev
```

A aplicação estará disponível em:
- **http://localhost:4028** (porta customizada)
- **http://127.0.0.1:4028** (localhost)

Abra seu navegador e vá para qualquer um dos URLs acima.

### Modo Quente (Hot Reload)

O Next.js já vem com hot reload automático. Quando você salva um arquivo, a página atualiza automaticamente.

## 🔨 Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev              # Inicia servidor de desenvolvimento

# Build e Produção
npm run build            # Cria build otimizada para produção
npm run start            # Inicia servidor de produção

# Linting e Formatação
npm run lint             # Verifica erros de código
npm run lint:fix         # Corrige erros automaticamente
npm run format           # Formata código com Prettier

# Verificação
npm run type-check       # Verifica tipos TypeScript
```

## 🎨 Customizar o Site

### Alterar Cores

Edite `src/app/globals.css`:

```css
:root {
  --primary-blue: #3b82f6;      /* Mude para sua cor azul */
  --primary-emerald: #10b981;   /* Mude para sua cor verde */
  --primary-slate: #0f172a;     /* Mude para sua cor base */
}
```

### Alterar Textos

Edite `src/app/page.tsx` e procure por strings como:
- "InspectBay"
- "Inspecione com Precisão"
- Outros textos...

Substitua pelos seus textos.

### Adicionar Dados

Os dados dos gráficos estão em `src/app/page.tsx`:

```tsx
const chartData = [
  { name: 'Jan', inspections: 65, passed: 52, failed: 13 },
  // ... mais dados
];
```

Modifique conforme necessário.

## 🚢 Deploy (Publicar)

### Deploy no Vercel (Recomendado)

1. Faça um repositório no GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/seu-usuario/inspectbay.git
git push -u origin main
```

2. Vá para https://vercel.com
3. Clique em "New Project"
4. Selecione seu repositório GitHub
5. Clique em "Deploy"

Pronto! Seu site está publicado.

### Deploy no Netlify

1. Prepare seu código no Git
2. Vá para https://netlify.com
3. Clique em "New site from Git"
4. Selecione seu repositório
5. Deixe as configurações padrão
6. Clique em "Deploy"

### Build Manual

```bash
# Criar build de produção
npm run build

# Arquivos otimizados estão em `.next/`

# Iniciar servidor de produção
npm run start
```

## 🐛 Troubleshooting

### Erro: "Port 4028 is already in use"

```bash
# Mudar a porta em package.json ou usar:
PORT=3000 npm run dev
```

### Erro: "Cannot find module"

```bash
# Reinstale dependências
rm -rf node_modules package-lock.json
npm install
```

### Erro de TypeScript

```bash
npm run type-check
```

### Página em branco

1. Abra as DevTools (F12)
2. Verifique a aba "Console" para erros
3. Verifique se todos os arquivos estão no lugar correto

### Hot reload não funciona

1. Reinicie o servidor: `Ctrl+C` e `npm run dev`
2. Limpe o cache do navegador (Ctrl+Shift+Delete)

## 📚 Recursos Úteis

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **React**: https://react.dev
- **TypeScript**: https://www.typescriptlang.org/docs/
- **Recharts**: https://recharts.org/

## ✅ Checklist de Setup

- [ ] Node.js 18+ instalado
- [ ] Pasta do projeto criada
- [ ] Arquivos copiados
- [ ] `npm install` executado com sucesso
- [ ] `src/app/layout.tsx` criado
- [ ] `npm run dev` rodando sem erros
- [ ] Navegador abrindo em localhost:4028
- [ ] Site carregando corretamente

## 🆘 Precisa de Ajuda?

Se encontrar problemas:

1. Verifique se todos os pré-requisitos estão instalados
2. Limpe cache: `npm cache clean --force`
3. Reinstale: `npm install`
4. Reinicie o servidor
5. Verifique o console do navegador (F12)

## 🎉 Próximos Passos

Após ter o projeto rodando:

1. Customize as cores e textos
2. Adicione suas imagens/logos
3. Modifique os dados dos gráficos
4. Crie componentes adicionais
5. Deploy no Vercel ou Netlify

---

**Parabéns! Seu projeto InspectBay está pronto para ser desenvolvido! 🚀**

#!/bin/bash

echo "🚀 Configurando InspectBay..."
echo ""

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Criar pastas
echo -e "${BLUE}📁 Criando estrutura de pastas...${NC}"
mkdir -p src/app
mkdir -p public

# Mover arquivos
echo -e "${BLUE}📦 Organizando arquivos...${NC}"
if [ -f "page.tsx" ]; then
  mv page.tsx src/app/
  echo -e "${GREEN}✓ page.tsx movido para src/app/${NC}"
fi

if [ -f "globals.css" ]; then
  mv globals.css src/app/
  echo -e "${GREEN}✓ globals.css movido para src/app/${NC}"
fi

# Criar layout.tsx
echo -e "${BLUE}📝 Criando layout.tsx...${NC}"
cat > src/app/layout.tsx << 'EOF'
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
EOF

echo -e "${GREEN}✓ layout.tsx criado${NC}"

# Verificar estrutura
echo ""
echo -e "${BLUE}📂 Estrutura final:${NC}"
tree -L 2 -a 2>/dev/null || find . -maxdepth 2 -type f -o -type d | head -20

echo ""
echo -e "${GREEN}✅ Setup concluído!${NC}"
echo ""
echo -e "${YELLOW}Próximos passos:${NC}"
echo "1. npm install (se ainda não foi feito)"
echo "2. npm run dev"
echo "3. Abra http://localhost:4028"
echo ""

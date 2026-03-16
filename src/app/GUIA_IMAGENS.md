# 🎨 Guia: Como Adicionar Imagens Reais ao Site

## 📸 Versão Atual

O site usa **emojis** (símbolos de exemplo):
- 🔧 Serviços
- 🛢️ Peças
- 🏎️ Carro

Para ficar profissional, você pode adicionar **imagens reais**.

---

## 🖼️ Opção 1: Usar URLs de Imagens (Recomendado para Começar)

### Passo 1: Encontrar Imagens Online

Use sites **gratuitos**:
- **Unsplash**: https://unsplash.com (fotos grátis)
- **Pexels**: https://pexels.com (fotos grátis)
- **Pixabay**: https://pixabay.com (imagens grátis)

Procure por:
- "car maintenance"
- "auto parts"
- "mechanic workshop"
- "car repair"

### Passo 2: Copiar URL da Imagem

1. Clique com botão direito na imagem
2. Selecione "Copiar Link da Imagem"
3. Você tem algo como: `https://images.unsplash.com/photo-...`

### Passo 3: Adicionar ao Código

No arquivo `page.tsx`, procure por cada serviço e peça, e mude:

**Antes (com emoji):**
```typescript
const services = [
  {
    id: 1,
    title: 'Revisão Completa',
    image: '🔧',  // ← Emoji
    ...
  },
];
```

**Depois (com URL):**
```typescript
const services = [
  {
    id: 1,
    title: 'Revisão Completa',
    image: 'https://images.unsplash.com/photo-1487754180144-351b8a4a2ad2',
    isUrl: true,  // ← Adicione isto
    ...
  },
];
```

### Passo 4: Usar a Imagem no HTML

No template do serviço, mude:

**Antes:**
```typescript
<div className="text-6xl mb-4">{service.image}</div>
```

**Depois:**
```typescript
{service.isUrl ? (
  <img 
    src={service.image} 
    alt={service.title}
    className="w-full h-48 object-cover rounded-lg mb-4"
  />
) : (
  <div className="text-6xl mb-4">{service.image}</div>
)}
```

---

## 🖼️ Opção 2: Usar Imagens Locais (Mais Profissional)

### Passo 1: Preparar Imagens

1. Tire fotos da sua oficina com seu celular
2. Use um editor para redimensionar (1200x800px)
3. Comprima as imagens (use https://tinypng.com)

### Passo 2: Copiar para a Pasta do Projeto

```bash
# Crie pasta para imagens
mkdir -p public/images

# Copie suas imagens para:
# - public/images/servico1.jpg
# - public/images/peca1.jpg
# etc...
```

### Passo 3: Adicionar ao Código

```typescript
const services = [
  {
    id: 1,
    title: 'Revisão Completa',
    image: '/images/revisao.jpg',  // ← Caminho local
    isUrl: true,
    ...
  },
];
```

### Passo 4: Usar com Next.js Image Component (Otimizado)

```typescript
import Image from 'next/image';

// No template:
<Image
  src={service.image}
  alt={service.title}
  width={400}
  height={300}
  className="w-full h-48 object-cover rounded-lg mb-4"
/>
```

---

## 🎯 Imagens Recomendadas

### Para Serviços (6 imagens):
1. **Revisão Completa** - Mecânico inspecionando motor
2. **Troca de Óleo** - Óleo sendo derramado em motor
3. **Freios** - Pastilha de freio ou disco
4. **Pneus** - Pneu de carro na roda
5. **Bateria** - Bateria sendo instalada
6. **Ar Condicionado** - Técnico consertando ar

### Para Peças (6 imagens):
1. **Filtro de Ar** - Filtro de ar limpo
2. **Pastilha de Freio** - Pastilha vermelha/preta
3. **Óleo** - Garrafa de óleo sintético
4. **Vela** - Vela de ignição brilhante
5. **Amortecedor** - Amortecedor preto
6. **Correia** - Correia de transmissão

---

## 📋 Exemplo Completo Modificado

```typescript
const services = [
  {
    id: 1,
    title: 'Revisão Completa',
    description: 'Verificação total do seu veículo',
    price: 'R$ 199,00',
    image: 'https://images.unsplash.com/photo-1487754180144-351b8a4a2ad2',
    isUrl: true,  // ← URL de imagem
    duration: '2h'
  },
  {
    id: 2,
    title: 'Troca de Óleo',
    description: 'Troca de óleo e filtro',
    price: 'R$ 89,00',
    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b',
    isUrl: true,  // ← URL de imagem
    duration: '30min'
  },
  // ... mais serviços
];
```

---

## 🔧 Código Modificado para Mostrar Imagens

### No Arquivo `page.tsx`, encontre:

```typescript
{services.map((service) => (
  <div key={service.id} className="...">
    <div className="text-6xl mb-4">{service.image}</div>
    {/* ... resto do código */}
  </div>
))}
```

### Mude para:

```typescript
{services.map((service) => (
  <div key={service.id} className="...">
    {service.isUrl ? (
      <img 
        src={service.image} 
        alt={service.title}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
    ) : (
      <div className="text-6xl mb-4">{service.image}</div>
    )}
    {/* ... resto do código */}
  </div>
))}
```

---

## 🎨 Recursos Gratuitos de Imagens

| Site | Características |
|------|-----------------|
| **Unsplash** | Fotos de alta qualidade, grátis |
| **Pexels** | Muitas fotos de carros e oficinas |
| **Pixabay** | Imagens e vetores |
| **Freepik** | Fotos e ilustrações |
| **Cloudinary** | Hospedagem de imagens gratuita |

---

## 💡 Dicas Importantes

1. **Tamanho**: Use imagens de no máximo 1MB
2. **Resolução**: 1200x800px é ideal
3. **Formato**: JPG ou WebP é melhor que PNG
4. **Compressão**: Use https://tinypng.com para comprimir
5. **Consistência**: Use imagens com estilos similares

---

## ✅ Próximos Passos

### Rápido (Com URLs):
1. Procure 6 imagens de serviços no Unsplash
2. Procure 6 imagens de peças no Unsplash
3. Copie os links
4. Cole no código conforme exemplo acima

### Profissional (Com Imagens Locais):
1. Tire fotos da sua oficina
2. Redimensione para 1200x800px
3. Comprima no TinyPNG
4. Copie para `public/images/`
5. Use os caminhos locais no código

---

**Seu site ficará muito mais profissional com imagens reais! 📸🚗**

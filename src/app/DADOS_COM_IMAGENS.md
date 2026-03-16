# 📝 Dados com URLs de Imagens - Pronto para Usar

Copie e cole este código no seu `page.tsx` para usar imagens reais (Unsplash).

---

## 🔧 Serviços com Imagens

```typescript
const services = [
  {
    id: 1,
    title: 'Revisão Completa',
    description: 'Verificação total do seu veículo',
    price: 'R$ 199,00',
    image: 'https://images.unsplash.com/photo-1487754180144-351b8a4a2ad2?w=400&h=300&fit=crop',
    isUrl: true,
    duration: '2h'
  },
  {
    id: 2,
    title: 'Troca de Óleo',
    description: 'Troca de óleo e filtro',
    price: 'R$ 89,00',
    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=300&fit=crop',
    isUrl: true,
    duration: '30min'
  },
  {
    id: 3,
    title: 'Freios',
    description: 'Reparo e manutenção de freios',
    price: 'R$ 250,00',
    image: 'https://images.unsplash.com/photo-1486262715619-3417ca6ef038?w=400&h=300&fit=crop',
    isUrl: true,
    duration: '1h'
  },
  {
    id: 4,
    title: 'Pneus',
    description: 'Troca e balanceamento de pneus',
    price: 'R$ 150,00',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
    isUrl: true,
    duration: '45min'
  },
  {
    id: 5,
    title: 'Bateria',
    description: 'Troca e carregamento de bateria',
    price: 'R$ 120,00',
    image: 'https://images.unsplash.com/photo-1517420879691-1eae9a4d0c51?w=400&h=300&fit=crop',
    isUrl: true,
    duration: '30min'
  },
  {
    id: 6,
    title: 'Ar Condicionado',
    description: 'Limpeza e recarga de ar condicionado',
    price: 'R$ 180,00',
    image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400&h=300&fit=crop',
    isUrl: true,
    duration: '1h'
  }
];
```

---

## 🛢️ Peças com Imagens

```typescript
const parts = [
  {
    id: 1,
    name: 'Filtro de Ar',
    price: 'R$ 45,00',
    image: 'https://images.unsplash.com/photo-1589519160732-57fc498494f8?w=400&h=300&fit=crop',
    isUrl: true,
    category: 'Filtros'
  },
  {
    id: 2,
    name: 'Pastilha de Freio',
    price: 'R$ 85,00',
    image: 'https://images.unsplash.com/photo-1486262715619-3417ca6ef038?w=400&h=300&fit=crop',
    isUrl: true,
    category: 'Freios'
  },
  {
    id: 3,
    name: 'Óleo Sintetizado',
    price: 'R$ 65,00',
    image: 'https://images.unsplash.com/photo-1615573709498-a0ff670ce338?w=400&h=300&fit=crop',
    isUrl: true,
    category: 'Óleos'
  },
  {
    id: 4,
    name: 'Vela de Ignição',
    price: 'R$ 25,00',
    image: 'https://images.unsplash.com/photo-1517420879691-1eae9a4d0c51?w=400&h=300&fit=crop',
    isUrl: true,
    category: 'Motor'
  },
  {
    id: 5,
    name: 'Amortecedor',
    price: 'R$ 320,00',
    image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400&h=300&fit=crop',
    isUrl: true,
    category: 'Suspensão'
  },
  {
    id: 6,
    name: 'Correia de Transmissão',
    price: 'R$ 95,00',
    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=300&fit=crop',
    isUrl: true,
    category: 'Transmissão'
  }
];
```

---

## 🔄 Código para Renderizar Imagens

No template dos serviços, procure por:

```typescript
{services.map((service) => (
  <div key={service.id} className="...">
    <div className="text-6xl mb-4">{service.image}</div>  // ← Mude isto
```

E substitua por:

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
```

Da mesma forma para as peças:

```typescript
{parts.map((part) => (
  <div key={part.id} className="...">
    <div className="text-5xl mb-4">{part.image}</div>  // ← Mude isto
```

Substitua por:

```typescript
{parts.map((part) => (
  <div key={part.id} className="...">
    {part.isUrl ? (
      <img 
        src={part.image} 
        alt={part.name}
        className="w-full h-32 object-cover rounded-lg mb-4"
      />
    ) : (
      <div className="text-5xl mb-4">{part.image}</div>
    )}
```

---

## ✅ Próximos Passos

1. Copie os dados acima
2. Atualize os arrays no seu `page.tsx`
3. Atualize os templates para mostrar imagens
4. Execute `npm run dev`
5. Veja as imagens reais aparecendo!

---

**Seu site agora terá imagens profissionais! 🎨✨**

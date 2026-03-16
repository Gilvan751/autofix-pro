# 🎨 Ícones Disponíveis - @heroicons/react

## ❌ O que foi corrigido

O ícone **`ZoomInIcon`** não existe no `@heroicons/react/24/solid`.

Substituímos por **`MagnifyingGlassIcon`** que é equivalente (lupa de zoom).

---

## ✅ Ícones Disponíveis Úteis

Aqui estão os ícones mais úteis para usar no projeto:

### **Ícones de Ação**
```typescript
import {
  CheckCircleIcon,      // ✓ Círculo com check (já usando)
  CheckIcon,            // ✓ Simples check
  XCircleIcon,          // ✗ Círculo com X
  ExclamationIcon,      // ⚠️ Alerta
  InformationCircleIcon, // ℹ️ Informação
} from '@heroicons/react/24/solid';
```

### **Ícones de Busca e Visualização**
```typescript
import {
  MagnifyingGlassIcon,  // 🔍 Lupa de busca (substituiu ZoomInIcon)
  EyeIcon,              // 👁️ Ver/Visualizar
  EyeSlashIcon,         // 👁️‍🗨️ Ocultar
  ViewfinderCircleIcon, // 🎯 Visualizar/Inspecionar
} from '@heroicons/react/24/solid';
```

### **Ícones de Segurança**
```typescript
import {
  ShieldCheckIcon,      // 🛡️ Escudo com check (já usando)
  ShieldExclamationIcon, // 🛡️⚠️ Escudo com aviso
  LockClosedIcon,       // 🔒 Cadeado fechado
  LockOpenIcon,         // 🔓 Cadeado aberto
} from '@heroicons/react/24/solid';
```

### **Ícones de Dados e Gráficos**
```typescript
import {
  ChartBarIcon,         // 📊 Gráfico de barras
  ChartPieIcon,         // 📈 Gráfico de pizza
  ArrowTrendingUpIcon,  // 📈 Tendência para cima
  ArrowTrendingDownIcon, // 📉 Tendência para baixo
  SparklesIcon,         // ✨ Efeito especial (já usando)
} from '@heroicons/react/24/solid';
```

### **Ícones de Navegação**
```typescript
import {
  HomeIcon,             // 🏠 Casa/Home
  MenuIcon,             // ☰ Menu
  XMarkIcon,            // ✕ Fechar (X)
  ChevronRightIcon,     // ▶️ Seta direita
  ChevronLeftIcon,      // ◀️ Seta esquerda
} from '@heroicons/react/24/solid';
```

### **Ícones de Computador e Dispositivos**
```typescript
import {
  ComputerDesktopIcon,  // 🖥️ Computador
  DevicePhoneMobileIcon, // 📱 Celular
  CpuChipIcon,          // 💻 Chip/Processador
  ServerIcon,           // 🖧 Servidor
} from '@heroicons/react/24/solid';
```

### **Ícones de Configuração**
```typescript
import {
  Cog6ToothIcon,        // ⚙️ Engrenagem/Configurações
  WrenchScrewdriverIcon, // 🔧 Ferramenta
  SliderIcon,           // 🎚️ Slider/Ajuste
  AdjustmentsHorizontalIcon, // 🔘 Ajustes
} from '@heroicons/react/24/solid';
```

### **Ícones de Comunicação**
```typescript
import {
  EnvelopeIcon,         // 📧 Email
  ChatBubbleLeftIcon,   // 💬 Chat/Mensagem
  BellIcon,             // 🔔 Notificação
  QuestionMarkCircleIcon, // ❓ Ajuda
} from '@heroicons/react/24/solid';
```

---

## 📝 Exemplo de Uso

### Antes (Errado ❌)
```typescript
import { ZoomInIcon } from '@heroicons/react/24/solid';

<ZoomInIcon className="w-6 h-6" />
```

### Depois (Correto ✅)
```typescript
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';

<MagnifyingGlassIcon className="w-6 h-6" />
```

---

## 🔗 Referências Úteis

- **Documentação Oficial**: https://heroicons.com/
- **Npm Package**: https://www.npmjs.com/package/@heroicons/react
- **GitHub**: https://github.com/tailwindlabs/heroicons

---

## 💡 Dicas

1. **Sempre verificar no site oficial** antes de usar um ícone
2. **24/solid** são ícones sólidos 24x24
3. **24/outline** também existem versões em outline
4. Use **w-6 h-6** para tamanho padrão (24px)
5. Use **w-8 h-8** para tamanho maior (32px)

---

## ✅ Status Atual

- ✅ `ZoomInIcon` foi removido
- ✅ `MagnifyingGlassIcon` foi adicionado
- ✅ Arquivo `page.tsx` corrigido
- ✅ Pronto para usar!

Execute `npm run dev` novamente e o site deve funcionar! 🚀

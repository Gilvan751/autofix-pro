# 🌓 Tema Toggle - Claro & Escuro no Mesmo Código

## ✨ O que foi Implementado?

Um **botão simples** que alterna entre tema **claro** (☀️) e **escuro** (🌙)!

---

## 🎯 Funcionalidades

✅ **Botão no Navbar** - Facilmente acessível  
✅ **Toggle Suave** - Transição com duração 300ms  
✅ **Memória** - Salva a preferência em localStorage  
✅ **Preferência do Sistema** - Detecta tema escuro do SO  
✅ **Mesmo Código** - Sem duplicação de arquivos  
✅ **Responsivo** - Funciona em todos os dispositivos  

---

## 🔘 Como Funciona o Botão?

### Localização
Na **navbar**, à direita da navegação, antes do carrinho:

```
[Logo] [Menu] [Serviços] [Peças] [Sobre] [Contato] [☀️/🌙] [🛒 0]
                                                      ↑
                                            Botão Toggle
```

### Ícones
- **☀️ Sol** = Tema claro está ativo
- **🌙 Lua** = Tema escuro está ativo

### Clique para Alternar
```
Clique no botão → Muda de tema
                → Salva preferência
                → Próxima vez abre com o tema salvo
```

---

## 🎨 O que Muda?

### Tema Claro ☀️
```
Fundo:    Branco
Texto:    Preto
Cards:    Branco com bordas claras
Botões:   Azul
Navbar:   Branco com borda clara
```

### Tema Escuro 🌙
```
Fundo:    Cinza escuro
Texto:    Branco
Cards:    Cinza escuro com bordas escuras
Botões:   Azul escuro
Navbar:   Cinza escuro com borda escura
```

---

## 💻 Código Explicado

### 1. **Estado do Tema**
```typescript
const [isDark, setIsDark] = useState(false);
```
Controla se o tema é escuro ou não.

### 2. **Função Toggle**
```typescript
const toggleTheme = () => {
  const newTheme = !isDark;
  setIsDark(newTheme);
  localStorage.setItem('theme', newTheme ? 'dark' : 'light');
};
```
- Alterna o estado
- Salva em localStorage

### 3. **Detectar Preferência ao Carregar**
```typescript
useEffect(() => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    setIsDark(savedTheme === 'dark');
  } else {
    // Detecta preferência do sistema
    setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
}, []);
```
- Verifica se tem tema salvo
- Se não, usa a preferência do SO

### 4. **Botão no Navbar**
```typescript
<button
  onClick={toggleTheme}
  className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-300"
>
  {isDark ? (
    <SunIcon className="w-5 h-5 text-yellow-500" />
  ) : (
    <MoonIcon className="w-5 h-5 text-gray-700" />
  )}
</button>
```

### 5. **Classes com Dark Mode**
Em todo o código, usamos:
```typescript
className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
```

Isso significa:
- `bg-white` = cor em tema claro
- `dark:bg-gray-800` = cor em tema escuro

---

## 🚀 Como Usar

### Passo 1: Baixar
- Baixe o novo `page.tsx`

### Passo 2: Copiar
```bash
cp page.tsx src/app/page.tsx
```

### Passo 3: Testar
```bash
npm run dev
```

### Passo 4: Clicar no Botão
- Abra http://localhost:4028
- Procure o botão ☀️/🌙 na navbar
- Clique para alternar!

---

## 🎯 O que Muda Automaticamente

Ao clicar no botão, mudam:

✅ **Navbar** - De branco para cinza escuro  
✅ **Fundo geral** - De branco para cinza escuro  
✅ **Cards** - De branco para cinza escuro  
✅ **Texto** - De preto para branco  
✅ **Bordas** - De claras para escuras  
✅ **Botões** - Cores ajustadas  
✅ **Tudo** - Com transição suave 300ms  

---

## 💾 Memória do Tema

A preferência é salva em **localStorage**:

```javascript
// Ao mudar o tema, salva:
localStorage.setItem('theme', 'dark'); // ou 'light'

// Ao carregar, recupera:
const savedTheme = localStorage.getItem('theme');
```

### Resultado
- Você alterna para tema escuro
- Fecha o navegador
- Abre novamente
- **Tema escuro já está lá! ✨**

---

## 🎨 Personalizações Possíveis

### Mudar Ícone do Botão
Procure por:
```typescript
<SunIcon className="w-5 h-5 text-yellow-500" />
<MoonIcon className="w-5 h-5 text-gray-700" />
```

E mude para outros ícones do `@heroicons/react`.

### Mudar Cores do Tema Escuro
Procure por `dark:bg-gray-800` e mude para:
- `dark:bg-gray-900` (mais escuro)
- `dark:bg-slate-800` (mais azulado)
- `dark:bg-gray-700` (mais claro)

### Mudar Velocidade da Transição
Procure por `duration-300` e mude para:
- `duration-200` (mais rápido)
- `duration-500` (mais lento)

---

## ✅ Checklist

- [ ] Baixou o novo `page.tsx`
- [ ] Copiou para `src/app/page.tsx`
- [ ] Executou `npm run dev`
- [ ] Abriu http://localhost:4028
- [ ] Viu o botão ☀️/🌙 na navbar
- [ ] Clicou para alternar temas
- [ ] Fechou e reabriu (tema foi salvo)
- [ ] Funcionou perfeitamente!

---

## 🐛 Troubleshooting

### Botão não funciona?
```bash
# Limpe cache e reinstale
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Tema não muda?
- Certifique-se que clicou o botão
- Abra o console (F12) e veja se há erros
- Verifique o localStorage (F12 > Application > Local Storage)

### Tema não salva?
- localStorage pode estar desabilitado
- Tente em modo anônimo (sem extensões)

---

## 📚 Código Pronto para Copiar

Se quiser adicionar tema toggle em outro projeto:

```typescript
import { useState, useEffect } from 'react';
import { MoonIcon, SunIcon } from '@heroicons/react/24/solid';

export default function Component() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  return (
    <div className={isDark ? 'dark' : ''}>
      <button onClick={toggleTheme}>
        {isDark ? <SunIcon /> : <MoonIcon />}
      </button>
    </div>
  );
}
```

---

## 🌟 Resultado Final

Você terá um site com:
- ✅ Tema claro belo e limpo
- ✅ Tema escuro elegante e sofisticado
- ✅ Botão simples para alternar
- ✅ Memória da preferência
- ✅ Transições suaves
- ✅ Totalmente responsivo

**Tudo no mesmo arquivo! 🎉**

---

**Seu site agora é profissional com ambos os temas! 🌓✨**

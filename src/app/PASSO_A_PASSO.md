# 📋 GUIA PASSO A PASSO - InspectBay (Solução dos Problemas)

## 🎯 O que aconteceu?

Você já executou `npm install` com sucesso! ✅  
Mas faltam 2 coisas para o servidor iniciar:

1. ❌ Pasta `src/app/` não estava criada
2. ❌ Arquivo `layout.tsx` estava faltando
3. ❌ `next.config.ts` tinha uma opção inválida para Next.js 15

## 🔧 Solução (Escolha uma)

### **OPÇÃO A: Automática (Mais Rápido)**

Execute este comando na pasta `inspectbay`:

```bash
bash setup.sh
```

Pronto! A estrutura está montada. Vá para o passo **Iniciar Servidor** abaixo.

---

### **OPÇÃO B: Manual com Comandos**

Na pasta `inspectbay`, execute:

```bash
# Criar pasta
mkdir -p src/app

# Você recebeu estes arquivos:
# - layout.tsx
# - page.tsx (corrigido)
# - globals.css

# Copie para os locais corretos:
# 1. layout.tsx → src/app/layout.tsx
# 2. page.tsx → src/app/page.tsx
# 3. globals.css → src/app/globals.css

# Ou use um dos comandos (Linux/Mac):
mv page.tsx src/app/
mv globals.css src/app/
cp layout.tsx src/app/
```

**Windows (PowerShell):**
```powershell
mkdir -p src/app
move page.tsx src/app/
move globals.css src/app/
copy layout.tsx src/app/
```

---

### **OPÇÃO C: Manual no Explorador**

1. Abra o explorador de arquivos na pasta `inspectbay`
2. Crie uma pasta chamada `src`
3. Dentro de `src`, crie uma pasta chamada `app`
4. Copie estes 3 arquivos para dentro de `src/app/`:
   - `layout.tsx`
   - `page.tsx`
   - `globals.css`

---

## ✅ Verificar Estrutura

Depois de mover os arquivos, sua pasta deve ficar assim:

```
inspectbay/
├── src/
│   └── app/
│       ├── layout.tsx       ← Criado
│       ├── page.tsx         ← Movido
│       └── globals.css      ← Movido
├── node_modules/            ← Criado com npm install
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── .eslintrc.js
├── .prettierrc.json
├── postcss.config.js
├── README.md
└── SETUP.md
```

Para verificar no terminal:

```bash
# Linux/Mac
ls -la src/app/

# Windows PowerShell
dir src/app/

# Deve mostrar:
# - layout.tsx
# - page.tsx
# - globals.css
```

---

## 🚀 Iniciar Servidor

Agora que tudo está no lugar certo:

```bash
npm run dev
```

### ✅ Se tudo correr bem, você verá:

```
 ⚠ Invalid next.config.ts options detected:    ← Você já recebeu este corrigido
 ⚠     Unrecognized key(s) in object: 'swcMinify'
```

**Solução**: Use o `next.config.ts` que fornecemos (já sem `swcMinify`)

Depois:
```
   ▲ Next.js 15.5.12
   - Local:        http://localhost:4028
   - Network:      http://10.0.0.40:4028
   
 ✓ Ready in 2.5s
```

---

## 🌐 Acessar o Site

Abra seu navegador e vá para:

### **http://localhost:4028**

Você deve ver a página do InspectBay carregada! 🎉

---

## ⚠️ Se ainda tiver problemas

### Problema: "swcMinify is not allowed"

```bash
# Use o next.config.ts que fornecemos
# Ele já não tem a opção swcMinify
# Ou remova manualmente esta linha:
# swcMinify: true,
```

### Problema: "Cannot find module './globals.css'"

Significa que `globals.css` não está em `src/app/`  
Use o método manual para copiar novamente.

### Problema: "Cannot find module './layout.tsx'" ou erro de layout

Use o arquivo `layout.tsx` que fornecemos.

### Problema: Porta 4028 já está em uso

```bash
# Tente outra porta
PORT=3000 npm run dev

# Ou feche o outro servidor que está usando 4028
```

### Problema: node_modules corrompido

```bash
# Limpe e reinstale
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## 📝 Resumo Final

| Passo | O que fazer | Status |
|-------|-----------|--------|
| 1 | Criar pasta `src/app/` | ✅ |
| 2 | Copiar `layout.tsx` | ✅ |
| 3 | Copiar `page.tsx` | ✅ |
| 4 | Copiar `globals.css` | ✅ |
| 5 | Usar `next.config.ts` correto | ✅ |
| 6 | `npm install` | ✅ Já fez |
| 7 | `npm run dev` | 🚀 Próximo |
| 8 | Abrir http://localhost:4028 | 🎉 Final |

---

## 💡 Dica de Ouro

Se tudo der errado, comece do zero (backup primeiro):

```bash
# Backup dos arquivos
cp -r . ../inspectbay-backup

# Limpar
rm -rf node_modules package-lock.json src .next

# Criar pasta
mkdir -p src/app

# Copiar arquivos corretos (fornecidos)
# - layout.tsx → src/app/layout.tsx
# - page.tsx → src/app/page.tsx
# - globals.css → src/app/globals.css

# Reinstalar
npm install
npm run dev
```

---

**Você está quase lá! Execute os passos e vamos deixar o site rodando! 🚀**

Qualquer dúvida, me chama!

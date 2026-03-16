# 🔧 Solução Rápida - InspectBay Setup

## ❌ Problemas Encontrados

1. ✓ `swcMinify` removido do `next.config.ts`
2. ✓ Faltava pasta `src/app/`
3. ✓ Faltava arquivo `layout.tsx`

## ✅ Solução (Copie e Cole)

Execute estes comandos na pasta `inspectbay`:

### Opção 1: Manual (Recomendado para entender)

```bash
# 1. Criar pasta
mkdir -p src/app

# 2. Mover arquivos
mv page.tsx src/app/
mv globals.css src/app/

# 3. Criar layout.tsx (copie o arquivo layout.tsx para src/app/)
# Você recebeu este arquivo, copie para src/app/layout.tsx
```

### Opção 2: Automático (Com Script Bash)

```bash
# Execute o script de setup
bash setup.sh

# Depois inicie o servidor
npm run dev
```

### Opção 3: Manual no Editor

1. **Crie a pasta** `src/app/` no seu projeto
2. **Copie os arquivos:**
   - `page.tsx` → `src/app/page.tsx`
   - `globals.css` → `src/app/globals.css`
   - `layout.tsx` → `src/app/layout.tsx` (use o arquivo fornecido)

## 📁 Estrutura Final Correta

```
inspectbay/
├── src/
│   └── app/
│       ├── layout.tsx      ✓ Criado
│       ├── page.tsx        ✓ Movido
│       └── globals.css     ✓ Movido
├── public/                 (vazio, para imagens)
├── node_modules/           (criado com npm install)
├── package.json            ✓
├── next.config.ts          ✓ (corrigido - removido swcMinify)
├── tailwind.config.ts      ✓
├── tsconfig.json           ✓
├── .eslintrc.js            ✓
├── .prettierrc.json        ✓
├── postcss.config.js       ✓
├── README.md               ✓
└── SETUP.md                ✓
```

## 🚀 Depois de Organizar os Arquivos

```bash
# Inicie o servidor
npm run dev

# Deve aparecer:
# ✓ Starting...
# - Local:        http://localhost:4028
# - Network:      http://10.0.0.40:4028
```

## ⚠️ Se ainda tiver erros

### Erro: "Invalid next.config.ts options"
- ✅ **Resolvido**: Removemos `swcMinify` do arquivo
- Atualize o `next.config.ts` que fornecemos

### Erro: "Couldn't find any `pages` or `app` directory"
- ✅ **Resolvido**: Crie a pasta `src/app/` e mova os arquivos
- Use o script `setup.sh` ou siga os passos manuais

### Erro: "Cannot find module"
```bash
# Limpe e reinstale
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 🎯 Checklist Final

- [ ] Pasta `src/app/` criada
- [ ] `page.tsx` em `src/app/`
- [ ] `globals.css` em `src/app/`
- [ ] `layout.tsx` em `src/app/`
- [ ] `next.config.ts` atualizado (sem `swcMinify`)
- [ ] `npm install` executado com sucesso
- [ ] `npm run dev` rodando sem erros
- [ ] Site carregando em http://localhost:4028

## 💡 Dica Extra

Se preferir, você pode iniciar do zero:

```bash
# Backup dos arquivos atuais
cp -r . ../inspectbay-backup

# Limpar tudo
rm -rf node_modules package-lock.json src

# Criar estrutura
mkdir -p src/app

# Copiar arquivos corretos (fornecidos)
# - page.tsx para src/app/
# - globals.css para src/app/
# - layout.tsx para src/app/

# Reinstalar
npm install
npm run dev
```

---

**Qualquer dúvida, siga este guia passo a passo! 🎉**

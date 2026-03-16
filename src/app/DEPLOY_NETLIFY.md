# 🚀 Deploy Next.js na Netlify - Guia Completo

## ✨ Por Que Netlify é Melhor?

✅ **Grátis** - Para a maioria dos projetos  
✅ **Automático** - Deploy a cada push no GitHub  
✅ **Simples** - Sem configurar servidor  
✅ **Rápido** - CDN global  
✅ **HTTPS** - Grátis automaticamente  
✅ **Escalável** - Cresce com você  

---

## 📋 Pré-requisitos

Você precisa ter:
- ✅ Conta **GitHub** (grátis em github.com)
- ✅ Conta **Netlify** (grátis em netlify.com)
- ✅ Seu projeto Next.js pronto
- ✅ Seu domínio (para apontar depois)

---

## 🎯 Fluxo Netlify

```
Seu Computador
    ↓
GitHub (seu código)
    ↓
Netlify (lê GitHub, faz build, publica)
    ↓
seu-dominio.com (online!)
```

---

## 🔧 Passo a Passo

### **Passo 1: Criar Conta GitHub (Se Não Tiver)**

```
1. Vá para: https://github.com
2. Clique: "Sign up"
3. Crie usuário e senha
4. Confirme email
5. Pronto!
```

### **Passo 2: Criar Repositório GitHub**

```
1. Login no GitHub
2. Clique: "New" (novo repositório)
3. Nome: autofix-pro
4. Descrição: Site da oficina
5. Público (recomendado)
6. Create Repository
```

### **Passo 3: Enviar Código para GitHub**

No seu computador, na pasta do projeto:

```bash
# Inicializar git
git init

# Adicionar todos os arquivos
git add .

# Commitar
git commit -m "Initial commit - AutoFix Pro"

# Adicionar origem (copie o link do seu repositório GitHub)
git remote add origin https://github.com/seu-usuario/autofix-pro.git

# Enviar para GitHub
git branch -M main
git push -u origin main
```

### **Passo 4: Criar Conta Netlify**

```
1. Vá para: https://netlify.com
2. Clique: "Sign up"
3. Opções:
   - Sign up with GitHub (mais fácil!)
   - Email
4. Autorize o GitHub
```

### **Passo 5: Conectar Repositório no Netlify**

```
1. Login Netlify
2. Clique: "New site from Git"
3. Selecione: GitHub
4. Autorize se pedir
5. Procure: autofix-pro
6. Clique no repositório
```

### **Passo 6: Configurar Build**

Netlify mostrar uma tela com campos:

```
Owner:              seu-usuario
Repository:         autofix-pro
Branch to deploy:   main
Build command:      npm run build
Publish directory:  .next/standalone
```

**Copie exatamente assim:**

```
Build command: next build
Publish directory: .next/standalone
```

Se não aparecer, clique em "show advanced" e preencha manualmente.

### **Passo 7: Deploy!**

```
1. Clique: "Deploy site"
2. Aguarde 2-5 minutos
3. Netlify faz:
   - npm install
   - npm run build
   - Deploy automático
4. Pronto! ✨
```

### **Passo 8: Ver Site**

Netlify gera URL automática:

```
seu-site.netlify.app
```

Clique para testar!

---

## 🌐 Apontar Seu Domínio (Hosteverge)

### **Opção 1: Usar Nameservers Netlify (Mais Fácil)**

#### **No Netlify:**

```
1. Site settings → Domain management
2. Add custom domain
3. Digite: seu-dominio.com
4. Copy the nameservers (4 URLs)
```

#### **No Hosteverge cPanel:**

```
1. Zone Editor (ou Nameservers)
2. Remova nameservers antigos
3. Adicione os 4 do Netlify:
   - dns1.p01.nsone.net
   - dns2.p01.nsone.net
   - dns3.p01.nsone.net
   - dns4.p01.nsone.net
   (Exemplo, use os do seu Netlify!)
4. Salve
5. Aguarde 24 horas para propagar
```

**Resultado:**
```
seu-dominio.com → Netlify → Seu site online!
```

### **Opção 2: Apontar com Registro A (Se Ficar no Hosteverge)**

#### **No Netlify:**

```
1. Site settings → Domain management
2. Veja o IP do Netlify
3. Copy: 75.2.60.5 (exemplo)
```

#### **No Hosteverge cPanel:**

```
1. Zone Editor
2. Edite registro A:
   @ → 75.2.60.5 (do Netlify)
   www → 75.2.60.5
3. Salve
```

**Resultado:**
```
seu-dominio.com aponta para Netlify
```

---

## 🔄 Atualizar Código Depois

### **Quando Quiser Mudar Algo:**

```bash
# 1. Edite arquivo no seu PC
nano src/app/page.tsx

# 2. Commitar
git add .
git commit -m "Update: mudei preço do serviço"

# 3. Enviar para GitHub
git push

# 4. Netlify detecta automaticamente
# 5. Faz build novamente
# 6. Publica novo site
```

**Automático! 🤖**

---

## 🔒 Variáveis de Ambiente (Se Precisar)

Se precisar adicionar variáveis (API keys, etc):

```
1. Netlify → Site settings → Build & deploy
2. Environment
3. Add environment variable
4. KEY: NODE_ENV
5. VALUE: production
6. Save
7. Deploy novamente
```

---

## 📊 Fluxo Completo

```
seu-pc/
├── Edita código
└── git push

    ↓ (GitHub detecta)

GitHub/
├── Armazena código

    ↓ (Netlify detecta)

Netlify/
├── npm install
├── npm run build
├── Deploy automático

    ↓

seu-dominio.com
└── ✅ Online com nova versão!
```

---

## ✅ Checklist

- [ ] Conta GitHub criada
- [ ] Repositório criado
- [ ] Código enviado para GitHub
- [ ] Conta Netlify criada
- [ ] Site conectado ao repositório
- [ ] Build configurado
- [ ] Deploy realizado
- [ ] Site online em netlify.app
- [ ] Domínio apontado para Netlify
- [ ] seu-dominio.com funcionando

---

## 🎯 Comparação: Netlify vs Hosteverge

| Aspecto | Netlify | Hosteverge |
|---------|---------|-----------|
| **Setup** | 5 min | 15 min |
| **Custo** | Grátis | ~R$ 20-50/mês |
| **Atualizar** | git push | Upload manual |
| **Performance** | Excelente (CDN) | Boa |
| **Escalabilidade** | Automática | Manual |
| **Suporte** | Email | Ticketing |
| **Domínio** | Aponta fácil | WordPress conflita |

**Netlify é mais fácil! ✨**

---

## 🚀 Comandos Rápidos (Referência)

```bash
# Criar repositório local
git init

# Adicionar todos arquivos
git add .

# Commitar
git commit -m "mensagem"

# Enviar para GitHub
git push

# Ver status
git status

# Ver histórico
git log
```

---

## 💡 Pro Tips

### **Dica 1: Deploy Preview**
Netlify cria preview automático para cada pull request:
```
seu-site-pr-1.netlify.app
```

### **Dica 2: Build Triggers**
Pode triggerar builds manualmente:
```
Netlify → Deploys → Trigger deploy → Deploy site
```

### **Dica 3: Analytics**
Veja quantas pessoas visitam:
```
Netlify → Analytics
```

### **Dica 4: Redirects**
Se precisar redirecionar URLs:
```
Crie: _redirects na public/
```

---

## 🆘 Problemas Comuns

### **Problema: Build fails**

```
1. Verifique logs no Netlify → Deploys
2. Procure por erro (npm, node, etc)
3. Corrija no seu PC
4. git push novamente
```

### **Problema: Domínio não conecta**

```
1. Aguarde 24h para DNS propagar
2. Verifique nameservers estão corretos
3. Teste: nslookup seu-dominio.com
```

### **Problema: Site muito lento**

```
1. Otimize imagens
2. Remova node_modules antes de push
3. Use Netlify Analytics para debug
```

---

## 📞 Suporte Netlify

Se tiver dúvidas:

```
Netlify → Site settings → Support
Email: support@netlify.com
Chat: No dashboard
Docs: https://docs.netlify.com
```

---

## 🎉 Resultado Final

```
✅ Seu site online em: seu-dominio.com
✅ HTTPS/SSL: Grátis automático
✅ Atualizações: Automáticas com git push
✅ Performance: Excelente com CDN
✅ Custo: Grátis!
✅ Sem conflito com WordPress! 🎊
```

---

## 📚 Próximos Passos

1. **Crie conta GitHub**
2. **Crie repositório**
3. **Envie código**
4. **Crie conta Netlify**
5. **Conecte repositório**
6. **Deploy!**
7. **Aponte domínio**
8. **Pronto! 🚀**

---

**Netlify é realmente muito mais fácil que servidor próprio! Você vai amar! 💙**

Qualquer dúvida, me chama!

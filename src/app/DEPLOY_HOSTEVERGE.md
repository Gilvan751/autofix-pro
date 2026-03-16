# 🚀 Deploy no Hosteverge (cPanel) - Guia Completo

## ✅ Você Está no Lugar Certo!

Hosteverge usa **cPanel**, o que torna muito mais fácil! 🎉

---

## 📋 Pré-requisitos

Você precisa ter:
- ✅ Acesso ao **cPanel** do Hosteverge
- ✅ Seu **domínio** já apontado para Hosteverge
- ✅ Seu projeto Next.js pronto
- ✅ Arquivos do projeto (página.tsx, etc)

---

## 🔑 Como Acessar cPanel Hosteverge

### **Opção 1: Pelo Email**
```
1. Hosteverge envia email com dados de acesso
2. Link parecido com: seu-dominio.com:2083
3. Ou: seu-ip-do-servidor:2083
```

### **Opção 2: Pelo Site**
```
1. Vá para: https://seu-dominio.com:2083
2. Ou: https://seu-ip:2083
3. Digite usuário e senha
```

### **Opção 3: Pelo Painel da Hosteverge**
```
1. Acesse: https://cliente.hosteverge.com.br (ou seu link)
2. Faça login
3. Clique em "cPanel" ou "Gerenciar"
```

---

## 🎯 Passo a Passo no cPanel

### **Passo 1: Acessar File Manager**

```
1. Login no cPanel
2. Procure por: "File Manager"
3. Clique para abrir
4. Selecione: "public_html"
```

### **Passo 2: Preparar o Projeto**

No seu computador:

```bash
# Vá até a pasta do projeto
cd ~/Documentos/inspectbay

# Remova pastas que não precisa enviar
rm -rf node_modules
rm -rf .next
rm -rf .git

# Comprima tudo
zip -r autofix-pro.zip .
```

### **Passo 3: Upload do Projeto**

No cPanel File Manager:

```
1. Clique em "Upload"
2. Selecione seu arquivo: autofix-pro.zip
3. Espere finalizar
4. Clique com botão direito → "Extract"
5. Descompacte na pasta public_html
```

**Resultado esperado:**
```
public_html/
├── autofix-pro/
│   ├── src/
│   ├── package.json
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── ... (outros arquivos)
```

### **Passo 4: Acessar Terminal SSH**

No cPanel:

```
1. Procure por: "Terminal" ou "SSH"
2. Clique para abrir
3. Uma aba preta abre (terminal)
```

### **Passo 5: Navegar até a Pasta**

No terminal:

```bash
# Entrar na pasta do projeto
cd public_html/autofix-pro

# Verificar conteúdo
ls -la

# Você deve ver: package.json, src/, etc
```

### **Passo 6: Instalar Node.js (se necessário)**

No cPanel:

```
1. Procure por: "Setup Node.js App"
2. Se não aparecer, Node.js já está pronto
```

### **Passo 7: Instalar Dependências**

No terminal:

```bash
# Dentro da pasta do projeto
cd ~/public_html/autofix-pro

# Instalar npm packages
npm install

# Isso vai levar alguns minutos...
# Aguarde até ver: "added XXX packages"
```

### **Passo 8: Build do Projeto**

```bash
# Criar versão otimizada
npm run build

# Resultado: pasta .next criada
# Se vir erros, avise!
```

### **Passo 9: Criar App Node.js no cPanel**

Volte para cPanel web:

```
1. Procure: "Setup Node.js App"
2. Clique para abrir
3. Configure assim:
```

**Preencha os campos:**

```
Node.js Version:    18.0.0 (ou mais novo)
App mode:           Production
App root:           /home/seu-usuario/public_html/autofix-pro
App URL:            seu-dominio.com
App JS file:        server.js (se pedir, deixe blank)
```

4. Clique: **"Create"**

**Pronto! cPanel faz o resto! ✨**

---

## ✅ Verificar se Está Online

### **No Navegador:**

```
1. Abra: seu-dominio.com
2. Veja seu site carregando!
3. Teste o toggle de tema ☀️/🌙
4. Teste todos os botões
```

### **No Terminal (Opcional):**

```bash
# Ver se está rodando
ps aux | grep node

# Ver logs
tail -f ~/.pm2/logs/*.log
```

---

## 🎨 Se Quiser Mudar Algo

### **Editar Código**

No File Manager cPanel:

```
1. Procure: autofix-pro/src/app/page.tsx
2. Clique com botão direito → "Edit"
3. Mude o que quiser (telefone, preços, etc)
4. Clique: "Save"
```

### **Reiniciar a Aplicação**

No terminal:

```bash
# Voltar para pasta
cd ~/public_html/autofix-pro

# Rebuild
npm run build

# Reiniciar
pm2 restart all
# ou via cPanel: "Setup Node.js App" → Restart
```

---

## 🔐 SSL/HTTPS (Importante!)

### **AutoSSL (Automático no Hosteverge)**

O Hosteverge geralmente ativa SSL automaticamente:

```
1. Vá em cPanel → "AutoSSL"
2. Veja se seu domínio está protegido
3. Se não tiver, clique: "Install"
4. Aguarde alguns minutos
```

### **Verificar HTTPS**

```
Abra: https://seu-dominio.com
Deve carregar sem aviso de segurança ✅
```

---

## 📊 Estrutura no Hosteverge

```
Seu cPanel
├── File Manager
│   └── public_html/
│       └── autofix-pro/  ← Seu projeto aqui
│           ├── src/
│           ├── .next/
│           ├── node_modules/
│           ├── package.json
│           └── ...
├── Terminal SSH
│   └── npm install
│   └── npm run build
└── Setup Node.js App
    └── Criar app online
```

---

## 🚨 Problemas Comuns no Hosteverge

### **Problema 1: Node.js não aparece no cPanel**

```bash
# No terminal, teste
node --version
npm --version

# Se não funcionar, instale via terminal
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install --lts
```

### **Problema 2: `npm install` muito lento**

```bash
# Aumentar timeout
npm install --prefer-offline --no-audit

# Ou limpar cache
npm cache clean --force
npm install
```

### **Problema 3: Porta já em uso**

No terminal:

```bash
# Ver o que está usando porta
lsof -i :3000

# Se tiver algo rodando, matar
kill -9 <PID>
```

### **Problema 4: Site não carrega**

```bash
# Ver logs de erro
tail -f ~/access-logs/seu-dominio.com.log

# Ou verificar permissões
chmod -R 755 ~/public_html/autofix-pro
```

---

## 🔄 Atualizar Código Depois

Quando quiser mudar algo:

### **Opção 1: File Manager**
```
1. Edite arquivo no cPanel
2. Rebuild via terminal
3. Reinicie app
```

### **Opção 2: Terminal**
```bash
cd ~/public_html/autofix-pro

# Se usar Git:
git pull origin main

# Ou manualmente:
# Delete e reupload arquivos

npm install
npm run build

pm2 restart all
```

---

## 📞 Contato Hosteverge

Se tiver problemas:

```
Email: suporte@hosteverge.com.br
Chat: No painel cliente
Telefone: Vejo no contrato
```

Diga a eles:
- "Estou com Next.js rodando no cPanel"
- "Preciso configurar Node.js"
- "Qual versão de Node.js vocês suportam?"

---

## ✅ Checklist Final

- [ ] Acessei cPanel do Hosteverge
- [ ] Uplaodei arquivo autofix-pro.zip
- [ ] Descompactei na public_html
- [ ] Instalei dependências (npm install)
- [ ] Fiz build (npm run build)
- [ ] Criei "Setup Node.js App"
- [ ] Site carrega em seu-dominio.com
- [ ] HTTPS/SSL funcionando
- [ ] Toggle de tema funciona ☀️/🌙
- [ ] Todos os botões funcionam ✅

---

## 🎉 Resultado Final

```
seu-dominio.com
    ↓
Hosteverge (cPanel)
    ↓
Node.js App
    ↓
Next.js
    ↓
Seu Site Online! 🚀
```

---

## 📚 Próximas Melhorias (Opcional)

Quando quiser evoluir:

1. **Adicionar imagens reais**
2. **Integrar WhatsApp para agendamentos**
3. **Formulário de contato com email**
4. **Banco de dados** (MySQL, PostgreSQL)

---

**Seu site estará online no Hosteverge em poucos minutos! 🌐✨**

Quando subir, avise que funcionou! 👍

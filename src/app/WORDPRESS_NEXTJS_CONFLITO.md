# ⚠️ WordPress + Next.js no Mesmo Servidor - Guia Completo

## 🔍 O Problema

Se você já tem WordPress instalado, isso **pode causar conflito** porque:

1. **WordPress ocupa `public_html/`**
2. **Next.js também quer essa pasta**
3. **Ambos querem a porta 80/443**

---

## 📊 Cenários Possíveis

### **Cenário 1: WordPress no Domínio Principal**
```
seu-dominio.com  → WordPress (atual)
```
Quer adicionar Next.js, mas onde?

### **Cenário 2: WordPress em Subdomínio**
```
seu-dominio.com      → WordPress
blog.seu-dominio.com → WordPress
autofix.seu-dominio.com → Next.js (novo)
```

### **Cenário 3: Domínios Diferentes**
```
seu-dominio.com    → WordPress
outro-dominio.com  → Next.js (novo)
```

---

## ✅ Soluções (de Melhor para Pior)

### **SOLUÇÃO 1: Next.js em SUBDOMÍNIO (Recomendado)**

**Mais fácil e sem conflito!**

#### **Como Funciona:**

```
seu-dominio.com (WordPress existente)
        ↓
autofix.seu-dominio.com (seu site Next.js novo)
        ↓
Dois sites completamente separados!
```

#### **Passo a Passo:**

##### **1️⃣ Criar Subdomínio no cPanel**

```
1. cPanel → "Addon Domains" ou "Subdomains"
2. Clique: "Create a New Subdomain"
3. Digite: autofix
4. Domínio pai: seu-dominio.com
5. Document Root: /home/seu-usuario/public_html/autofix-pro
6. Criar!
```

**Resultado:**
```
Domínio: autofix.seu-dominio.com
Pasta: public_html/autofix-pro/ (separada do WordPress!)
```

##### **2️⃣ Upload do Next.js no Subdomínio**

```
1. File Manager → Criar pasta "autofix-pro" em public_html
2. Upload: autofix-pro.zip
3. Descomprimir lá
```

##### **3️⃣ Terminal SSH (mesmo processo)**

```bash
cd public_html/autofix-pro
npm install
npm run build
```

##### **4️⃣ Setup Node.js para o Subdomínio**

```
cPanel → Setup Node.js App
Node.js Version: 18.0.0
App root: /home/seu-usuario/public_html/autofix-pro
App URL: autofix.seu-dominio.com  ← Use o subdomínio!
Create!
```

##### **5️⃣ SSL para o Subdomínio**

```
cPanel → AutoSSL
Marque: autofix.seu-dominio.com
Install!
```

##### **✅ Resultado Final**

```
seu-dominio.com              → WordPress rodando
https://autofix.seu-dominio.com → Seu site Next.js rodando!
```

**Sem conflito nenhum! ✨**

---

### **SOLUÇÃO 2: Next.js em Pasta Dentro do WordPress**

**Possível, mas não é ideal.**

```
public_html/
├── index.php (WordPress)
├── wp-admin/
├── wp-content/
├── autofix-pro/ ← Next.js aqui
│   ├── .next/
│   ├── src/
│   └── package.json
```

**Problema:** WordPress tenta processar URLs do Next.js

**Solução:** Modificar `.htaccess` do WordPress

```
# Adicionar ao .htaccess da raiz
<IfModule mod_rewrite.c>
    RewriteEngine On
    
    # Exceção para Next.js
    RewriteRule ^autofix/ - [L]
    
    # Resto do WordPress
    RewriteBase /
    RewriteRule ^index\.html$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.php [L]
</IfModule>
```

**Depois:**
```bash
cd public_html/autofix-pro
npm run build

# Acessar via:
seu-dominio.com/autofix-pro/
```

⚠️ **Não recomendo** - é mais complicado!

---

### **SOLUÇÃO 3: Próximo Servidor (Premium)**

Se você quer:
- Múltiplos sites
- Melhor performance
- Mais controle

```
Servidor 1: seu-dominio.com (WordPress)
Servidor 2: outro-dominio.com (Next.js)

Custos:
- Servidor 1: Hospedagem atual
- Servidor 2: Hosteverge/DigitalOcean (mais barato)
```

---

## 🎯 Recomendação (Melhor Solução)

### **Use a SOLUÇÃO 1: Subdomínio**

**Por que?**

✅ **Sem conflito** - Completamente separado  
✅ **Fácil** - Poucos cliques no cPanel  
✅ **Profissional** - Parece dois sites  
✅ **Econômico** - Usa o mesmo servidor  
✅ **Flexível** - Pode mover depois se quiser  

**Exemplo Prático:**

```
seu-dominio.com              → Blog/WordPress da oficina
autofix.seu-dominio.com      → Site de serviços/peças (Next.js)
```

Ou:

```
seu-dominio.com              → Site principal (Next.js)
blog.seu-dominio.com         → Blog WordPress
loja.seu-dominio.com         → Loja WooCommerce
```

---

## 📝 Passo a Passo SOLUÇÃO 1 (Subdomínio)

### **Resumido para Você:**

#### **Passo 1: Criar Subdomínio**

```
1. Login cPanel Hosteverge
2. Procure: "Addon Domains" ou "Subdomains"
3. Create New Subdomain:
   - Subdomain: autofix
   - Parent Domain: seu-dominio.com
   - Document Root: public_html/autofix-pro
4. Create!
```

#### **Passo 2: Preparar Arquivo**

```bash
# Seu computador
cd ~/seu-projeto
rm -rf node_modules .next .git
zip -r autofix-pro.zip .
```

#### **Passo 3: Upload**

```
cPanel → File Manager
→ public_html
→ Upload: autofix-pro.zip
→ Extract
```

#### **Passo 4: Terminal**

```bash
cd public_html/autofix-pro
npm install
npm run build
```

#### **Passo 5: Node.js App**

```
cPanel → Setup Node.js App
- Node.js Version: 18.0.0
- App root: /home/usuario/public_html/autofix-pro
- App URL: autofix.seu-dominio.com  ← SUBDOMÍNIO!
- Create!
```

#### **Passo 6: SSL**

```
cPanel → AutoSSL
→ Install para: autofix.seu-dominio.com
```

#### **Passo 7: Pronto!**

```
Abra: https://autofix.seu-dominio.com
✅ Site online!
```

---

## 🔄 Estrutura Final

```
Seu cPanel Hosteverge
│
├── WordPress (seu-dominio.com)
│   └── public_html/
│       ├── index.php
│       ├── wp-admin/
│       ├── wp-content/
│       └── ... (WordPress files)
│
└── Next.js (autofix.seu-dominio.com)
    └── public_html/autofix-pro/
        ├── src/
        ├── .next/
        ├── package.json
        └── ... (Next.js files)
```

**Dois sites, zero conflito! ✨**

---

## ❓ Perguntas Frequentes

### **P: Vou perder o WordPress?**
R: Não! WordPress continua em seu-dominio.com

### **P: O subdomínio é de graça?**
R: Sim! Você já tem direito a vários subdomínios

### **P: Posso ter múltiplos subdomínios?**
R: Sim! Quantos quiser

### **P: Quanto custa?**
R: R$ 0 - Está incluso na sua hospedagem!

### **P: Qual é mais rápido?**
R: Next.js é mais rápido que WordPress

### **P: Posso mover depois?**
R: Sim! Fácil mover para outro servidor se quiser

---

## ⚠️ Cuidados

### **Não Faça Isso:**

❌ Instalar Next.js em `public_html/` direto (conflita com WordPress)  
❌ Usar mesma pasta para ambos  
❌ Tentar rodar ambos na mesma porta  

### **Faça Isso:**

✅ Use subdomínio separado  
✅ Cada um em sua pasta  
✅ Cada um com sua configuração Node.js  

---

## 📞 Resumo

| Aspecto | Subdomínio (Recomendado) | Mesma Pasta | Servidor Diferente |
|--------|------------------------|------------|------------------|
| Conflito | ❌ Nenhum | ⚠️ Possível | ❌ Nenhum |
| Dificuldade | ⭐ Fácil | ⭐⭐⭐ Difícil | ⭐⭐ Médio |
| Custo | Grátis | Grátis | Mais caro |
| Performance | Ótima | Boa | Excelente |
| Recomendação | 🟢 Sim | 🔴 Não | 🟡 Se budget |

---

## 🚀 Comece Pelo Subdomínio!

Quando tiver o subdomínio criado, siga o **DEPLOY_HOSTEVERGE.md** usando:

```
autofix.seu-dominio.com
(ao invés de seu-dominio.com)
```

---

**Seu WordPress e Next.js podem conviver perfeitamente! 🎉**

Qual é exatamente seu domínio? (para te dar exemplo específico)

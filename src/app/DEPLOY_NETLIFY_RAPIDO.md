# ⚡ Deploy Netlify - Em 5 Minutos!

## 🎯 Resumido ao Máximo

### **1. GitHub (2 min)**

```bash
# No seu computador
cd ~/seu-projeto

git init
git add .
git commit -m "Initial commit"

# Depois crie repositório em github.com
# e faça:
git remote add origin https://github.com/seu-usuario/autofix-pro.git
git branch -M main
git push -u origin main
```

### **2. Netlify (3 min)**

```
1. netlify.com → Sign up (com GitHub é mais fácil)
2. "New site from Git"
3. Selecione: autofix-pro
4. Deixe padrão, clique "Deploy"
5. Aguarde 2-5 min
6. Site está online!
```

---

## 📍 Apontar Domínio

### **Opção A: Usar Netlify (Recomendado)**

```
Netlify → Domain settings → Add domain
Digite: seu-dominio.com
Copie nameservers
Cole no Hosteverge cPanel
Pronto! ✨
```

### **Opção B: Manter em Hosteverge**

```
Netlify → Domain settings → Copy IP
Cole no Hosteverge DNS → Registro A
Pronto! ✨
```

---

## 🔄 Atualizar Depois

Sempre que quiser mudar algo:

```bash
# Edite arquivo
git add .
git commit -m "Update: xyz"
git push

# Netlify publica automático! 🤖
```

---

## ✅ Checklist

- [ ] GitHub (código lá)
- [ ] Netlify (conectado ao GitHub)
- [ ] Deploy feito
- [ ] Site online
- [ ] Domínio apontado
- [ ] seu-dominio.com funciona

---

**É tudo! Sério! 🚀**

---

## 🆘 Se Tiver Erro

```
Netlify → Deploys → Clique no deploy com erro
→ Ver logs → Procure por erro vermelho
→ Corrija no seu PC
→ git push novamente
```

---

**Muito mais fácil que servidor próprio! 💙**

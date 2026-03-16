# ⚡ Deploy Rápido - 10 Passos

## Se você tem um VPS Linux (DigitalOcean, Linode, etc)

### 1️⃣ Conectar ao Servidor
```bash
ssh root@seu-ip
# ou
ssh usuario@seu-dominio.com
```

### 2️⃣ Instalar Node.js
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install --lts
```

### 3️⃣ Enviar Projeto
```bash
# Opção A: Git
cd /var/www
git clone seu-repositorio.git
cd seu-repositorio

# Opção B: SCP (do seu PC)
scp -r ./projeto root@seu-ip:/var/www/
```

### 4️⃣ Instalar Dependências
```bash
cd /var/www/seu-projeto
npm install
```

### 5️⃣ Build
```bash
npm run build
```

### 6️⃣ PM2 (Manter App Rodando)
```bash
npm install -g pm2
pm2 start "npm run start" --name "autofix-pro"
pm2 startup
pm2 save
```

### 7️⃣ Nginx
```bash
sudo apt update
sudo apt install nginx

# Editar
sudo nano /etc/nginx/sites-available/default
```

Cole isso:
```nginx
server {
    listen 80;
    server_name seu-dominio.com www.seu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
    }
}
```

Salve: `Ctrl+X`, `Y`, `Enter`

### 8️⃣ Ativar Nginx
```bash
sudo systemctl restart nginx
```

### 9️⃣ SSL (HTTPS Grátis)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d seu-dominio.com -d www.seu-dominio.com
```

### 🔟 Apontar Domínio
No seu painel de domínio:
```
A    seu-dominio.com    → seu-ip
A    www.seu-dominio.com → seu-ip
```

---

## Se Você Tem cPanel

### 1️⃣ File Manager
```
cPanel → File Manager
Vá para: public_html
Upload seu projeto
```

### 2️⃣ Terminal SSH
```
cPanel → Terminal (SSH)
cd public_html/seu-projeto
npm install
npm run build
```

### 3️⃣ Setup Node.js
```
cPanel → Setup Node.js App
App root: seu-projeto
URL: seu-dominio.com
Criar
```

**Pronto! Está online!**

---

## Comandos Essenciais

```bash
pm2 status              # Ver se está rodando
pm2 logs autofix-pro   # Ver erros
pm2 restart autofix-pro # Reiniciar
pm2 stop autofix-pro    # Parar
```

---

## Depois: Atualizar Código

```bash
# SSH no servidor
ssh seu-dominio.com

cd /var/www/seu-projeto
git pull origin main    # Se usar Git
npm install
npm run build
pm2 restart autofix-pro
```

---

## ✅ Pronto!

Site online em: **seu-dominio.com** 🚀

---

**Qual tipo de servidor você tem? Posso ajudar com mais detalhes!**

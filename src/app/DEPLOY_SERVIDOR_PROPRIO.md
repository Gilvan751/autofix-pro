# 🚀 Como Subir o Site para Seu Servidor com Domínio

## 📋 Pré-requisitos

Você precisa ter:
- ✅ Um **servidor** (com SSH/acesso terminal)
- ✅ Um **domínio** (já configurado)
- ✅ **Node.js** instalado no servidor
- ✅ **Git** instalado no servidor (recomendado)

---

## 🎯 Tipos de Servidor

### **Opção 1: Servidor Linux (Recomendado)**
- Hospedagem compartilhada (cPanel/Plesk)
- VPS (DigitalOcean, Linode, AWS)
- Servidor dedicado

### **Opção 2: Windows Server**
- Mais complexo
- Requer Node.js no Windows

### **Opção 3: cPanel (Hospedagem Compartilhada)**
- Mais fácil com File Manager
- Pode ter limitações

---

## 📊 Fluxo Geral

```
Computador Local
       ↓
Código + Dependências
       ↓
Servidor (Upload/Git)
       ↓
Build Next.js
       ↓
PM2 (Gerenciador de Processo)
       ↓
Nginx/Apache (Proxy Reverso)
       ↓
Seu Domínio → Site Online!
```

---

## 🔧 Passo a Passo (Linux/VPS)

### **Passo 1: Conectar ao Servidor**

```bash
# Via SSH
ssh usuario@seu-dominio.com
# ou
ssh usuario@seu-ip-do-servidor

# Digite a senha
# Pronto, você está no servidor!
```

### **Passo 2: Instalar Node.js (se não tiver)**

```bash
# Verificar se Node.js já está instalado
node --version
npm --version

# Se não tiver, instalar:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Recarregar bash
source ~/.bashrc

# Instalar versão LTS
nvm install --lts
nvm use --lts
```

### **Passo 3: Clonar ou Enviar o Projeto**

#### **Opção A: Usando Git (Mais Fácil)**

```bash
# No servidor, navegue para pasta pública (geralmente /var/www ou /home/usuario/public_html)
cd /var/www
# ou
cd ~/public_html

# Clone seu repositório (se tiver no GitHub)
git clone https://github.com/seu-usuario/seu-repositorio.git

cd seu-repositorio
```

#### **Opção B: Enviar Arquivos via FTP/SFTP**

```bash
# No seu computador, comprima os arquivos
zip -r projeto.zip .

# Envie via FTP para seu servidor
# Descompacte no servidor
unzip projeto.zip
```

#### **Opção C: Copiar via SCP**

```bash
# No seu computador (Windows, Mac ou Linux)
scp -r ./projeto usuario@seu-ip:/var/www/meu-projeto
```

### **Passo 4: Instalar Dependências**

```bash
# No servidor, dentro da pasta do projeto
cd /var/www/seu-projeto

# Instalar dependências
npm install

# Ou se usar yarn
yarn install
```

### **Passo 5: Build para Produção**

```bash
# Criar versão otimizada
npm run build

# Resultado: pasta .next criada
```

### **Passo 6: Instalar PM2 (Gerenciador de Processo)**

PM2 mantém seu app rodando 24/7

```bash
# Instalar globalmente
npm install -g pm2

# Iniciar aplicação
pm2 start "npm run start" --name "autofix-pro"

# Salvar para iniciar automaticamente
pm2 startup
pm2 save

# Ver status
pm2 status
```

### **Passo 7: Configurar Nginx (Proxy Reverso)**

Nginx redireciona o domínio para sua aplicação

```bash
# Instalar Nginx
sudo apt update
sudo apt install nginx

# Editar configuração
sudo nano /etc/nginx/sites-available/seu-dominio.com
```

Cole isso no arquivo:

```nginx
server {
    listen 80;
    server_name seu-dominio.com www.seu-dominio.com;

    # Redirecionar HTTP para HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name seu-dominio.com www.seu-dominio.com;

    # Certificado SSL (Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/seu-dominio.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/seu-dominio.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### **Passo 8: Habilitar Site no Nginx**

```bash
# Criar link simbólico
sudo ln -s /etc/nginx/sites-available/seu-dominio.com /etc/nginx/sites-enabled/

# Testar configuração
sudo nginx -t

# Reiniciar Nginx
sudo systemctl restart nginx
```

### **Passo 9: Configurar SSL (HTTPS)**

```bash
# Instalar Certbot
sudo apt install certbot python3-certbot-nginx

# Gerar certificado gratuito (Let's Encrypt)
sudo certbot certonly --nginx -d seu-dominio.com -d www.seu-dominio.com

# O certificado renovará automaticamente
```

### **Passo 10: Apontar Domínio**

No painel da sua hospedagem:

```
1. Vá em DNS ou Nameservers
2. Configure os registros A:
   
   @    → seu-ip-do-servidor
   www  → seu-ip-do-servidor
   
3. Espere 1-24 horas para propagar
4. Teste: seu-dominio.com
```

---

## 🎯 Para Hospedagem Compartilhada (cPanel)

Se usar cPanel é mais fácil:

### **Passo 1: File Manager**
```
1. cPanel → File Manager
2. Vá para public_html
3. Upload dos arquivos do projeto
4. Terminal (SSH)
```

### **Passo 2: Instalar Dependências**

```bash
cd public_html/seu-projeto
npm install
npm run build
npm run start
```

### **Passo 3: Configurar Node.js**

No cPanel:
```
1. Setup Node.js App
2. Versão: 18 ou superior
3. App root: seu-projeto
4. App URL: seu-dominio.com
5. Click Create
```

Pronto! cPanel configura tudo automaticamente!

---

## 🚨 Comandos Úteis

### **Verificar Status**
```bash
pm2 status                    # Ver apps rodando
pm2 logs autofix-pro         # Ver logs
pm2 stop autofix-pro         # Parar app
pm2 restart autofix-pro      # Reiniciar app
```

### **Verificar Portas**
```bash
lsof -i :3000                # Ver se porta 3000 está em uso
sudo netstat -tlnp           # Ver todas as portas
```

### **Reiniciar Nginx**
```bash
sudo systemctl restart nginx
sudo systemctl status nginx
sudo systemctl stop nginx
sudo systemctl start nginx
```

### **Ver Logs**
```bash
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
pm2 logs
```

---

## 🔐 Segurança Importante

```bash
# Criar arquivo .env (se precisar variáveis)
nano .env

# Adicionar variáveis se necessário
NODE_ENV=production
API_URL=seu-dominio.com

# Proteger arquivo .env
chmod 600 .env

# Atualizar dependências (segurança)
npm audit
npm audit fix
```

---

## 📊 Resumo Visual

```
seu-dominio.com (Navegador)
         ↓
    Nginx (Porta 80/443)
         ↓
    Proxy para localhost:3000
         ↓
    PM2 (Node.js)
         ↓
    Next.js App
         ↓
    Banco de Dados (opcional)
```

---

## 🎯 Checklist Deploy

- [ ] SSH conectado ao servidor
- [ ] Node.js instalado
- [ ] Projeto copiado para servidor
- [ ] `npm install` executado
- [ ] `npm run build` funcionou
- [ ] PM2 instalado e app rodando
- [ ] Nginx configurado
- [ ] SSL (HTTPS) funcionando
- [ ] Domínio apontando para servidor
- [ ] Site online em seu-dominio.com

---

## 🚀 Depois de Deploy

### **Atualizar Código**

```bash
# Se usar Git
git pull origin main
npm install
npm run build
pm2 restart autofix-pro

# Se enviar arquivos
# Substitua os arquivos
npm run build
pm2 restart autofix-pro
```

### **Monitorar**

```bash
# Ver se app está rodando
pm2 status

# Ver logs em tempo real
pm2 logs autofix-pro

# Configurar alertas
pm2 install pm2-auto-pull
```

---

## 🆘 Troubleshooting

### **App não sobe**
```bash
# Verificar erro
pm2 logs autofix-pro

# Verificar porta
lsof -i :3000

# Tentar manualmente
npm run start
```

### **Domínio não conecta**
```bash
# Verificar DNS
nslookup seu-dominio.com

# Verificar se Nginx está rodando
sudo systemctl status nginx

# Testes de conectividade
curl http://localhost:3000
curl http://seu-dominio.com
```

### **SSL não funciona**
```bash
# Verificar certificado
sudo certbot certificates

# Renovar se expirado
sudo certbot renew

# Verificar Nginx
sudo nginx -t
```

---

## 💰 Custos

- **Servidor VPS**: R$ 20-100/mês
- **Domínio**: R$ 35-100/ano
- **SSL**: Grátis (Let's Encrypt)
- **Total**: Muito mais barato que SaaS!

---

## 📞 Suporte

Se tiver dúvidas sobre seu servidor específico:

1. **DigitalOcean**: https://docs.digitalocean.com
2. **Linode**: https://www.linode.com/docs/
3. **cPanel**: Help dentro do painel
4. **AWS**: https://aws.amazon.com/docs/

---

**Seu site estará online em seu próprio servidor! 🎉🚀**

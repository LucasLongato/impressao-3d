# Guia de Instalação - Catálogo de Artesanato 3D em Ubuntu

Este guia fornece instruções passo a passo para executar o projeto em uma VM Ubuntu.

## Pré-requisitos

Antes de começar, certifique-se de que sua VM Ubuntu tem:
- Ubuntu 20.04 LTS ou superior
- Acesso à internet
- Permissões de sudo

## Passo 1: Atualizar o Sistema

```bash
sudo apt update
sudo apt upgrade -y
```

## Passo 2: Instalar Node.js e npm

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
```

Verificar instalação:
```bash
node --version
npm --version
```

## Passo 3: Instalar pnpm

```bash
npm install -g pnpm
pnpm --version
```

## Passo 4: Instalar MySQL Server

```bash
sudo apt install -y mysql-server
sudo mysql_secure_installation
```

Siga as instruções de segurança. Quando perguntado sobre remover usuários anônimos, responda "Y" (sim).

Iniciar MySQL:
```bash
sudo systemctl start mysql
sudo systemctl enable mysql
```

## Passo 5: Criar Banco de Dados

```bash
sudo mysql -u root -p
```

Digite sua senha do MySQL e execute:

```sql
CREATE DATABASE catalogo_artesanato;
CREATE USER 'artesanato'@'localhost' IDENTIFIED BY 'sua_senha_segura';
GRANT ALL PRIVILEGES ON catalogo_artesanato.* TO 'artesanato'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## Passo 6: Extrair e Preparar o Projeto

```bash
# Extrair o ZIP
unzip catalogo-impressao-3d.zip
cd catalogo-impressao-3d

# Instalar dependências
pnpm install
```

## Passo 7: Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```bash
nano .env
```

Adicione as seguintes variáveis (substitua pelos seus valores):

```
# Banco de Dados
DATABASE_URL="mysql://artesanato:sua_senha_segura@localhost:3306/catalogo_artesanato"

# OAuth (Manus)
VITE_APP_ID=seu_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im
JWT_SECRET=sua_chave_jwt_secreta

# Proprietário
OWNER_OPEN_ID=seu_open_id
OWNER_NAME="Seu Nome"

# APIs Manus
BUILT_IN_FORGE_API_URL=https://forge.manus.im
BUILT_IN_FORGE_API_KEY=sua_chave_api

# Frontend
VITE_FRONTEND_FORGE_API_URL=https://forge.manus.im
VITE_FRONTEND_FORGE_API_KEY=sua_chave_api_frontend

# S3 (para upload de imagens)
AWS_ACCESS_KEY_ID=sua_chave_acesso
AWS_SECRET_ACCESS_KEY=sua_chave_secreta
AWS_REGION=us-east-1
AWS_S3_BUCKET=seu_bucket

# Stripe (opcional)
STRIPE_SECRET_KEY=sua_chave_stripe
STRIPE_WEBHOOK_SECRET=seu_webhook_secret
VITE_STRIPE_PUBLISHABLE_KEY=sua_chave_publica

# Analytics
VITE_ANALYTICS_WEBSITE_ID=seu_website_id
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.im

# App
VITE_APP_TITLE="Catálogo de Artesanato 3D"
VITE_APP_LOGO="/logo.png"
```

**Nota**: Se não tiver credenciais Manus, você pode usar valores de teste para desenvolvimento local.

## Passo 8: Executar Migrações do Banco de Dados

```bash
pnpm db:push
```

Este comando criará as tabelas necessárias no banco de dados.

## Passo 9: Iniciar o Servidor de Desenvolvimento

```bash
pnpm dev
```

O servidor iniciará em `http://localhost:3000`

## Passo 10: Acessar a Aplicação

Abra seu navegador e acesse:
- **Home**: http://localhost:3000
- **Catálogo**: http://localhost:3000/catalogo
- **Admin**: http://localhost:3000/admin (requer autenticação)
- **Contato**: http://localhost:3000/contato

## Executar Testes

Para validar que tudo está funcionando:

```bash
pnpm test
```

## Build para Produção

Para criar uma versão otimizada para produção:

```bash
pnpm build
pnpm start
```

## Solução de Problemas

### Erro de conexão com banco de dados

Verifique se MySQL está rodando:
```bash
sudo systemctl status mysql
```

Se não estiver, inicie com:
```bash
sudo systemctl start mysql
```

### Porta 3000 já em uso

Se a porta 3000 estiver em uso, você pode mudar a porta:
```bash
PORT=3001 pnpm dev
```

### Erro ao instalar dependências

Limpe o cache do pnpm:
```bash
pnpm store prune
pnpm install
```

### Erro de permissão ao criar tabelas

Verifique se o usuário MySQL tem permissões corretas:
```bash
sudo mysql -u root -p
GRANT ALL PRIVILEGES ON catalogo_artesanato.* TO 'artesanato'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## Estrutura do Projeto

```
catalogo-impressao-3d/
├── client/              # Frontend React
│   ├── src/
│   │   ├── pages/      # Páginas da aplicação
│   │   ├── components/ # Componentes reutilizáveis
│   │   └── hooks/      # Hooks customizados
│   └── public/         # Arquivos estáticos
├── server/             # Backend Node.js/Express
│   ├── routers.ts      # Rotas tRPC
│   ├── db.ts           # Helpers de banco de dados
│   └── _core/          # Código core do servidor
├── drizzle/            # Migrações de banco de dados
├── shared/             # Código compartilhado
└── package.json        # Dependências do projeto
```

## Funcionalidades Principais

- **Navegação Fixa**: Menu no topo com links para Home, Catálogo, Admin e Contato
- **Carrossel Animado**: Exibe peças em destaque com auto-play
- **Catálogo Público**: Grid responsivo com cards de peças
- **Painel Administrativo**: Gerenciamento completo de peças
- **Upload de Imagens**: Armazenamento em S3
- **Autenticação**: Sistema de login seguro
- **Banco de Dados**: MySQL com Drizzle ORM

## Próximos Passos

1. Adicione suas peças de artesanato através do painel Admin
2. Configure o domínio personalizado
3. Implemente o Stripe para pagamentos (opcional)
4. Configure emails para formulário de contato

## Suporte

Para dúvidas ou problemas, consulte:
- Documentação do Node.js: https://nodejs.org/docs
- Documentação do MySQL: https://dev.mysql.com/doc
- Documentação do React: https://react.dev

---

**Versão**: 1.0.0  
**Última atualização**: Janeiro 2024

# Guia de Deploy na Vercel - Catálogo de Impressão 3D

## Preparação Concluída ✅

Seu projeto já está configurado e pronto para o deploy na Vercel! Os seguintes arquivos foram criados/configurados:

- ✅ `vercel.json` - Configuração de build e rotas
- ✅ `api/serverless.ts` - Função serverless para o backend
- ✅ `.vercelignore` - Arquivos a serem ignorados no deploy
- ✅ `.env.example` - Template de variáveis de ambiente
- ✅ Repositório Git inicializado e commit criado

## Opção 1: Deploy via Vercel CLI (Linha de Comando)

### Passo 1: Fazer Login na Vercel

```bash
cd /home/ubuntu/catalogo-impressao-3d
vercel login
```

Você receberá um link para autorizar o acesso. Abra o link no navegador e faça login.

### Passo 2: Fazer o Deploy

```bash
vercel
```

Siga as instruções interativas:
- Confirme o diretório do projeto
- Escolha ou crie um novo projeto na Vercel
- Configure as variáveis de ambiente quando solicitado

### Passo 3: Deploy em Produção

Após o primeiro deploy de teste, faça o deploy em produção:

```bash
vercel --prod
```

## Opção 2: Deploy via Interface Web da Vercel (Recomendado)

### Passo 1: Criar Repositório no GitHub

1. Acesse [GitHub](https://github.com) e crie um novo repositório
2. No terminal, execute:

```bash
cd /home/ubuntu/catalogo-impressao-3d
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git branch -M main
git push -u origin main
```

### Passo 2: Importar Projeto na Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login
2. Clique em "Add New Project"
3. Importe o repositório do GitHub que você acabou de criar
4. A Vercel detectará automaticamente as configurações do `vercel.json`

### Passo 3: Configurar Variáveis de Ambiente

Na interface da Vercel, adicione as seguintes variáveis de ambiente:

**Obrigatórias:**
- `DATABASE_URL` - URL de conexão com o banco de dados MySQL
- `JWT_SECRET` - Chave secreta para tokens JWT (gere uma string aleatória segura)
- `VITE_APP_ID` - ID da aplicação
- `OAUTH_SERVER_URL` - URL do servidor OAuth
- `OWNER_OPEN_ID` - OpenID do proprietário

**Opcionais:**
- `BUILT_IN_FORGE_API_URL` - URL da API Forge
- `BUILT_IN_FORGE_API_KEY` - Chave da API Forge
- `NODE_ENV` - Definir como `production`
- `PORT` - Porta do servidor (padrão: 3000)

### Passo 4: Deploy Automático

Após configurar as variáveis de ambiente, clique em "Deploy". A Vercel irá:
1. Instalar as dependências com `pnpm install`
2. Executar o build com `pnpm build`
3. Fazer o deploy da aplicação

## Configuração do Banco de Dados

Antes do primeiro acesso, você precisa configurar o banco de dados:

### Opção A: Usar PlanetScale (Recomendado para MySQL)

1. Crie uma conta em [planetscale.com](https://planetscale.com)
2. Crie um novo banco de dados
3. Obtenha a connection string e adicione como `DATABASE_URL` na Vercel
4. Execute as migrações:

```bash
pnpm db:push
```

### Opção B: Usar outro provedor MySQL

Qualquer provedor de MySQL compatível funcionará. Exemplos:
- Railway
- Supabase (PostgreSQL - requer ajuste no `drizzle.config.ts`)
- AWS RDS
- DigitalOcean Managed Databases

## Estrutura do Projeto

```
catalogo-impressao-3d/
├── client/              # Frontend React + Vite
│   ├── src/
│   │   ├── pages/      # Páginas da aplicação
│   │   ├── components/ # Componentes reutilizáveis
│   │   └── lib/        # Utilitários e configurações
│   └── public/         # Arquivos estáticos
├── server/             # Backend Express + tRPC
│   ├── _core/          # Configurações do servidor
│   └── routers/        # Rotas da API
├── drizzle/            # Schema e migrações do banco
├── api/                # Funções serverless para Vercel
└── dist/               # Build de produção (gerado)
```

## Verificação Pós-Deploy

Após o deploy bem-sucedido:

1. ✅ Acesse a URL fornecida pela Vercel
2. ✅ Verifique se a página inicial carrega corretamente
3. ✅ Teste o login/autenticação (se aplicável)
4. ✅ Verifique se as APIs estão respondendo em `/api/trpc`
5. ✅ Teste o upload de imagens (se aplicável)

## Troubleshooting

### Erro de Build

Se o build falhar, verifique:
- Todas as dependências estão no `package.json`
- As variáveis de ambiente estão configuradas
- O `vercel.json` está correto

### Erro de Conexão com Banco de Dados

- Verifique se `DATABASE_URL` está configurada corretamente
- Certifique-se de que o banco de dados está acessível publicamente
- Execute as migrações com `pnpm db:push`

### Erro 404 nas Rotas

- Verifique as configurações de `routes` no `vercel.json`
- Certifique-se de que os arquivos estão no diretório correto

## Comandos Úteis

```bash
# Ver logs do deploy
vercel logs

# Listar deploys
vercel ls

# Remover projeto
vercel remove

# Ver informações do projeto
vercel inspect
```

## Próximos Passos

1. Configure um domínio customizado na Vercel (opcional)
2. Configure CI/CD para deploys automáticos no push
3. Configure monitoramento e analytics
4. Configure backups do banco de dados

## Suporte

Se encontrar problemas:
- Documentação da Vercel: https://vercel.com/docs
- Comunidade Vercel: https://github.com/vercel/vercel/discussions
- Logs de deploy na interface da Vercel

---

**Projeto preparado e pronto para deploy! 🚀**

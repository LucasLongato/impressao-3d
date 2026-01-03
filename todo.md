# Catálogo de Artesanato - TODO

## Arquitetura e Banco de Dados
- [ ] Definir schema de banco de dados para peças
- [ ] Criar tabela de peças com campos: nome, descrição, material, uso, tamanho, imageUrl, destaque, createdAt, updatedAt
- [ ] Executar migração do banco de dados

## Layout Base e Navegação
- [x] Implementar menu de navegação fixo no topo com links: Home, Catálogo, Admin, Contato
- [x] Criar componente de layout base com header e footer
- [x] Definir paleta de cores em azul degradê
- [x] Configurar tipografia e estilos globais

## Página Inicial
- [x] Implementar carrossel animado com peças em destaque
- [x] Exibir imagem, nome e descrição em cada slide
- [x] Adicionar controles de navegação ao carrossel
- [x] Implementar auto-play do carrossel

## Catálogo Público
- [x] Criar página de catálogo com listagem de todas as peças
- [x] Implementar cards para exibir peças (imagem, nome, descrição, material, uso, tamanho)
- [ ] Adicionar filtros ou busca (opcional)
- [ ] Garantir responsividade em mobile, tablet e desktop

## Painel Administrativo
- [x] Criar página de admin protegida por autenticação
- [x] Implementar lista de peças no painel admin
- [x] Criar formulário para adicionar nova peça
- [x] Implementar edição de peças existentes
- [x] Implementar exclusão de peças
- [x] Criar interface para gerenciar destaque no carrossel

## Upload de Imagens
- [x] Integrar upload de imagens para S3
- [x] Implementar preview de imagem antes de salvar
- [x] Validar tipo e tamanho de arquivo
- [x] Exibir feedback de progresso de upload

## Testes e Refinamento
- [x] Testar responsividade em diferentes dispositivos
- [x] Testar funcionalidades CRUD do admin
- [x] Testar upload de imagens
- [x] Ajustar estilos e animações
- [x] Verificar performance e otimizações

## Página de Contato
- [x] Implementar página de contato (opcional)
- [x] Adicionar formulário de contato (opcional)

## Integração Stripe
- [ ] Configurar Stripe e obter chaves de API
- [ ] Adicionar tabelas de banco de dados para produtos, pedidos e itens de pedido
- [ ] Criar rotas tRPC para gerenciar preços e criar sessões de checkout
- [ ] Implementar componente de carrinho de compras
- [ ] Integrar Stripe Checkout no frontend
- [ ] Criar webhook para processar eventos de pagamento
- [ ] Implementar página de confirmação de pedido
- [ ] Adicionar painel de gerenciamento de pedidos no admin
- [ ] Testar fluxo completo de pagamento

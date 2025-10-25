# Gerador de Propostas - MVP

Sistema de gerenciamento de propostas comerciais com autenticação e visualização de documentos.

## Stack Técnica

- **Framework**: Next.js 14 (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **Estado Global**: Zustand
- **Componentes UI**: Radix UI
- **HTTP Client**: Axios

## Funcionalidades

### Autenticação
- Login com email e senha (mock para MVP)
- Proteção de rotas
- Persistência de sessão no localStorage
- Logout com limpeza de sessão

### Propostas
- Listagem de propostas em cards
- Busca por nome ou Flow ID
- Ordenação alfabética (A-Z / Z-A)
- Visualização em modal com iframe
- Abertura em nova aba
- Estados de loading, erro e vazio

## Instalação

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

Edite o arquivo `.env.local` e configure a URL da API:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
```

### 3. Rodar o projeto

```bash
npm run dev
```

O projeto estará disponível em [http://localhost:3000](http://localhost:3000)

## Estrutura do Projeto

```
/src
  /app
    /login/page.tsx          # Página de login
    /proposals/page.tsx      # Página de propostas (protegida)
    layout.tsx               # Layout principal
    page.tsx                 # Página inicial (redirecionamento)
    globals.css              # Estilos globais
  /components
    /auth
      LoginForm.tsx          # Formulário de login
    /proposals
      ProposalCard.tsx       # Card de proposta
      ProposalPreviewDialog.tsx  # Modal de preview
      ProposalList.tsx       # Lista de propostas
    /shell
      AppHeader.tsx          # Cabeçalho da aplicação
    /providers
      AuthProvider.tsx       # Provider de autenticação
  /lib
    api.ts                   # Cliente HTTP (Axios)
    auth.ts                  # Helpers de autenticação
    types.ts                 # Tipos TypeScript
    guards.tsx               # RouteGuard
    utils.ts                 # Utilitários
  /store
    auth.store.ts            # Store Zustand de autenticação
```

## API

### Endpoints Esperados

#### GET /proposals

Retorna lista de propostas.

**Resposta de exemplo:**

```json
[
  {
    "flow_id": "flow-001",
    "name": "Proposta Comercial - Empresa X",
    "url": "https://exemplo.com/proposta/001"
  },
  {
    "flow_id": "flow-002",
    "name": "Orçamento - Projeto Y",
    "url": "https://exemplo.com/orcamento/002"
  }
]
```

### Contrato de Dados

```typescript
interface Proposal {
  id?: string;        // opcional
  flow_id: string;    // ID do fluxo (obrigatório)
  name: string;       // nome do fluxo (obrigatório)
  url: string;        // URL do HTML (obrigatório)
}
```

## Rotas

- `/` - Redireciona para `/login` ou `/proposals` dependendo da autenticação
- `/login` - Página de login
- `/proposals` - Página de propostas (protegida)

## Login (MVP)

Para o MVP, o login é simulado (mock). Aceita qualquer email válido e senha com 4+ caracteres.

**Exemplo:**
- Email: `user@example.com`
- Senha: `1234`

## Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Iniciar produção
npm start

# Lint
npm run lint
```

## Recursos de Acessibilidade

- Labels semânticos em formulários
- ARIA labels em botões e ícones
- Navegação por teclado
- Focus states visíveis
- Contraste de cores adequado

## Recursos de Responsividade

- Layout adaptativo para mobile, tablet e desktop
- Grid responsivo de propostas
- Menu e header responsivos
- Componentes otimizados para touch

## Melhorias Futuras

- [ ] Integração com API real
- [ ] Autenticação JWT
- [ ] Refresh token
- [ ] Paginação de propostas
- [ ] Filtros avançados
- [ ] Modo escuro
- [ ] Testes unitários e E2E
- [ ] Cache de requisições
- [ ] PWA (Progressive Web App)

## Licença

MIT

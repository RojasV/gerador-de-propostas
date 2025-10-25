# Blueprint do MVP — Gerador de Propostas (Front-end)

**Diretriz geral**: arquitetura limpa, código tipado, responsivo, acessível e pronto para evoluir.

## 1) Objetivo do MVP

App com Login e Módulo de Propostas.

Consumir de uma API os registros de propostas contendo: `flow_id`, `name`, `url`.

Listar propostas em cards e permitir:
- Visualizar em modal com iframe (carrega url).
- Abrir em nova aba (target="_blank").

## 2) Módulos e Rotas

- `/login`: formulário simples; ao autenticar, redireciona para `/proposals`.
- `/proposals` (rota protegida): lista cards das propostas + busca e ordenação client-side.

## 3) Contrato de Dados (frontend)

```typescript
Proposal {
  id: string        // opcional se vier da API
  flow_id: string   // ID do fluxo (obrigatório)
  name: string      // nome do fluxo (obrigatório)
  url: string       // onde renderiza o HTML (obrigatório)
}
```

## 4) Integração com API

**Variáveis de ambiente**:
- `NEXT_PUBLIC_API_BASE_URL`

**Endpoints esperados**:
- `GET /proposals` → `Proposal[]`

## 5) Requisitos de Comportamento

### Login
- Salva sessão (token mock ou flag) no storage e em estado global
- Botão Sair limpa sessão

### Guarda de rota
- Bloqueia acesso a `/proposals` se não autenticado (redireciona para `/login`)

### Lista de propostas

**Cards com**:
- Título (name)
- Descrição curta (host do url)
- Indicador flow_id

**Ações**:
- Visualizar → abre modal com iframe `src=url`
- Abrir em nova aba → `<a href=url target="_blank" rel="noopener noreferrer">`

**Estados**:
- Loading: esqueletos/skeletons
- Erro: toast/alert
- Vazio: empty state

**Busca** por name/flow_id e **ordenação** por name (A–Z).

## 6) Estrutura (resumo)

```
/src
  /app
    /login/page.tsx
    /proposals/page.tsx
    layout.tsx
    globals.css
  /components
    /auth/LoginForm.tsx
    /proposals/ProposalCard.tsx
    /proposals/ProposalPreviewDialog.tsx
    /proposals/ProposalList.tsx
    /shell/AppHeader.tsx
    /shell/SideNav.tsx
  /lib/api.ts        // cliente HTTP
  /lib/auth.ts       // helpers de sessão
  /lib/types.ts      // Proposal
  /store/auth.store.ts
  /lib/guards.tsx    // RouteGuard
```

## 7) Critérios de Aceite

- `/login` funcional; `/proposals` protegido
- Cards mostram name, host do url e flow_id
- Visualizar abre modal com iframe
- Abrir em nova aba funciona
- Busca/ordenação client-side
- Loading, erro e vazio tratados
- Responsivo e acessível

## 8) Entrega

Projeto rodando com `.env.local` de exemplo e instruções no README:
- Como instalar/rodar
- Como configurar `NEXT_PUBLIC_API_BASE_URL`
- Exemplo de resposta de `GET /proposals`

## Stack Técnica

- **Framework**: Next.js 14+ (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **Estado Global**: Zustand
- **Componentes UI**: Radix UI (Dialog, etc)
- **HTTP Client**: Axios
- **Validação**: Zod (opcional)

## Exemplo de Resposta da API

```json
GET /proposals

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

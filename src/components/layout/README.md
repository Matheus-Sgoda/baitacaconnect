# Componentes de Layout

Esta pasta contém os componentes de layout da aplicação Baitaca Connect.

## Header.tsx

Componente de navegação principal da aplicação com design responsivo usando a paleta Mata Atlântica.

### Características:

#### Desktop:
- **Fundo**: Cor primária (#283618) - Verde Escuro
- **Posição**: Fixo no topo da página (z-index: 50)
- **Logo**: "Baitaca Connect" à esquerda, com link para home (/)
- **Navegação**: Links centralizados: "Trilhas", "Sobre o Parque", "Dúvidas"
- **Ações**: Botão "Login" à direita com variant accent

#### Mobile:
- **Logo**: Mantém-se visível à esquerda
- **Menu**: Ícone hambúrguer à direita
- **Dropdown**: Menu expansível com todos os links e botão de login
- **Interação**: Fecha automaticamente ao clicar em qualquer link

### Funcionalidades:

- **Responsivo**: Breakpoint em `md` (768px)
- **Animações**: Transições suaves em hover e focus
- **Acessibilidade**: Labels adequados e navegação por teclado
- **Estados**: Hover effects com cores da paleta Mata Atlântica

### Uso:

```tsx
import { Header } from '@/components/layout';

// No layout.tsx
<Header />
```

### Estrutura de Arquivos Criada:

```
src/
├── components/
│   └── layout/
│       ├── Header.tsx
│       └── index.ts
├── app/
│   ├── layout.tsx (atualizado)
│   ├── trilhas/
│   │   └── page.tsx
│   ├── sobre-o-parque/
│   │   └── page.tsx
│   ├── duvidas/
│   │   └── page.tsx
│   └── login/
│       └── page.tsx
```

### Navegação:

- **Trilhas** (`/trilhas`) - Página das trilhas do parque
- **Sobre o Parque** (`/sobre-o-parque`) - Informações sobre o Parque Nacional
- **Dúvidas** (`/duvidas`) - FAQ e dúvidas frequentes
- **Login** (`/login`) - Página de autenticação

Todas as páginas foram criadas com conteúdo básico usando os componentes UI da paleta Mata Atlântica.

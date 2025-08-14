# Componentes UI - Paleta Mata Atlântica

Este diretório contém os componentes UI reutilizáveis do projeto, estilizados com a paleta de cores "Mata Atlântica".

## Paleta de Cores

- **Primary**: `#283618` (Verde Escuro)
- **Background**: `#FEFAE0` (Bege/Areia)
- **Secondary**: `#606C38` (Verde Oliva)
- **Accent**: `#BC6C25` (Laranja Queimado)
- **Text-main**: `#2B2B2B` (Cinza Escuro)

## Componentes Disponíveis

### Button

Componente de botão com múltiplas variantes e tamanhos.

```tsx
import { Button } from '@/components/ui';

// Variantes
<Button variant="primary">Primário</Button>
<Button variant="secondary">Secundário</Button>
<Button variant="accent">Destaque</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destrutivo</Button>

// Tamanhos
<Button size="sm">Pequeno</Button>
<Button size="default">Padrão</Button>
<Button size="lg">Grande</Button>
<Button size="xl">Muito Grande</Button>
<Button size="icon">Ícone</Button>
```

### Input

Componente de campo de formulário com labels, mensagens de erro e texto de ajuda.

```tsx
import { Input } from '@/components/ui';

// Uso básico
<Input 
  label="Nome" 
  placeholder="Digite seu nome"
/>

// Com variantes
<Input variant="default" label="Padrão" />
<Input variant="filled" label="Preenchido" />
<Input variant="outline" label="Contornado" />

// Com validação
<Input 
  label="Email"
  type="email"
  error="Email inválido"
/>

// Com texto de ajuda
<Input 
  label="Telefone"
  helperText="Incluir código de área"
/>
```

### Card

Componente de card modular com sub-componentes.

```tsx
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter 
} from '@/components/ui';

<Card variant="default">
  <CardHeader>
    <CardTitle>Título do Card</CardTitle>
    <CardDescription>Descrição opcional</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Conteúdo do card...</p>
  </CardContent>
  <CardFooter>
    <Button>Ação</Button>
  </CardFooter>
</Card>

// Variantes de Card
<Card variant="default">Card Padrão</Card>
<Card variant="elevated">Card Elevado</Card>
<Card variant="outlined">Card Contornado</Card>
<Card variant="filled">Card Preenchido</Card>

// Tamanhos de padding
<Card padding="none">Sem padding</Card>
<Card padding="sm">Padding pequeno</Card>
<Card padding="default">Padding padrão</Card>
<Card padding="lg">Padding grande</Card>
<Card padding="xl">Padding muito grande</Card>
```

## Como Importar

### Importação Individual
```tsx
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
```

### Importação em Grupo
```tsx
import { Button, Input, Card, CardHeader, CardTitle } from '@/components/ui';
```

## Personalização

Todos os componentes aceitam uma prop `className` para personalização adicional:

```tsx
<Button className="w-full mb-4" variant="primary">
  Botão customizado
</Button>

<Card className="border-accent border-2">
  Card com borda personalizada
</Card>
```

## TypeScript

Todos os componentes são totalmente tipados com TypeScript e exportam suas interfaces:

```tsx
import type { ButtonProps, InputProps, CardProps } from '@/components/ui';
```

import Image from "next/image";
import { Button, Input, Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui";

export default function Home() {
  return (
    <div 
      className="min-h-screen p-8 pb-20"
      style={{
        backgroundColor: '#FEFAE0',
        color: '#2B2B2B'
      }}
    >
      <main className="flex flex-col gap-8 items-center max-w-6xl mx-auto">
        
        {/* Logo Next.js */}
        <div 
          className="p-6 rounded-lg shadow-lg" 
          style={{backgroundColor: '#283618'}}
        >
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={180}
            height={38}
            priority
          />
        </div>
        
        {/* Informações da Paleta */}
        <div 
          className="p-6 rounded-lg border-l-4 w-full max-w-4xl" 
          style={{
            backgroundColor: 'rgba(96, 108, 56, 0.1)',
            borderLeftColor: '#606C38'
          }}
        >
          <h1 
            className="text-2xl font-bold mb-4"
            style={{color: '#283618'}}
          >
            Paleta Mata Atlântica Configurada!
          </h1>
          <p className="mb-4" style={{color: '#2B2B2B'}}>
            Agora você pode usar as seguintes classes Tailwind em todo o projeto:
          </p>
          <ul className="space-y-2 text-sm">
            <li style={{color: '#283618'}} className="font-semibold">
              text-primary - Verde Escuro (#283618)
            </li>
            <li style={{color: '#606C38'}} className="font-semibold">
              text-secondary - Verde Oliva (#606C38)
            </li>
            <li style={{color: '#BC6C25'}} className="font-semibold">
              text-accent - Laranja Queimado (#BC6C25)
            </li>
            <li style={{color: '#2B2B2B'}} className="font-semibold">
              text-text-main - Cinza Escuro (#2B2B2B)
            </li>
            <li 
              className="px-2 py-1 rounded border font-semibold"
              style={{
                backgroundColor: '#FEFAE0',
                color: '#2B2B2B',
                borderColor: '#606C38'
              }}
            >
              bg-background - Bege/Areia (#FEFAE0)
            </li>
          </ul>
        </div>

        {/* Demonstração dos componentes UI */}
        <Card variant="elevated" className="w-full max-w-4xl">
          <CardHeader>
            <CardTitle>Componentes UI - Paleta Mata Atlântica</CardTitle>
            <p style={{color: 'rgba(43, 43, 43, 0.7)'}}>
              Demonstração dos componentes Button, Input e Card
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Demonstração dos botões */}
            <div>
              <h3 
                className="text-lg font-semibold mb-3"
                style={{color: '#283618'}}
              >
                Botões
              </h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primário</Button>
                <Button variant="secondary">Secundário</Button>
                <Button variant="accent">Destaque</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
            </div>
            
            {/* Demonstração dos inputs */}
            <div>
              <h3 
                className="text-lg font-semibold mb-3"
                style={{color: '#283618'}}
              >
                Campos de Formulário
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input 
                  label="Nome completo" 
                  placeholder="Digite seu nome"
                  variant="default"
                />
                <Input 
                  label="Email" 
                  type="email"
                  placeholder="seu@email.com"
                  variant="filled"
                />
                <Input 
                  label="Telefone" 
                  placeholder="(00) 00000-0000"
                  variant="outline"
                  helperText="Incluir DDD"
                />
                <Input 
                  label="Senha" 
                  type="password"
                  placeholder="••••••••"
                  error="Senha deve ter pelo menos 8 caracteres"
                />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="primary" className="mr-3">
              Salvar Exemplo
            </Button>
            <Button variant="ghost">
              Cancelar
            </Button>
          </CardFooter>
        </Card>

        {/* Cards de exemplo */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl">
          <Card variant="default">
            <CardHeader>
              <CardTitle>Card Padrão</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Este é um card com o estilo padrão usando a paleta Mata Atlântica.</p>
            </CardContent>
          </Card>
          
          <Card variant="filled">
            <CardHeader>
              <CardTitle>Card Preenchido</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Card com fundo levemente colorido usando as cores secundárias.</p>
            </CardContent>
          </Card>
          
          <Card variant="outlined">
            <CardHeader>
              <CardTitle>Card Destacado</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Card com borda mais marcante para chamar atenção.</p>
            </CardContent>
          </Card>
        </div>

      </main>
    </div>
  );
}

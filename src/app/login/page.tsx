import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui";
import { Button, Input } from "@/components/ui";

export default function LoginPage() {
  return (
    <div 
      className="container mx-auto px-4 py-8 flex items-center justify-center min-h-[calc(100vh-4rem)]"
      style={{
        backgroundColor: '#FEFAE0',
        minHeight: 'calc(100vh - 4rem)'
      }}
    >
      <Card variant="elevated" className="w-full max-w-md">
        <CardHeader>
          <CardTitle 
            className="text-2xl text-center"
            style={{color: '#283618'}}
          >
            Login
          </CardTitle>
          <p 
            className="text-center"
            style={{color: 'rgba(43, 43, 43, 0.7)'}}
          >
            Acesse sua conta no Baitaca Connect
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="seu@email.com"
            variant="outline"
          />
          <Input
            label="Senha"
            type="password"
            placeholder="••••••••"
            variant="outline"
          />
        </CardContent>
        <CardFooter className="flex flex-col space-y-3">
          <Button variant="primary" className="w-full">
            Entrar
          </Button>
          <Button variant="ghost" className="w-full">
            Criar nova conta
          </Button>
          <p 
            className="text-xs text-center"
            style={{color: 'rgba(43, 43, 43, 0.6)'}}
          >
            Página em desenvolvimento
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

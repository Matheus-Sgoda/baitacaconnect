import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";

export default function SobreOParquePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Card variant="elevated" className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">Sobre o Parque Nacional da Serra da Bocaina</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg leading-relaxed">
            O Parque Nacional da Serra da Bocaina é uma das mais importantes unidades de conservação do Brasil, 
            localizado entre os estados de São Paulo e Rio de Janeiro.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card variant="filled">
              <CardContent className="p-4">
                <h3 className="font-semibold text-primary mb-2">Biodiversidade</h3>
                <p className="text-sm text-text-main/70">
                  Rica em fauna e flora da Mata Atlântica, o parque abriga espécies ameaçadas de extinção.
                </p>
              </CardContent>
            </Card>
            
            <Card variant="filled">
              <CardContent className="p-4">
                <h3 className="font-semibold text-primary mb-2">História</h3>
                <p className="text-sm text-text-main/70">
                  Criado em 1971, o parque preserva importantes remanescentes de Mata Atlântica.
                </p>
              </CardContent>
            </Card>
          </div>
          
          <p className="text-text-main/70">
            Mais informações sobre o parque serão adicionadas em breve...
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

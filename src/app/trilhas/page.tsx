import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";

export default function TrilhasPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Card variant="elevated" className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">Trilhas do Parque</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-text-main/70 text-lg">
            Em breve você encontrará aqui todas as trilhas disponíveis no Parque Nacional da Serra da Bocaina.
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <Card key={item} variant="outlined">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-primary mb-2">Trilha {item}</h3>
                  <p className="text-sm text-text-main/70">
                    Descrição da trilha em desenvolvimento...
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

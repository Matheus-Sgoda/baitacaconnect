import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";

export default function DuvidasPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Card variant="elevated" className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">Dúvidas Frequentes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg text-text-main/70">
            Aqui você encontrará respostas para as principais dúvidas sobre o Baitaca Connect e o Parque Nacional.
          </p>
          
          <div className="space-y-4">
            {[
              {
                question: "Como posso acessar as trilhas?",
                answer: "Em breve disponibilizaremos informações detalhadas sobre acesso às trilhas."
              },
              {
                question: "Preciso de autorização para visitar?",
                answer: "Informações sobre autorizações serão adicionadas em breve."
              },
              {
                question: "Qual a melhor época para visitar?",
                answer: "Dicas sobre as melhores épocas para visita estarão disponíveis em breve."
              }
            ].map((faq, index) => (
              <Card key={index} variant="outlined">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-primary mb-2">{faq.question}</h3>
                  <p className="text-sm text-text-main/70">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

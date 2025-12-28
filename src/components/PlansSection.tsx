import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle, MessageCircle, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Clase Individual",
    description: "Ideal para probar nuestro método",
    features: [
      "1 hora de clase en vivo",
      "Material PDF incluido",
      "Ejercicios para practicar",
      "Atención personalizada",
    ],
    cta: "Consultar precio",
    popular: false,
  },
  {
    name: "Paquete Mensual",
    description: "Recomendado para mejores resultados",
    features: [
      "4 clases al mes (1 por semana)",
      "Material PDF y ejercicios",
      "Evaluación de progreso",
      "Clases grabadas disponibles",
      "Seguimiento personalizado",
      "Acceso a grupo de WhatsApp",
    ],
    cta: "Consultar precio",
    popular: true,
  },
  {
    name: "Paquete Intensivo",
    description: "Para nivelación rápida",
    features: [
      "8 clases al mes (2 por semana)",
      "Todo el material incluido",
      "Evaluaciones semanales",
      "Clases grabadas disponibles",
      "Seguimiento intensivo",
      "Prioridad en horarios",
    ],
    cta: "Consultar precio",
    popular: false,
  },
];

const PlansSection = () => {
  return (
    <section id="planes" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Planes y modalidad
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Elige el plan que mejor se adapte a las necesidades de tu hijo. 
            El precio varía según el grado del estudiante.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative border-2 ${
                plan.popular
                  ? "border-primary shadow-lg scale-105"
                  : "border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Sparkles size={14} />
                    Más popular
                  </div>
                </div>
              )}
              <CardHeader className="text-center pb-4">
                <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="text-muted-foreground text-sm">{plan.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => window.open("https://wa.me/51994237337?text=Hola,%20me%20interesa%20el%20" + encodeURIComponent(plan.name) + "%20de%20Academia%20M.O.", "_blank")}
                  className={`w-full gap-2 ${
                    plan.popular
                      ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                      : "bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                  }`}
                >
                  <MessageCircle size={18} />
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Payment Info */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 bg-background rounded-full px-6 py-3 border border-border">
            <span className="text-muted-foreground">Métodos de pago:</span>
            <div className="flex items-center gap-2">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                Yape
              </span>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                Transferencia
              </span>
            </div>
          </div>
          <p className="text-muted-foreground mt-4 text-sm">
            💡 Pregunta por nuestras promociones especiales
          </p>
        </div>
      </div>
    </section>
  );
};

export default PlansSection;

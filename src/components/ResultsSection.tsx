import { Award, CheckCircle, TrendingUp, Users } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "100+",
    label: "Estudiantes enseñados",
  },
  {
    icon: TrendingUp,
    value: "95%",
    label: "Mejoran sus notas",
  },
  {
    icon: Award,
    value: "4",
    label: "Años de experiencia",
  },
  {
    icon: CheckCircle,
    value: "100%",
    label: "Padres satisfechos",
  },
];

const results = [
  "Mejora en las calificaciones escolares desde las primeras semanas",
  "Mayor confianza al resolver ejercicios y participar en clase",
  "Desarrollo del pensamiento lógico y crítico",
  "Hábitos de estudio efectivos que duran toda la vida",
  "Comprensión profunda, no memorización superficial",
  "Gusto por aprender matemáticas y comunicación",
];

const ResultsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Resultados que verás en tu hijo
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nuestro método está enfocado en resultados reales y duraderos.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-card rounded-xl p-6 text-center border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Results List */}
        <div className="bg-card rounded-2xl p-8 md:p-12 border border-border">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Lo que lograrás con nuestras clases:
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {results.map((result, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">{result}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;

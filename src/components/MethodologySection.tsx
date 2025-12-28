import mathIllustration from "@/assets/math-illustration.png";
import communicationIllustration from "@/assets/communication-illustration.png";

const steps = [
  {
    number: "01",
    title: "Diagnóstico inicial",
    description:
      "Evaluamos el nivel actual de tu hijo para crear un plan de estudio personalizado.",
  },
  {
    number: "02",
    title: "Clases estructuradas",
    description:
      "Cada clase sigue un orden lógico: repaso, nuevo tema, ejercicios y práctica.",
  },
  {
    number: "03",
    title: "Práctica guiada",
    description:
      "Resolvemos ejercicios juntos paso a paso hasta que el estudiante domine el tema.",
  },
  {
    number: "04",
    title: "Evaluación continua",
    description:
      "Tests rápidos y evaluaciones para medir el progreso y ajustar el plan de estudio.",
  },
];

const MethodologySection = () => {
  return (
    <section id="metodologia" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nuestra metodología
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un proceso de aprendizaje diseñado para que tu hijo entienda de
            verdad, no solo memorice para el examen.
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-background rounded-xl p-6 border border-border h-full">
                <div className="text-5xl font-bold text-primary/20 mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/30"></div>
              )}
            </div>
          ))}
        </div>

        {/* Subjects */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-background rounded-2xl p-8 border border-border">
            <div className="flex items-start gap-6">
              <img
                src={mathIllustration}
                alt="Ilustración de matemáticas"
                className="w-40 h-40 object-contain rounded-2xl"
              />
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Matemáticas
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Operaciones básicas y avanzadas
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Resolución de problemas
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Geometría y medidas
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Razonamiento matemático
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-background rounded-2xl p-8 border border-border">
            <div className="flex items-start gap-6">
              <img
                src={communicationIllustration}
                alt="Ilustración de comunicación"
                className="w-40 h-40 object-contain rounded-2xl"
              />
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Comunicación
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Comprensión lectora
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Producción de textos
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Gramática y ortografía
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Expresión oral
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;

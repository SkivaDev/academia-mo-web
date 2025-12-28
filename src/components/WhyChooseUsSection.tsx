import { Card, CardContent } from "@/components/ui/card";
import { Clock, FileText, Heart, Target, Users, Video } from "lucide-react";

const benefits = [
  {
    icon: Heart,
    title: "Enseñanza con paciencia",
    description:
      "Explicamos cada tema las veces que sean necesarias hasta que tu hijo lo entienda completamente.",
  },
  {
    icon: Target,
    title: "Aprendizaje significativo",
    description:
      "Usamos ejemplos de la vida real para que los conceptos tengan sentido y sean fáciles de recordar.",
  },
  {
    icon: Users,
    title: "Grupos pequeños",
    description:
      "Máximo 5 estudiantes por clase para garantizar atención personalizada a cada niño.",
  },
  {
    icon: FileText,
    title: "Material incluido",
    description:
      "PDFs, ejercicios prácticos y evaluaciones para reforzar lo aprendido en casa.",
  },
  {
    icon: Video,
    title: "Clases grabadas",
    description:
      "Acceso a las grabaciones de cada clase para repasar cuando quieras.",
  },
  {
    icon: Clock,
    title: "Horarios flexibles",
    description:
      "Diferentes opciones de horarios que se adaptan a la rutina de tu familia.",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section id="por-que" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            ¿Por qué elegir Academia M.O.?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            4 años de experiencia enseñando a niños de primaria con un método
            que realmente funciona.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all hover:shadow-lg group"
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <benefit.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Teacher Credentials */}
        <div className="mt-16 bg-card rounded-2xl p-8 border border-border">
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="w-40 h-40 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
              <img src="/images/professor.webp" alt="Academia M.O." />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Lic. Mateo Ortiz Matamoros
              </h3>
              <p className="text-primary font-medium mb-2">
                Bachiller y Licenciado en Educación Primaria
              </p>
              <p className="text-muted-foreground">
                Con 4 años de experiencia en instituciones educativas privadas.
                Mi método se enfoca en que cada niño entienda realmente, no solo
                memorice. Soy paciente, didáctico y me aseguro de que cada
                estudiante avance a su ritmo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;

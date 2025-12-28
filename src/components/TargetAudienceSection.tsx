import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Brain, GraduationCap, RefreshCw } from "lucide-react";
import studentLearning from "@/assets/student-learning.png";

const audiences = [
  {
    icon: RefreshCw,
    title: "Nivelación escolar",
    description:
      "Para estudiantes que necesitan reforzar temas y ponerse al día con su grado.",
  },
  {
    icon: Brain,
    title: "Aprender desde cero",
    description:
      "Para niños que están comenzando y quieren bases sólidas en matemáticas y comunicación.",
  },
  {
    icon: BookOpen,
    title: "Refuerzo continuo",
    description:
      "Para estudiantes que quieren mantener y mejorar su rendimiento académico.",
  },
  {
    icon: GraduationCap,
    title: "Preparación para exámenes",
    description:
      "Para niños que necesitan prepararse para evaluaciones importantes.",
  },
];

const TargetAudienceSection = () => {
  return (
    <section id="para-quien" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            ¿Para quién son nuestras clases?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Clases diseñadas especialmente para estudiantes de primaria (7 a 12
            años) que buscan mejorar en Matemáticas y Comunicación.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="grid sm:grid-cols-2 gap-4">
            {audiences.map((audience, index) => (
              <Card
                key={index}
                className="bg-background border-border hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <audience.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {audience.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {audience.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="flex justify-center">
            <img
              src="/images/robot-mo.webp"
              alt="Estudiante aprendiendo con laptop"
              className="w-full max-w-md h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudienceSection;

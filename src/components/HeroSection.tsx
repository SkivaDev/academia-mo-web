import { Button } from "@/components/ui/button";
import { MessageCircle, Play } from "lucide-react";
import heroIllustration from "@/assets/hero-illustration.png";

const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="pt-24 pb-16 md:pt-32 md:pb-24 bg-background"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              📚 Clases virtuales para primaria
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Tu hijo aprende <span className="text-primary">Matemáticas</span>{" "}
              y <span className="text-primary">Comunicación</span> de forma
              divertida
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Clases virtuales personalizadas para niños de 7 a 12 años.
              Explicaciones claras, paso a paso, con ejemplos de la vida real.
              ¡Tu hijo entenderá y disfrutará aprender!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() =>
                  window.open(
                    "https://wa.me/51994237337?text=Hola,%20me%20interesa%20información%20sobre%20las%20clases%20de%20Academia%20M.O.",
                    "_blank"
                  )
                }
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 text-lg px-8"
              >
                <MessageCircle size={20} />
                Reserva tu clase gratis
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() =>
                  document
                    .querySelector("#metodologia")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="gap-2 text-lg border-primary text-primary hover:bg-primary/10"
              >
                <Play size={20} />
                Ver cómo funciona
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Clases en vivo por Zoom
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Material incluido
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <img
              src="/images/hero-illustration.webp"
              alt="Profesor enseñando matemáticas a niños de forma virtual"
              className="w-full h-auto rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

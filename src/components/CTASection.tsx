import { Button } from "@/components/ui/button";
import { MessageCircle, Phone } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-16 md:py-24 bg-primary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          ¿Listo para que tu hijo mejore en el colegio?
        </h2>
        <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Agenda una clase de prueba gratuita y comprueba nuestro método. 
          Sin compromiso, sin costo.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => window.open("https://wa.me/51994237337?text=Hola,%20quiero%20agendar%20una%20clase%20de%20prueba%20gratuita%20para%20mi%20hijo/a.", "_blank")}
            className="bg-card text-foreground hover:bg-card/90 gap-2 text-lg px-8"
          >
            <MessageCircle size={20} />
            Escribir por WhatsApp
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => window.open("tel:+51994237337", "_blank")}
            className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 gap-2 text-lg"
          >
            <Phone size={20} />
            Llamar ahora
          </Button>
        </div>
        <p className="text-primary-foreground/80 mt-6">
          📞 +51 994 237 337 • Respondemos en menos de 1 hora
        </p>
      </div>
    </section>
  );
};

export default CTASection;

const Footer = () => {
  return (
    <footer className="bg-secondary py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-secondary-foreground">
              Academia M.O.
            </h3>
            <p className="text-secondary-foreground/80 text-sm">
              Clases virtuales de Matemáticas y Comunicación para primaria
            </p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-secondary-foreground/80 text-sm">
              📍 Perú • 📞 +51 994 237 337
            </p>
            <p className="text-secondary-foreground/60 text-sm mt-1">
              © {new Date().getFullYear()} Academia M.O. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

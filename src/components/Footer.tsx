import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="py-8 px-4 bg-card border-t border-border">
    <div className="max-w-4xl mx-auto text-center font-body text-muted-foreground">
      <p className="flex items-center justify-center gap-1">
        Feito com <Heart className="w-4 h-4 text-primary fill-primary" /> por Mãos que Ajudam
      </p>
      <p className="text-sm mt-2">Amor em ação • Fé que transforma • Esperança que renasce</p>
    </div>
  </footer>
);

export default Footer;

import { motion } from "framer-motion";
import logoBanner from "@/assets/logo-banner.png";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center px-4 bg-gradient-to-b from-secondary to-background overflow-hidden">
      
      {/* Efeito de luz */}
      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at 50% 50%, hsl(var(--gold)) 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Imagem de fundo */}
      <motion.img
        src={logoBanner}
        alt="Mãos que Ajudam - Obra Social para Jesus"
        className="absolute inset-0 w-full h-full object-cover z-0"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      />

      {/* Overlay MUITO leve */}
      <div className="absolute inset-0 bg-black/10 z-0" />

      {/* Texto */}
      <motion.p
        className="relative z-10 font-body text-lg md:text-xl text-white max-w-2xl text-center mb-8 leading-relaxed drop-shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        Levando alimento, esperança e amor a famílias que mais precisam.
        <br />
        Conectando corações generosos 💛
      </motion.p>

      {/* Botões */}
      <motion.div
        className="relative z-10 flex flex-col sm:flex-row gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <Link to="/doar">
          <Button size="lg" className="font-body text-lg px-8 py-6">
            🤝 Quero Ajudar
          </Button>
        </Link>

        <a href="#progresso">
          <Button
            size="lg"
            className="font-body text-lg px-8 py-6 bg-yellow-500 text-white hover:bg-yellow-600"
          >
            📊 Ver Progresso
          </Button>
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
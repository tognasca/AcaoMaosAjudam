import { motion } from "framer-motion";
import { CreditCard, ShoppingCart, Package, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ways = [
  { icon: CreditCard, title: "Doação via Pix", desc: "Rápido, fácil e seguro. Qualquer valor faz a diferença." },
  { icon: ShoppingCart, title: "Doação de Alimentos", desc: "Contribua com alimentos não perecíveis." },
  { icon: Package, title: "Apoio como Patrocinador", desc: "Empresas e pessoas que querem fazer mais." },
  { icon: Share2, title: "Compartilhe o Projeto", desc: "Divulgue nas redes sociais e ajude a alcançar mais pessoas." },
];

const HowToHelp = () => {
  return (
    <section className="py-20 px-4 bg-secondary/50" id="como-ajudar">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          className="font-display text-3xl md:text-4xl font-bold text-foreground mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          🤝 Como Ajudar
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {ways.map((w, i) => (
            <motion.div
              key={w.title}
              className="bg-card rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <w.icon className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="font-display text-lg font-bold text-foreground mb-2">{w.title}</h3>
              <p className="font-body text-sm text-muted-foreground">{w.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="font-body text-muted-foreground mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          📍 Também retiramos doações no local (dependendo da distância)
        </motion.p>

        <Link to="/doar">
          <Button size="lg" className="font-body text-lg px-8 py-6">
            💳 Fazer Minha Doação
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default HowToHelp;

import { motion } from "framer-motion";
import { Heart, Package, Gift } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="py-20 px-4 bg-background" id="sobre">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          🎯 Nossa Primeira Ação
        </motion.h2>

        <motion.p
          className="font-body text-center text-muted-foreground max-w-2xl mx-auto mb-12 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Estamos iniciando nossa jornada com um objetivo claro: ajudar <strong className="text-foreground">10 famílias</strong> com cestas básicas e kits de Páscoa.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Package, title: "1 Cesta Básica", desc: "Alimentos essenciais para cada família", value: "R$ 80" },
            { icon: Gift, title: "1 Kit de Páscoa", desc: "Um gesto de carinho e celebração", value: "R$ 20" },
            { icon: Heart, title: "Meta Total", desc: "Para alcançar 10 famílias", value: "R$ 1.000" },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="bg-card rounded-xl p-8 text-center shadow-md border border-border hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <item.icon className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-foreground mb-2">{item.title}</h3>
              <p className="font-body text-muted-foreground mb-3">{item.desc}</p>
              <p className="font-display text-2xl font-bold text-primary">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

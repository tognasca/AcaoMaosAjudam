import { motion } from "framer-motion";
import { META_TOTAL, META_FAMILIAS, getTotalRaised, getFamiliesHelped } from "@/lib/donations";
import { Heart, Users, Target } from "lucide-react";
import { useEffect, useState } from "react";

const ProgressCounter = () => {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setTotal(getTotalRaised());
  }, []);

  const progress = Math.min((total / META_TOTAL) * 100, 100);
  const families = getFamiliesHelped(total);

  return (
    <section className="py-20 px-4 bg-card" id="progresso">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          className="font-display text-3xl md:text-4xl font-bold text-foreground mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          🔢 Contador ao Vivo
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <motion.div
            className="bg-background rounded-xl p-6 shadow-md border border-border"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Target className="w-10 h-10 text-primary mx-auto mb-3" />
            <p className="text-muted-foreground font-body text-sm uppercase tracking-wide">Meta</p>
            <p className="font-display text-3xl font-bold text-foreground">R$ {META_TOTAL.toLocaleString("pt-BR")}</p>
          </motion.div>

          <motion.div
            className="bg-background rounded-xl p-6 shadow-md border border-border"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Heart className="w-10 h-10 text-primary mx-auto mb-3" />
            <p className="text-muted-foreground font-body text-sm uppercase tracking-wide">Arrecadado</p>
            <p className="font-display text-3xl font-bold text-primary">R$ {total.toLocaleString("pt-BR")}</p>
          </motion.div>

          <motion.div
            className="bg-background rounded-xl p-6 shadow-md border border-border"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Users className="w-10 h-10 text-primary mx-auto mb-3" />
            <p className="text-muted-foreground font-body text-sm uppercase tracking-wide">Famílias Ajudadas</p>
            <p className="font-display text-3xl font-bold text-foreground">{families} / {META_FAMILIAS}</p>
          </motion.div>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between text-sm text-muted-foreground font-body mb-2">
            <span>{progress.toFixed(0)}% alcançado</span>
            <span>R$ {total.toLocaleString("pt-BR")} / R$ {META_TOTAL.toLocaleString("pt-BR")}</span>
          </div>
          <div className="w-full h-4 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: `${progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgressCounter;

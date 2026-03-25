import { motion } from "framer-motion";
import { getDonations } from "@/lib/donations";
import { Shield, Eye, Heart } from "lucide-react";
import { useEffect, useState } from "react";
import type { Donation } from "@/lib/donations";

const TransparencySection = () => {
  const [donations, setDonations] = useState<Donation[]>([]);

  useEffect(() => {
    setDonations(getDonations());
  }, []);

  return (
    <section className="py-20 px-4 bg-background" id="transparencia">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          🔎 Transparência
        </motion.h2>

        <motion.p
          className="font-body text-center text-muted-foreground max-w-xl mx-auto mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Todas as arrecadações e entregas serão registradas e divulgadas. Nosso compromisso é com a verdade, respeito e amor ao próximo.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Shield, text: "Registro de todas as doações" },
            { icon: Eye, text: "Prestação de contas pública" },
            { icon: Heart, text: "Fotos das entregas" },
          ].map((item, i) => (
            <motion.div
              key={item.text}
              className="flex items-center gap-3 bg-card rounded-lg p-4 border border-border"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <item.icon className="w-6 h-6 text-primary shrink-0" />
              <span className="font-body text-foreground">{item.text}</span>
            </motion.div>
          ))}
        </div>

        {donations.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-xl font-bold text-foreground mb-4 text-center">Doadores</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {donations.map((d) => (
                <div key={d.id} className="bg-card border border-border rounded-lg p-3 flex items-center justify-between">
                  <span className="font-body text-foreground">
                    {d.anonimo ? "Anônimo" : d.nome}
                  </span>
                  <span className="font-body text-sm text-muted-foreground">
                    {d.tipo === "Pix" ? `R$ ${d.valor.toLocaleString("pt-BR")}` : "Alimentos"} • {d.data}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default TransparencySection;

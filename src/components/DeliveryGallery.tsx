import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { useState } from "react";
import entrega1 from "@/assets/entrega-1.jpg";
import entrega2 from "@/assets/entrega-2.jpg";
import entrega3 from "@/assets/entrega-3.jpg";
import entrega4 from "@/assets/entrega-4.jpg";

const photos = [
  { src: entrega1, caption: "Entrega de cestas básicas às famílias" },
  { src: entrega2, caption: "Voluntários preparando os kits" },
  { src: entrega3, caption: "Cesta com alimentos essenciais" },
  { src: entrega4, caption: "Crianças recebendo kits de Páscoa" },
];

const DeliveryGallery = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 bg-secondary" id="galeria">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Camera className="w-6 h-6 text-primary" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              📸 Galeria de Entregas
            </h2>
          </div>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            Registros das nossas ações — cada foto é uma história de amor e esperança.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              className="relative group cursor-pointer overflow-hidden rounded-xl border border-border"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelected(i)}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                width={640}
                height={640}
                className="w-full aspect-square object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-end">
                <p className="font-body text-sm text-primary-foreground p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <motion.div
          className="fixed inset-0 z-50 bg-foreground/80 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelected(null)}
        >
          <motion.div
            className="relative max-w-2xl w-full"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[selected].src}
              alt={photos[selected].caption}
              className="w-full rounded-xl shadow-2xl"
            />
            <p className="font-body text-primary-foreground text-center mt-4 text-lg">
              {photos[selected].caption}
            </p>
            <button
              onClick={() => setSelected(null)}
              className="absolute -top-3 -right-3 bg-card text-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold hover:bg-muted transition-colors"
            >
              ✕
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default DeliveryGallery;

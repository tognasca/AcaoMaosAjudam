import { useState } from "react";
import { addDonation } from "@/lib/donations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Heart, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { QRCodeSVG } from "qrcode.react";

const PIX_KEY = "8e8a94ab-9fbc-42b2-a983-c89acf997d50";

const PixQRCode = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(PIX_KEY);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Payload Pix estático (EMVCo) simplificado
  const pixPayload = `00020126580014br.gov.bcb.pix0136${PIX_KEY}5204000053039865802BR5925MAOS QUE AJUDAM6009SAO PAULO62070503***6304`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-background rounded-xl p-6 border border-border text-center"
    >
      <p className="font-body text-sm text-muted-foreground mb-4">
        Escaneie o QR Code ou copie a chave Pix abaixo:
      </p>
      <div className="inline-block p-4 bg-white rounded-xl shadow-sm mb-4">
        <QRCodeSVG
          value={pixPayload}
          size={180}
          bgColor="#ffffff"
          fgColor="#1a1a1a"
          level="M"
        />
      </div>
      <div className="flex items-center gap-2 bg-secondary rounded-lg p-3">
        <code className="flex-1 text-xs text-foreground font-mono break-all select-all">
          {PIX_KEY}
        </code>
        <button
          onClick={handleCopy}
          className="shrink-0 p-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          title="Copiar chave"
        >
          {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      {copied && (
        <p className="font-body text-xs text-green-600 mt-2">Chave copiada! ✓</p>
      )}
    </motion.div>
  );
};

const Doar = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState<"form" | "payment" | "done">("form");
  const [form, setForm] = useState({
    nome: "",
    telefone: "",
    tipo: "Pix" as "Pix" | "Alimentos",
    valor: 0,
    observacao: "",
    anonimo: false,
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nome.trim()) {
      toast({ title: "Preencha seu nome", variant: "destructive" });
      return;
    }
    if (form.tipo === "Pix") {
      if (!form.valor || form.valor <= 0) {
        toast({ title: "Informe o valor da doação", variant: "destructive" });
        return;
      }
      setStep("payment");
    } else {
      // Alimentos: cadastra direto
      addDonation(form);
      toast({ title: "Obrigado! Sua ajuda fará diferença 🙏" });
      setTimeout(() => navigate("/"), 2000);
    }
  };

  const handleConfirmPayment = () => {
    addDonation(form);
    toast({ title: "Pagamento confirmado! Obrigado pela sua doação 🙏" });
    setStep("done");
    setTimeout(() => navigate("/"), 2500);
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-lg mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-body mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-xl p-8 shadow-lg border border-border"
        >
          <div className="flex items-center gap-3 mb-6">
            <Heart className="w-8 h-8 text-primary" />
            <h1 className="font-display text-2xl font-bold text-foreground">
              {step === "form" && "Quero Ajudar"}
              {step === "payment" && "Faça o Pix"}
              {step === "done" && "Obrigado! 🙏"}
            </h1>
          </div>

          {step === "form" && (
            <form onSubmit={handleNext} className="space-y-5">
              <div>
                <Label className="font-body">Nome</Label>
                <Input
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                  placeholder="Seu nome completo"
                  className="font-body"
                />
              </div>

              <div>
                <Label className="font-body">Telefone</Label>
                <Input
                  value={form.telefone}
                  onChange={(e) => {
                    let v = e.target.value.replace(/\D/g, "").slice(0, 11);
                    if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
                    else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
                    else if (v.length > 0) v = `(${v}`;
                    setForm({ ...form, telefone: v });
                  }}
                  placeholder="(11) 99999-9999"
                  className="font-body"
                  maxLength={16}
                />
              </div>

              <div>
                <Label className="font-body">Tipo de Doação</Label>
                <div className="flex gap-3 mt-2">
                  {(["Pix", "Alimentos"] as const).map((tipo) => (
                    <button
                      key={tipo}
                      type="button"
                      onClick={() => setForm({ ...form, tipo })}
                      className={`flex-1 py-3 rounded-lg font-body font-bold border transition-all ${
                        form.tipo === tipo
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card text-foreground border-border hover:border-primary"
                      }`}
                    >
                      {tipo === "Pix" ? "💳 Pix" : "🛒 Alimentos"}
                    </button>
                  ))}
                </div>
              </div>

              {form.tipo === "Pix" && (
                <div>
                  <Label className="font-body">Valor da doação (R$)</Label>
                  <Input
                    type="number"
                    min={1}
                    value={form.valor || ""}
                    onChange={(e) => setForm({ ...form, valor: Number(e.target.value) })}
                    placeholder="Ex: 50"
                    className="font-body"
                  />
                </div>
              )}

              <div>
                <Label className="font-body">Observação</Label>
                <Textarea
                  value={form.observacao}
                  onChange={(e) => setForm({ ...form, observacao: e.target.value })}
                  placeholder="Alguma mensagem? (opcional)"
                  className="font-body"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="anonimo"
                  checked={form.anonimo}
                  onChange={(e) => setForm({ ...form, anonimo: e.target.checked })}
                  className="rounded border-border"
                />
                <Label htmlFor="anonimo" className="font-body text-sm text-muted-foreground cursor-pointer">
                  Quero permanecer anônimo na lista de doadores
                </Label>
              </div>

              <Button type="submit" size="lg" className="w-full font-body text-lg py-6">
                {form.tipo === "Pix" ? "Próximo: Fazer o Pix →" : "🙌 Quero Ajudar"}
              </Button>
            </form>
          )}

          {step === "payment" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-5"
            >
              <p className="font-body text-muted-foreground text-sm">
                Faça o Pix de <strong className="text-foreground">R$ {form.valor.toFixed(2)}</strong> usando o QR Code ou a chave abaixo. Depois, clique em <strong className="text-foreground">"Já fiz o pagamento"</strong>.
              </p>

              <PixQRCode />

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep("form")}
                  className="flex-1 font-body"
                >
                  ← Voltar
                </Button>
                <Button
                  onClick={handleConfirmPayment}
                  size="lg"
                  className="flex-1 font-body text-base py-6"
                >
                  ✅ Já fiz o pagamento
                </Button>
              </div>
            </motion.div>
          )}

          {step === "done" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-4"
            >
              <div className="text-5xl">🎉</div>
              <p className="font-display text-xl font-bold text-foreground">Doação registrada!</p>
              <p className="font-body text-muted-foreground">Obrigado por fazer a diferença, {form.nome.split(" ")[0]}!</p>
              <p className="font-body text-xs text-muted-foreground">Redirecionando...</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Doar;

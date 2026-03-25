import { useEffect, useState } from "react";
import { getDonations, getTotalRaised, getFamiliesHelped, META_TOTAL, META_FAMILIAS } from "@/lib/donations";
import type { Donation } from "@/lib/donations";
import { Link } from "react-router-dom";
import { ArrowLeft, Users, DollarSign, Heart } from "lucide-react";

const Admin = () => {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const d = getDonations();
    setDonations(d);
    setTotal(getTotalRaised());
  }, []);

  const families = getFamiliesHelped(total);

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-body mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Link>

        <h1 className="font-display text-3xl font-bold text-foreground mb-8">⚙️ Painel Administrativo</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
            <DollarSign className="w-8 h-8 text-primary mb-2" />
            <p className="font-body text-sm text-muted-foreground">Total Arrecadado</p>
            <p className="font-display text-2xl font-bold text-primary">R$ {total.toLocaleString("pt-BR")}</p>
            <p className="font-body text-xs text-muted-foreground mt-1">Meta: R$ {META_TOTAL.toLocaleString("pt-BR")}</p>
          </div>
          <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
            <Users className="w-8 h-8 text-primary mb-2" />
            <p className="font-body text-sm text-muted-foreground">Famílias Ajudadas</p>
            <p className="font-display text-2xl font-bold text-foreground">{families} / {META_FAMILIAS}</p>
          </div>
          <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
            <Heart className="w-8 h-8 text-primary mb-2" />
            <p className="font-body text-sm text-muted-foreground">Total de Doadores</p>
            <p className="font-display text-2xl font-bold text-foreground">{donations.length}</p>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-border">
            <h2 className="font-display text-xl font-bold text-foreground">Lista de Doadores</h2>
          </div>
          {donations.length === 0 ? (
            <p className="p-6 text-center text-muted-foreground font-body">Nenhuma doação registrada ainda.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th className="text-left px-6 py-3 font-body text-sm text-muted-foreground">Nome</th>
                    <th className="text-left px-6 py-3 font-body text-sm text-muted-foreground">Telefone</th>
                    <th className="text-left px-6 py-3 font-body text-sm text-muted-foreground">Tipo</th>
                    <th className="text-left px-6 py-3 font-body text-sm text-muted-foreground">Valor</th>
                    <th className="text-left px-6 py-3 font-body text-sm text-muted-foreground">Data</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((d) => (
                    <tr key={d.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                      <td className="px-6 py-3 font-body text-foreground">{d.nome}</td>
                      <td className="px-6 py-3 font-body text-muted-foreground">{d.telefone}</td>
                      <td className="px-6 py-3 font-body text-foreground">{d.tipo}</td>
                      <td className="px-6 py-3 font-body text-primary font-bold">
                        {d.tipo === "Pix" ? `R$ ${d.valor.toLocaleString("pt-BR")}` : "—"}
                      </td>
                      <td className="px-6 py-3 font-body text-muted-foreground">{d.data}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;

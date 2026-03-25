export interface Donation {
  id: string;
  nome: string;
  telefone: string;
  tipo: "Pix" | "Alimentos";
  valor: number;
  observacao: string;
  data: string;
  anonimo: boolean;
}

const STORAGE_KEY = "maos-que-ajudam-doacoes";

export function getDonations(): Donation[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addDonation(donation: Omit<Donation, "id" | "data">): Donation {
  const donations = getDonations();
  const newDonation: Donation = {
    ...donation,
    id: crypto.randomUUID(),
    data: new Date().toISOString().split("T")[0],
  };
  donations.push(newDonation);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(donations));
  return newDonation;
}

export function getTotalRaised(): number {
  return getDonations().reduce((sum, d) => sum + d.valor, 0);
}

export function getFamiliesHelped(total: number): number {
  return Math.floor(total / 100);
}

export const META_TOTAL = 1000;
export const CUSTO_POR_FAMILIA = 100;
export const META_FAMILIAS = 10;

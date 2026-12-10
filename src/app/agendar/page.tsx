import { createClient } from "@/lib/supabase/server";
import AgendamentoForm from "./AgendamentoForm";

// Informa ao Next.js 16 que esta rota pode ser renderizada de forma "bloqueante"
export const instant = false;

export default async function AgendarPage() {
  const supabase = await createClient();

  // Busca serviços e barbeiros no banco
  const { data: servicos } = await supabase.from("servicos").select("*");
  const { data: barbeiros } = await supabase.from("barbeiros").select("*").eq("ativo", true);

  if (!servicos || !barbeiros) {
    return (
      <div className="min-h-screen bg-nb-navy text-nb-cream flex items-center justify-center">
        <p>Erro ao carregar dados ou banco vazio. Verifique o Supabase.</p>
      </div>
    );
  }

  return <AgendamentoForm servicos={servicos} barbeiros={barbeiros} />;
}
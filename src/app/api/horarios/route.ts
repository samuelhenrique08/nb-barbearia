import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const data = searchParams.get("data"); // Ex: "2026-12-15"
  const barbeiroId = searchParams.get("barbeiroId");
  const servicoId = searchParams.get("servicoId");

  if (!data || !barbeiroId || !servicoId) {
    return NextResponse.json({ error: "Parâmetros faltando" }, { status: 400 });
  }

  const supabase = await createClient();

  // 1. Buscar a duração do serviço escolhido
  const { data: servico } = await supabase.from("servicos").select("duracao_minutos").eq("id", servicoId).single();
  if (!servico) return NextResponse.json({ error: "Serviço não encontrado" }, { status: 404 });

  // 2. Buscar agendamentos já existentes para o barbeiro naquele dia
  // O Supabase guarda a data com hora, então buscamos o dia inteiro
  const startOfDay = `${data}T00:00:00.000Z`;
  const endOfDay = `${data}T23:59:59.999Z`;

  const { data: agendamentos } = await supabase
    .from("agendamentos")
    .select("data_hora_inicio, data_hora_fim")
    .eq("barbeiro_id", barbeiroId)
    .gte("data_hora_inicio", startOfDay)
    .lte("data_hora_inicio", endOfDay)
    .in("status", ["pendente", "confirmado"]); // Ignora cancelados

  // 3. Lógica para gerar horários (Ex: das 09:00 às 18:00, a cada 30 min)
  const horariosDisponiveis = [];
  const horaAbertura = 9;
  const horaFechamento = 18;
  const duracao = servico.duracao_minutos;

  for (let hora = horaAbertura; hora < horaFechamento; hora++) {
    for (let minuto = 0; minuto < 60; minuto += 30) {
      const horarioStr = `${hora.toString().padStart(2, '0')}:${minuto.toString().padStart(2, '0')}`;
      
      // Cria a data/hora completa para verificar conflitos
      const dataHoraInicio = new Date(`${data}T${horarioStr}:00.000Z`);
      const dataHoraFim = new Date(dataHoraInicio.getTime() + duracao * 60000);

      // Verifica se colide com algum agendamento existente
      const temConflito = agendamentos?.some(ag => {
        const agInicio = new Date(ag.data_hora_inicio);
        const agFim = new Date(ag.data_hora_fim);
        return (dataHoraInicio < agFim && dataHoraFim > agInicio);
      });

      if (!temConflito) {
        horariosDisponiveis.push(horarioStr);
      }
    }
  }

  return NextResponse.json({ horarios: horariosDisponiveis });
}
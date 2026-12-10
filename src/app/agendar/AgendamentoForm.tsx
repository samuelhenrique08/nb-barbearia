"use client";

import { useState } from "react";
import Link from "next/link";

// Tipagens baseadas no nosso banco
type Servico = { id: string; nome: string; preco: number; duracao_minutos: number };
type Barbeiro = { id: string; nome: string };

export default function AgendarPage({ servicos, barbeiros }: { servicos: Servico[], barbeiros: Barbeiro[] }) {
  const [step, setStep] = useState(1);
  const [selectedServico, setSelectedServico] = useState<Servico | null>(null);
  const [selectedBarbeiro, setSelectedBarbeiro] = useState<Barbeiro | null>(null);

  // Estados temporários para data e hora (vamos implementar a lógica real depois)
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");

  return (
    <main className="min-h-screen bg-nb-navy text-nb-cream flex flex-col items-center py-20 px-4">
      <div className="w-full max-w-2xl">
        {/* Cabeçalho */}
        <div className="text-center mb-12">
          <Link href="/" className="text-nb-gold hover:text-nb-cream transition-colors mb-4 inline-block">
            &larr; Voltar para o início
          </Link>
          <h1 className="font-serif text-4xl mb-2">Agende seu Horário</h1>
          <p className="text-nb-cream/60">Siga os passos abaixo para reservar seu momento.</p>
        </div>

        {/* Indicador de Passos */}
        <div className="flex justify-between mb-8 text-sm uppercase tracking-widest font-semibold">
          <span className={step >= 1 ? "text-nb-gold" : "text-nb-cream/30"}>01. Serviço</span>
          <span className={step >= 2 ? "text-nb-gold" : "text-nb-cream/30"}>02. Barbeiro</span>
          <span className={step >= 3 ? "text-nb-gold" : "text-nb-cream/30"}>03. Data/Hora</span>
          <span className={step >= 4 ? "text-nb-gold" : "text-nb-cream/30"}>04. Dados</span>
        </div>

        {/* Conteúdo dos Passos */}
        <div className="bg-nb-dark border border-nb-cream/10 p-8 rounded-lg shadow-2xl">

          {/* Passo 1: Serviços */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl mb-6">Escolha o serviço</h2>
              {servicos.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSelectedServico(s); setStep(2); }}
                  className="w-full text-left p-4 border border-nb-cream/20 rounded hover:border-nb-gold hover:bg-nb-navy transition-all flex justify-between items-center group"
                >
                  <div>
                    <div className="font-semibold text-lg">{s.nome}</div>
                    <div className="text-sm text-nb-cream/50">{s.duracao_minutos} minutos</div>
                  </div>
                  <div className="text-nb-gold font-serif text-xl">R$ {s.preco.toFixed(2)}</div>
                </button>
              ))}
            </div>
          )}

          {/* Passo 2: Barbeiros */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl mb-6">Escolha o profissional</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {barbeiros.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => { setSelectedBarbeiro(b); setStep(3); }}
                    className="p-6 border border-nb-cream/20 rounded hover:border-nb-gold hover:bg-nb-navy transition-all text-center"
                  >
                    <div className="w-16 h-16 bg-nb-navy rounded-full mx-auto mb-4 border border-nb-gold/30 flex items-center justify-center font-serif text-xl text-nb-gold">
                      {b.nome.charAt(0)}
                    </div>
                    <div className="font-semibold">{b.nome}</div>
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(1)} className="text-sm text-nb-cream/50 hover:text-nb-cream mt-4">
                &larr; Voltar
              </button>
            </div>
          )}

          {/* Passo 3: Data e Hora (Visual por enquanto) */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl mb-6">Escolha a data e hora</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-2 text-nb-cream/70">Data</label>
                  <input
                    type="date"
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                    className="w-full bg-nb-navy border border-nb-cream/20 rounded p-3 text-nb-cream focus:border-nb-gold outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-nb-cream/70">Horário</label>
                  <div className="grid grid-cols-3 gap-2">
                    {/* Exemplo estático de horários */}
                    {["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"].map((h) => (
                      <button
                        key={h}
                        onClick={() => setHora(h)}
                        className={`p-3 border rounded text-center transition-colors ${hora === h ? 'bg-nb-gold text-nb-navy border-nb-gold font-bold' : 'border-nb-cream/20 hover:border-nb-gold'}`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-between mt-8">
                <button onClick={() => setStep(2)} className="text-sm text-nb-cream/50 hover:text-nb-cream">
                  &larr; Voltar
                </button>
                <button
                  onClick={() => setStep(4)}
                  disabled={!data || !hora}
                  className="px-6 py-2 bg-nb-cream text-nb-navy font-semibold rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-nb-gold transition-colors"
                >
                  Próximo
                </button>
              </div>
            </div>
          )}

          {/* Passo 4: Dados do Cliente */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl mb-6">Seus dados</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-2 text-nb-cream/70">Nome Completo</label>
                  <input
                    type="text"
                    placeholder="Seu nome"
                    className="w-full bg-nb-navy border border-nb-cream/20 rounded p-3 text-nb-cream focus:border-nb-gold outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-nb-cream/70">WhatsApp</label>
                  <input
                    type="tel"
                    placeholder="(00) 00000-0000"
                    className="w-full bg-nb-navy border border-nb-cream/20 rounded p-3 text-nb-cream focus:border-nb-gold outline-none"
                  />
                </div>
              </div>

              {/* Resumo do Agendamento */}
              <div className="mt-8 p-4 bg-nb-navy border border-nb-gold/30 rounded text-sm">
                <p className="text-nb-gold font-semibold mb-2 uppercase tracking-wide">Resumo</p>
                <p>Serviço: {selectedServico?.nome}</p>
                <p>Profissional: {selectedBarbeiro?.nome}</p>
                <p>Data: {data.split('-').reverse().join('/')} às {hora}</p>
              </div>

              <div className="flex justify-between mt-8">
                <button onClick={() => setStep(3)} className="text-sm text-nb-cream/50 hover:text-nb-cream">
                  &larr; Voltar
                </button>
                <button
                  onClick={() => alert("Aqui vamos salvar no banco de dados em breve!")}
                  className="px-8 py-3 bg-nb-gold text-nb-navy font-bold uppercase tracking-widest rounded hover:bg-nb-cream transition-colors"
                >
                  Confirmar Agendamento
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
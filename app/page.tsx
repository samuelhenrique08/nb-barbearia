import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center space-y-6">
        {/* Placeholder da Logo (Depois você coloca a imagem real) */}
        <h1 className="font-serif text-7xl md:text-9xl tracking-tighter text-nb-cream">
          NB
        </h1>
        
        <div className="w-full h-[1px] bg-nb-cream/30 my-4"></div>
        
        <p className="font-serif text-2xl tracking-[0.3em] text-nb-cream uppercase">
          Barbearia
        </p>

        <p className="font-sans text-nb-cream/70 max-w-md mx-auto pt-8 text-sm">
          Estilo, tradição e cuidado em cada detalhe. Bem-vindo à sua nova experiência.
        </p>

        <div className="pt-12">
          <Link
            href="/agendar"
            className="inline-block px-8 py-4 bg-nb-cream text-nb-navy font-sans font-semibold text-sm tracking-widest uppercase hover:bg-nb-gold transition-colors duration-300"
          >
            Agendar Horário
          </Link>
        </div>
      </div>
    </main>
  );
}
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import CountdownTimer from "@/components/CountdownTimer";
import { ArrowDown } from "lucide-react";

const HERO_BG = "https://static.prod-images.emergentagent.com/jobs/db1991f2-4272-42fb-8359-9b1347550866/images/35ab7d4845b067e625842221b06b3f23c7942c222415093590a5e9492472178a.png";

export default function HeroSection({ onRegister }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section
      data-testid="hero-section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />
      </div>

      {/* Scan line effect */}
      <div className="absolute inset-0 z-[1] scan-line pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center pt-24 pb-16">
        <div className={`transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Overline */}
          <p
            data-testid="hero-overline"
            className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.3em] text-[#00FF00] mb-8"
          >
            // Nova era da fotografia
          </p>

          {/* Headline */}
          <h1
            data-testid="hero-headline"
            className="font-['Outfit'] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light tracking-tighter text-white leading-[0.95] mb-8"
          >
            Crie imagens de
            <br />
            <span className="font-medium text-glow">
              estudio com <span className="text-[#00FF00]">IA</span>
            </span>
          </h1>

          {/* Subtitle */}
          <p
            data-testid="hero-subtitle"
            className="font-['Manrope'] text-base md:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed mb-12"
          >
            A metodologia Advanse IA transforma qualquer pessoa em um profissional
            de fotografia de estudio usando inteligencia artificial.
            Sem equipamento caro. Sem estudio fisico.
          </p>

          {/* CTA */}
          <a href="#register">
            <Button
              data-testid="hero-cta-button"
              className="bg-[#00FF00] text-black font-semibold hover:bg-[#33FF33] rounded-none px-10 h-14 text-base tracking-wide shadow-[0_0_20px_rgba(0,255,0,0.2)] hover:shadow-[0_0_30px_rgba(0,255,0,0.4)] transition-all duration-300 animate-pulse-glow"
            >
              GARANTIR MINHA VAGA
            </Button>
          </a>
        </div>

        {/* Countdown */}
        <div className={`mt-16 transition-all duration-1000 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.2em] text-white/40 mb-6">
            Inscricoes encerram em
          </p>
          <CountdownTimer targetDate="2026-04-15T23:59:59" />
        </div>

        {/* Scroll indicator */}
        <div className={`mt-16 transition-all duration-1000 delay-700 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <a href="#preview" className="inline-flex flex-col items-center gap-2 text-white/30 hover:text-[#00FF00] transition-colors">
            <span className="text-xs font-['JetBrains_Mono'] tracking-wider">EXPLORAR</span>
            <ArrowDown size={16} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}

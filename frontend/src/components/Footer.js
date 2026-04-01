import { useState } from "react";
import { Button } from "@/components/ui/button";
import CountdownTimer from "@/components/CountdownTimer";
import { ArrowRight, Loader2 } from "lucide-react";

const LOGO_URL = "https://customer-assets.emergentagent.com/job_ai-photo-builder-2/artifacts/lpxdoe9g_Logo%20Fundo%20Transparente.png";

export default function Footer({ onRegister }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Preencha todos os campos.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await onRegister({ name: name.trim(), email: email.trim() });
      setSuccess(true);
      setName("");
      setEmail("");
    } catch (err) {
      setError("Erro ao realizar inscricao. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Registration CTA Section */}
      <section
        id="register"
        data-testid="register-section"
        className="py-24 md:py-32 lg:py-40 bg-black relative overflow-hidden"
      >
        {/* Subtle glow background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#00FF00]/5 blur-[150px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 text-center">
          <p className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.2em] text-[#00FF00] mb-4">
            // Vagas limitadas
          </p>
          <h2 className="font-['Outfit'] text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-white mb-6">
            Comece sua <span className="text-[#00FF00]">transformacao</span>
          </h2>
          <p className="text-base md:text-lg text-white/50 mb-10 max-w-lg mx-auto">
            Inscricoes abertas ate 15 de abril de 2026. Garanta sua vaga e junte-se a proxima turma.
          </p>

          {/* Countdown */}
          <div className="mb-12">
            <CountdownTimer targetDate="2026-04-15T23:59:59" />
          </div>

          {/* Registration form */}
          {success ? (
            <div
              data-testid="registration-success"
              className="p-8 border border-[#00FF00]/30 bg-[#00FF00]/5"
            >
              <p className="font-['Outfit'] text-xl text-[#00FF00] font-medium mb-2">
                Inscricao realizada!
              </p>
              <p className="text-sm text-white/50">
                Voce recebera mais informacoes no seu email em breve.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              data-testid="registration-form"
              className="flex flex-col gap-4 max-w-md mx-auto"
            >
              <input
                type="text"
                placeholder="Seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                data-testid="registration-name-input"
                className="h-14 px-5 bg-[#0A0A0A] border border-white/10 text-white placeholder-white/30 font-['Manrope'] text-sm focus:outline-none focus:border-[#00FF00]/50 transition-colors"
              />
              <input
                type="email"
                placeholder="Seu melhor email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-testid="registration-email-input"
                className="h-14 px-5 bg-[#0A0A0A] border border-white/10 text-white placeholder-white/30 font-['Manrope'] text-sm focus:outline-none focus:border-[#00FF00]/50 transition-colors"
              />
              {error && (
                <p data-testid="registration-error" className="text-sm text-red-400 text-left">
                  {error}
                </p>
              )}
              <Button
                type="submit"
                disabled={loading}
                data-testid="registration-submit-button"
                className="h-14 bg-[#00FF00] text-black font-semibold hover:bg-[#33FF33] rounded-none text-base tracking-wide shadow-[0_0_20px_rgba(0,255,0,0.2)] hover:shadow-[0_0_30px_rgba(0,255,0,0.4)] transition-all duration-300 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <>
                    GARANTIR MINHA VAGA
                    <ArrowRight size={18} />
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer
        data-testid="footer"
        className="py-12 bg-[#0A0A0A] border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src={LOGO_URL} alt="Advanse IA" className="h-6 w-auto" />
              <span className="font-['Outfit'] font-semibold text-sm tracking-tight text-white">
                ADVANSE <span className="text-[#00FF00]">IA</span>
              </span>
            </div>
            <div className="flex items-center gap-8">
              <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                Privacidade
              </a>
              <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                Contato
              </a>
            </div>
            <p className="font-['JetBrains_Mono'] text-xs text-white/20">
              &copy; 2025 Advanse IA. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

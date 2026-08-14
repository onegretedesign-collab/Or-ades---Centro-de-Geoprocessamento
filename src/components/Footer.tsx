import React, { useState } from "react";
import { Compass, Mail, Phone, MapPin, Globe, Award, ShieldCheck, Send, CheckCircle2, Twitter, ExternalLink } from "lucide-react";

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  isEnglish: boolean;
}

export default function Footer({ setCurrentTab, isEnglish }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(() => {
    return localStorage.getItem("oreades_newsletter_subscribed") === "true";
  });
  const [serverMessage, setServerMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();

    if (!cleanEmail || !cleanEmail.includes("@") || !cleanEmail.includes(".")) {
      setError(
        isEnglish
          ? "Please enter a valid email address."
          : "Por favor, informe um e-mail válido."
      );
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: cleanEmail }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || (isEnglish ? "Error registering subscription." : "Erro ao registrar inscrição."));
      }

      setSubscribed(true);
      setServerMessage(data.message || (isEnglish ? "Subscription successful!" : "Inscrição realizada com sucesso!"));
      localStorage.setItem("oreades_newsletter_subscribed", "true");
      localStorage.setItem("oreades_newsletter_email", cleanEmail);
    } catch (err: any) {
      console.error("Newsletter submission error:", err);
      setError(err.message || (isEnglish ? "Failed to connect to server. Try again." : "Falha ao conectar ao servidor. Tente novamente."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-theme-dark text-emerald-100/70 border-t border-theme-forest pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand & Mission */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentTab("home")}>
              <div className="w-10 h-10 bg-theme-lime rounded-xl flex items-center justify-center font-extrabold text-2xl text-white shadow-sm">
                O
              </div>
              <span className="text-lg font-black font-sans tracking-tight text-white">
                ORÉADES
              </span>
            </div>
            <p className="text-sm leading-relaxed font-sans text-emerald-100/60">
              {isEnglish 
                ? "Oréades - Geoprocessing Center is a Brazilian NGO based in Mineiros, Goiás, dedicated to the preservation of the Cerrado and surrounding biomes through advanced GIS mapping, reforestation, and ecological studies."
                : "A Oréades - Centro de Geoprocessamento é uma Organização da Sociedade Civil (OSC) fundada em Mineiros-GO, dedicada à conservação do bioma Cerrado por meio de geotecnologias, restauração ecológica e educação socioambiental."}
            </p>
            <div className="flex items-center space-x-2 text-[11px] font-mono text-theme-lime bg-white/5 px-3.5 py-2 rounded-xl border border-white/10 w-fit">
              <ShieldCheck className="w-4 h-4 text-theme-lime shrink-0" />
              <span>OSCIP Cadastrada • M.J. nº 08071.011882/2004-94</span>
            </div>

            {/* Social / X Follow Button */}
            <div className="pt-2">
              <a
                href="https://x.com/intent/follow?original_referer=https%3A%2F%2Fwww.oreades.org.br%2F&ref_src=twsrc%5Etfw%7Ctwcamp%5Ebuttonembed%7Ctwterm%5Efollow%7Ctwgr%5Eoreadesong&screen_name=oreadesong"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2.5 px-4 py-2.5 bg-black/60 hover:bg-black border border-white/20 hover:border-theme-lime text-white rounded-xl text-xs font-bold transition-all shadow-md group cursor-pointer"
                title={isEnglish ? "Follow @oreadesong on X" : "Seguir @oreadesong no X"}
              >
                <Twitter className="w-4 h-4 text-theme-lime group-hover:scale-110 transition-transform shrink-0" />
                <span>{isEnglish ? "Follow @oreadesong on X" : "Seguir @oreadesong no X"}</span>
                <ExternalLink className="w-3.5 h-3.5 text-emerald-100/50 group-hover:text-white transition-colors shrink-0 ml-1" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-serif">
              {isEnglish ? "Sitemap" : "Navegação"}
            </h4>
            <ul className="space-y-2.5 text-sm font-sans">
              {[
                { id: "home", label: "Início", labelEn: "Home" },
                { id: "about", label: "Quem Somos", labelEn: "About Us" },
                { id: "projects", label: "Projetos", labelEn: "Projects" },
                { id: "carbon", label: "Créditos de Carbono", labelEn: "Carbon Offset" },
                { id: "gis", label: "Geoprocessamento", labelEn: "Geoprocessing" },
                { id: "catalog", label: "Catálogo Digital", labelEn: "Digital Catalog" },
                { id: "publications", label: "Publicações", labelEn: "Publications" },
                { id: "downloads", label: "Downloads", labelEn: "Downloads" },
                { id: "gallery", label: "Galeria de Fotos", labelEn: "Photo Gallery" },
                { id: "team", label: "Equipe", labelEn: "Team" },
                { id: "programs", label: "Programas", labelEn: "Programs" },
                { id: "environmental-education", label: "Educação Ambiental", labelEn: "Environmental Education" },
                { id: "transparency", label: "Transparência", labelEn: "Transparency" },
                { id: "donate", label: "Como Apoiar", labelEn: "Support Us" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => setCurrentTab(link.id)}
                    className="hover:text-theme-lime transition-colors text-emerald-100/70 font-semibold cursor-pointer"
                  >
                    {isEnglish ? link.labelEn : link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-serif">
              {isEnglish ? "Contact" : "Contato Oficial"}
            </h4>
            <ul className="space-y-3 text-sm font-sans text-emerald-100/60">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-theme-lime mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  {isEnglish
                    ? "Rua 24, Quadra 15, Lote 08, Setor Aeroporto - Mineiros, GO, Brazil - CEP: 75830-000"
                    : "Rua 24, Quadra 15, Lote 08, Setor Aeroporto - Mineiros, GO - CEP: 75830-000"}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-theme-lime shrink-0" />
                <span className="text-emerald-100/80 font-medium">+55 (64) 3661-3442</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-theme-lime shrink-0" />
                <a href="mailto:contato@oreades.org.br" className="hover:text-theme-lime text-emerald-100/80 transition-colors font-medium">
                  contato@oreades.org.br
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex items-start space-x-2.5">
                <Award className="w-4 h-4 text-theme-lime shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-white block">Prêmio Cerrado Sustentável</span>
                  <span className="text-[10px] text-emerald-100/50 block mt-0.5">SEMAD/GO • Restauração Ecológica</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter Signup */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-serif flex items-center gap-2">
              <Mail className="w-4 h-4 text-theme-lime" />
              {isEnglish ? "Newsletter" : "Informativo Oréades"}
            </h4>
            <p className="text-xs leading-relaxed font-sans text-emerald-100/60">
              {isEnglish
                ? "Subscribe to receive news, GIS mapping updates, and conservation actions directly in your inbox."
                : "Inscreva-se para receber novidades sobre conservação do Cerrado, dados de geoprocessamento e ações socioambientais da ONG."}
            </p>

            {subscribed ? (
              <div className="bg-emerald-900/40 border border-theme-lime/40 rounded-2xl p-4 text-emerald-100 space-y-1.5 animate-in fade-in duration-300">
                <div className="flex items-center space-x-2 text-theme-lime font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{isEnglish ? "Subscription Confirmed!" : "Inscrição Realizada!"}</span>
                </div>
                <p className="text-[11px] text-emerald-100/80 leading-normal font-sans">
                  {serverMessage || (
                    isEnglish
                      ? "Thank you for joining us! You will receive our latest updates on Cerrado conservation."
                      : "Obrigado por se juntar a nós! Você receberá nosso boletim com novidades do Cerrado e geoprocessamento."
                  )}
                </p>
                <button
                  onClick={() => {
                    setSubscribed(false);
                    setEmail("");
                    setServerMessage("");
                    localStorage.removeItem("oreades_newsletter_subscribed");
                  }}
                  className="text-[10px] text-theme-lime underline hover:text-white transition-colors pt-1 cursor-pointer block font-sans"
                >
                  {isEnglish ? "Register another email" : "Cadastrar outro e-mail"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={isEnglish ? "Your email address" : "Seu melhor e-mail"}
                    className="w-full bg-white/5 border border-white/15 focus:border-theme-lime text-white placeholder-emerald-100/40 text-xs rounded-xl px-3.5 py-3 pr-10 focus:outline-none transition-all font-sans"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-theme-lime hover:bg-emerald-500 text-white rounded-lg transition-colors flex items-center justify-center disabled:opacity-50 cursor-pointer"
                    title={isEnglish ? "Subscribe" : "Inscrever-se"}
                  >
                    {loading ? (
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {error && (
                  <p className="text-[11px] text-amber-400 font-medium font-sans">
                    {error}
                  </p>
                )}

                <span className="text-[10px] text-emerald-100/40 block font-sans">
                  {isEnglish
                    ? "We respect your privacy. Unsubscribe anytime."
                    : "Respeitamos sua privacidade. Cancele quando quiser."}
                </span>
              </form>
            )}
          </div>

        </div>

        {/* Bottom footer bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-emerald-100/40">
          <div className="space-y-1 text-center sm:text-left">
            <span>&copy; {new Date().getFullYear()} Oréades Centro de Geoprocessamento. CNPJ: 04.819.389/0001-92.</span>
            <span className="block">{isEnglish ? "All Rights Reserved." : "Todos os direitos reservados."}</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="hover:text-white transition-colors cursor-pointer">{isEnglish ? "Privacy Policy" : "Políticas de Privacidade"}</span>
            <span>&bull;</span>
            <span className="hover:text-white transition-colors cursor-pointer">{isEnglish ? "Terms of Use" : "Termos de Uso"}</span>
            <span>&bull;</span>
            <a
              href="https://x.com/intent/follow?original_referer=https%3A%2F%2Fwww.oreades.org.br%2F&ref_src=twsrc%5Etfw%7Ctwcamp%5Ebuttonembed%7Ctwterm%5Efollow%7Ctwgr%5Eoreadesong&screen_name=oreadesong"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-theme-lime text-emerald-100/60 transition-colors flex items-center space-x-1 font-medium"
              title="Seguir @oreadesong no X"
            >
              <Twitter className="w-3.5 h-3.5" />
              <span>@oreadesong</span>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

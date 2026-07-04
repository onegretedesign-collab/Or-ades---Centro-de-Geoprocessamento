import React from "react";
import { Compass, Mail, Phone, MapPin, Globe, Award, ShieldCheck } from "lucide-react";

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  isEnglish: boolean;
}

export default function Footer({ setCurrentTab, isEnglish }: FooterProps) {
  return (
    <footer className="bg-theme-dark text-emerald-100/70 border-t border-theme-forest pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          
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
              <ShieldCheck className="w-4 h-4 text-theme-lime" />
              <span>OSCIP Cadastrada • M.J. nº 08071.011882/2004-94</span>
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
                { id: "gis", label: "Geoprocessamento", labelEn: "Geoprocessing" },
                { id: "publications", label: "Publicações", labelEn: "Publications" },
                { id: "transparency", label: "Transparência", labelEn: "Transparency" },
                { id: "donate", label: "Como Apoiar", labelEn: "Support Us" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => setCurrentTab(link.id)}
                    className="hover:text-theme-lime transition-colors text-emerald-100/70 font-semibold"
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
          </div>

          {/* Column 4: Newsletter or Accreditations */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white font-serif">
              {isEnglish ? "Accreditations" : "Certificações"}
            </h4>
            <p className="text-xs leading-relaxed font-sans mb-3 text-emerald-100/50">
              {isEnglish
                ? "Oréades operates under rigorous environmental and social audits, recognized as OSCIP and recipient of multiple regional sustainability titles."
                : "Entidade sem fins lucrativos qualificada como OSCIP pelo Ministério da Justiça. Reconhecida pelas metodologias geotecnológicas pioneiras."}
            </p>
            <div className="bg-white/5 p-3.5 rounded-2xl border border-white/10 flex items-start space-x-3">
              <Award className="w-5 h-5 text-theme-lime shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-semibold text-white block">Prêmio Cerrado Sustentável</span>
                <span className="text-[10px] text-emerald-100/50 block mt-0.5">Outorgado pela SEMAD/GO em reconhecimento à restauração ecológica.</span>
              </div>
            </div>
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
          </div>
        </div>

      </div>
    </footer>
  );
}

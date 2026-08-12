import React from "react";
import { Handshake, Building2, Globe2, Award, ArrowUpRight, ShieldCheck, Mail } from "lucide-react";

interface PartnersProps {
  isEnglish: boolean;
}

export default function Partners({ isEnglish }: PartnersProps) {
  const categories = [
    {
      title: "Fundações e Fundos Socioambientais",
      partners: [
        {
          name: "FUNBIO - Fundo Brasileiro para a Biodiversidade",
          role: "Financiamento de Restauração & Conservação",
          location: "Brasil",
          desc: "Apoio direto a projetos de recuperação de nascentes e fortalecimento de redes de sementes nativas."
        },
        {
          name: "Fundo Casa Socioambiental",
          role: "Projetos Comunitários & Agricultura Familiar",
          location: "América do Sul",
          desc: "Parceria para capacitação de comunidades tradicionais em mapeamento e geoprocessamento comunitário."
        }
      ]
    },
    {
      title: "Órgãos Governamentais e Institucionais",
      partners: [
        {
          name: "SEMAD-GO (Secretaria de Meio Ambiente e Desenvolvimento Sustentável)",
          role: "Cooperação Técnica & Monitoramento de APAs",
          location: "Goiás",
          desc: "Integração de dados geoespaciais e validação do Cadastro Ambiental Rural (CAR) regional."
        },
        {
          name: "ICMBio / Parque Nacional das Emas",
          role: "Preservação de Unidades de Conservação",
          location: "Mineiros - GO",
          desc: "Ações conjuntas para proteção da biodiversidade da fauna e prevenção de incêndios florestais."
        },
        {
          name: "Prefeitura Municipal de Mineiros - GO",
          role: "Educação Ambiental & Gestão Hídrica",
          location: "Mineiros - GO",
          desc: "Ações de reflorestamento urbano e atividades educativas nas escolas da rede municipal."
        }
      ]
    },
    {
      title: "Universidades e Centros de Pesquisa",
      partners: [
        {
          name: "UFG - Universidade Federal de Goiás",
          role: "Pesquisa Acadêmica & Sensoriamento Remoto",
          location: "Goiânia - GO",
          desc: "Desenvolvimento de algoritmos para classificação de biomassa e treinamento de estagiários."
        },
        {
          name: "UNIFIMES - Centro Universitário de Mineiros",
          role: "Pesquisa Científica & Extensão Universitária",
          location: "Mineiros - GO",
          desc: "Projetos conjuntos em engenharia florestal, biologia e geoprocessamento aplicado."
        }
      ]
    }
  ];

  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-300">
      
      {/* Hero Banner */}
      <div className="bg-theme-dark text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-emerald-900/40 shadow-xl">
        <div className="absolute right-0 top-0 w-80 h-80 bg-theme-lime/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-theme-lime/20 border border-theme-lime/30 px-3.5 py-1.5 rounded-full text-theme-lime text-xs font-mono font-bold uppercase tracking-wider">
            <Handshake className="w-4 h-4" />
            <span>{isEnglish ? "Network & Coalitions" : "Alianças para o Cerrado"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white tracking-tight">
            {isEnglish ? "Institutional Partners" : "Nossos Parceiros"}
          </h1>
          <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed">
            {isEnglish
              ? "We work side by side with government bodies, environmental funds, universities, and local communities to ensure high-impact ecological restoration."
              : "Acreditamos no poder das parcerias estratégicas. Unimos forças com órgãos ambientais, universidades, empresas conscientes e fundos socioambientais para maximizar a preservação do Cerrado."}
          </p>
        </div>
      </div>

      {/* Partner Categories */}
      <div className="space-y-10">
        {categories.map((cat, idx) => (
          <div key={idx} className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-zinc-900 border-l-4 border-theme-lime pl-3 flex items-center gap-2">
              <span>{cat.title}</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cat.partners.map((partner, pIdx) => (
                <div
                  key={pIdx}
                  className="bg-white border border-emerald-100 rounded-2xl p-6 space-y-3 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-emerald-800">
                      <span className="bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 font-bold">
                        {partner.role}
                      </span>
                      <span>{partner.location}</span>
                    </div>

                    <h3 className="font-bold text-lg text-zinc-900 font-serif leading-snug">
                      {partner.name}
                    </h3>

                    <p className="text-xs text-zinc-600 leading-relaxed font-sans">
                      {partner.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-100 flex items-center space-x-1.5 text-xs text-theme-forest font-bold font-mono">
                    <ShieldCheck className="w-4 h-4 text-theme-lime" />
                    <span>Parceria Oficial Ativa</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Become a Partner Callout */}
      <div className="bg-gradient-to-br from-emerald-950 to-zinc-900 text-white rounded-3xl p-8 sm:p-10 border border-emerald-800/40 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl">
          <span className="text-theme-lime font-mono text-xs font-bold uppercase tracking-wider">
            Seja uma Empresa ou Instituição Parceira
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
            Quer investir em crédito de carbono, restauração ou geotecnologia?
          </h3>
          <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
            Sua organização pode apoiar diretamente o plantio de árvores nativas, a recuperação de nascentes ou patrocinar laboratórios de geoprocessamento em escolas rurais.
          </p>
        </div>

        <a
          href="mailto:contato@oreades.org.br?subject=Proposta de Parceria Institucional"
          className="bg-theme-lime hover:bg-emerald-400 text-black px-8 py-4 rounded-2xl font-extrabold text-sm transition-all shadow-lg flex items-center space-x-2 shrink-0 cursor-pointer"
        >
          <Mail className="w-4 h-4" />
          <span>Falar com Diretoria de Parcerias</span>
        </a>
      </div>

    </div>
  );
}

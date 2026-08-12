import React from "react";
import { Layers, Droplets, Sprout, Map, GraduationCap, ShieldAlert, ArrowRight, CheckCircle2 } from "lucide-react";

interface ProgramsProps {
  isEnglish: boolean;
}

export default function Programs({ isEnglish }: ProgramsProps) {
  const programs = [
    {
      id: "nascentes",
      title: "Programa Nascentes do Cerrado",
      titleEn: "Cerrado Springs Recovery Program",
      icon: Droplets,
      badge: "Hídrico & Restauração",
      desc: "Identificação, cercamento e regeneração florestal ativa e passiva de nascentes degradadas nas bacias dos rios Araguaia, Formoso e Verde em Goiás.",
      descEn: "Identification, fencing, and ecological restoration of degraded springs in the Araguaia, Formoso, and Verde river basins in Goiás.",
      impacts: [
        "Mais de 450 nascentes mapeadas e georreferenciadas",
        "180 km de cercas instaladas para proteção contra gado",
        "320.000 mudas nativas plantadas em áreas ciliares"
      ]
    },
    {
      id: "sementes",
      title: "Programa Sementes & Bioeconomia do Cerrado",
      titleEn: "Seeds & Cerrado Bioeconomy Program",
      icon: Sprout,
      badge: "Rede Comunitária",
      desc: "Estruturação de rede de coletores locais de sementes nativas, promovendo renda sustentável para famílias rurais e assentados da região.",
      descEn: "Community network of native seed collectors providing sustainable income for rural families and smallholders.",
      impacts: [
        "Mais de 45 famílias de coletores ativas e remuneradas",
        "Coleta de mais de 80 espécies nativas registradas",
        "Banco de germoplasma e laboratório de análise de sementes"
      ]
    },
    {
      id: "sig-comunitario",
      title: "Programa SIG & Geoprocessamento Comunitário",
      titleEn: "Community GIS & Geoprocessing Program",
      icon: Map,
      badge: "Geotecnologia",
      desc: "Disponibilização de dados de satélite, mapas de uso do solo e capacitação em ferramentas SIG gratuitas para produtores rurais e assentamentos.",
      descEn: "Providing satellite data, land use maps, and training in free GIS tools for rural producers and local settlements.",
      impacts: [
        "Capacitação técnica para mais de 300 agricultores rurais",
        "Elaboração de mapas de propriedade para o CAR sem custo",
        "Acompanhamento via sensoriamento remoto de queimadas"
      ]
    },
    {
      id: "geo-escolar",
      title: "Programa Geotecnologia nas Escolas",
      titleEn: "Geotechnology in Schools Program",
      icon: GraduationCap,
      badge: "Educação & Ciência",
      desc: "Instalação de laboratórios móbiles de mapas, GPS e drones em escolas públicas para ensinar geografia e ecologia na prática.",
      descEn: "Mobile labs with maps, GPS, and drones in public schools to teach geography and ecology in hands-on workshops.",
      impacts: [
        "Mais de 5.000 alunos impactados em Mineiros e região",
        "40 professores capacitados em geotecnologia aplicada",
        "Criação do Atlas Escolar Ambiental do Município"
      ]
    }
  ];

  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-theme-dark text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-emerald-900/40 shadow-xl">
        <div className="absolute left-0 bottom-0 w-80 h-80 bg-theme-lime/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-theme-lime/20 border border-theme-lime/30 px-3.5 py-1.5 rounded-full text-theme-lime text-xs font-mono font-bold uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>{isEnglish ? "Core Action Lines" : "Linhas de Ação Estratégicas"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white tracking-tight">
            {isEnglish ? "Environmental Programs" : "Programas Institucionais"}
          </h1>
          <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed">
            {isEnglish
              ? "Long-term initiative programs combining geospatial technology, active ecological restoration, community networks, and environmental education."
              : "Conheça os programas contínuos desenvolvidos pela Oréades para garantir a conservação do bioma Cerrado, proteção das águas e inclusão socioambiental."}
          </p>
        </div>
      </div>

      {/* Programs List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {programs.map((prog) => {
          const Icon = prog.icon;
          return (
            <div
              key={prog.id}
              className="bg-white border border-emerald-100 rounded-3xl p-8 space-y-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-theme-lime text-black rounded-2xl flex items-center justify-center font-bold shadow-md">
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className="bg-emerald-50 text-theme-forest border border-emerald-200 text-xs font-mono font-bold px-3 py-1 rounded-full uppercase">
                    {prog.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-zinc-900">
                    {isEnglish ? prog.titleEn : prog.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-sans mt-2">
                    {isEnglish ? prog.descEn : prog.desc}
                  </p>
                </div>

                <div className="pt-2 space-y-2">
                  <span className="text-xs font-bold text-zinc-800 uppercase tracking-wider font-mono block">
                    Principais Conquistas & Impactos:
                  </span>
                  <ul className="space-y-1.5">
                    {prog.impacts.map((imp, iIdx) => (
                      <li key={iIdx} className="text-xs text-zinc-700 flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                <span className="text-xs text-theme-forest font-bold font-sans">
                  Status: <strong className="text-emerald-700">Programa Ativo</strong>
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}

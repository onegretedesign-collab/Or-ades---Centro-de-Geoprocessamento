import React from "react";
import { Compass, ArrowRight, Layers, Shield, Sparkles, Sprout, Heart, Droplets, BookOpen, FileText } from "lucide-react";
import { PROJECTS, IMPACT_STATS, IMAGES } from "../data";

interface HomeProps {
  setCurrentTab: (tab: string) => void;
  isEnglish: boolean;
}

export default function Home({ setCurrentTab, isEnglish }: HomeProps) {
  return (
    <div className="pb-20 w-full">
      
      {/* 1. Full-Bleed Full-Screen Hero Section */}
      <section className="relative w-full min-h-[calc(100vh-80px)] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-theme-dark border-b border-emerald-950/40">
        {/* Background photo overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.heroBg}
            alt="Cerrado Reforestation"
            className="w-full h-full object-cover opacity-45 filter brightness-95 contrast-110 scale-105 transition-transform duration-1000 hover:scale-100"
            referrerPolicy="no-referrer"
          />
          {/* Gradients to merge seamlessly and ensure 100% legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-theme-dark via-theme-dark/70 to-theme-dark/40"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-theme-dark/60 via-transparent to-theme-dark/60"></div>
        </div>

        {/* Content layout */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 text-center space-y-8 py-20 sm:py-28">
          
          <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/20 px-5 py-2.5 rounded-full text-theme-lime text-xs sm:text-sm font-mono tracking-wide shadow-lg backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-theme-lime animate-pulse" />
            <span className="text-white font-semibold">
              {isEnglish 
                ? "25 Years of Technology for Cerrado Conservation" 
                : "25 Anos de Tecnologia pela Conservação do Cerrado"}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight text-white leading-tight max-w-4xl mx-auto drop-shadow-md">
            {isEnglish ? (
              <>
                Preserving the{" "}
                <span className="text-theme-lime">Cerrado Savannah</span>
                <br className="hidden sm:inline" />
                {" "}through Geotechnology
              </>
            ) : (
              <>
                Preservando as <span className="text-theme-lime">Nascentes e Florestas</span>
                <br className="hidden sm:inline" />
                {" "}com Geotecnologia
              </>
            )}
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-emerald-100/90 font-sans max-w-3xl mx-auto leading-relaxed drop-shadow-sm font-normal">
            {isEnglish
              ? "We use geographic intelligence, seed networks, and ecological restoration to protect rivers and connect forest fragments in southwestern Goiás, Brazil."
              : "Unimos sensoriamento remoto de ponta, engajamento comunitário e reflorestamento ativo para proteger os rios e recompor o bioma Cerrado na região de Mineiros-GO."}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-6">
            <button
              onClick={() => setCurrentTab("gis")}
              className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-theme-lime hover:bg-emerald-400 text-black px-9 py-4 sm:py-5 rounded-2xl font-extrabold font-sans text-base shadow-xl transition-all hover:scale-105 cursor-pointer"
            >
              <Layers className="w-5 h-5 text-black" />
              <span>{isEnglish ? "Explore Interactive Map" : "Mapa Interativo SIG"}</span>
            </button>
            <button
              onClick={() => setCurrentTab("projects")}
              className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-white/10 hover:bg-white/20 text-white border border-white/30 px-9 py-4 sm:py-5 rounded-2xl font-bold font-sans text-base backdrop-blur-md transition-all hover:scale-105 cursor-pointer"
            >
              <span>{isEnglish ? "Our Projects" : "Conhecer Projetos"}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Decorative Gradient Cue */}
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-theme-dark to-transparent pointer-events-none"></div>
      </section>

      {/* Main Page Body Sections (Constrained Container) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 py-16">
        
        {/* 1.5. Transparency Section */}
        <section className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl p-8 lg:p-10 border border-emerald-100 shadow-sm shadow-emerald-850/5 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          {/* Subtle design details */}
          <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-emerald-50 rounded-full opacity-60 pointer-events-none"></div>
          
          <div className="space-y-4 max-w-3xl relative z-10">
            <div className="inline-flex items-center space-x-2 bg-red-50 border border-red-100 px-3 py-1 rounded-full text-red-600 text-xs font-mono font-bold">
              <FileText className="w-3.5 h-3.5" />
              <span>{isEnglish ? "Public Governance & Compliance" : "Governança e Transparência Pública"}</span>
            </div>
            
            <h2 className="text-3xl font-bold font-serif text-theme-dark tracking-tight leading-tight">
              {isEnglish ? "Transparency Portal" : "Portal da Transparência"}
            </h2>
            
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-sans">
              {isEnglish 
                ? "Oréades Geoprocessing Center, in accordance with its administrative transparency policy, makes available its financial accounts and official documents that legitimize the NGO's actions."
                : "A Oréades Núcleo de Geoprocessamento, conforme sua política de transparência em sua administração, disponibiliza suas contas e documentos que legalizam a atuação da ONG."}
            </p>
          </div>

          <div className="shrink-0 w-full lg:w-auto relative z-10">
            <button
              onClick={() => setCurrentTab("transparency")}
              className="w-full lg:w-auto text-center bg-red-600 hover:bg-red-700 text-white hover:scale-105 active:scale-95 px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
            >
              {isEnglish ? "Access Transparency Documents" : "Acessar Documentos Oficiais"}
            </button>
          </div>
        </div>
      </section>

      {/* 2. Impact Dashboard (Stats) */}
      <section className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl p-8 lg:p-12 border border-emerald-100 shadow-sm shadow-emerald-850/5">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold font-serif text-theme-dark tracking-tight">
              {isEnglish ? "Our Environmental Impact" : "Nosso Impacto em Números"}
            </h2>
            <p className="text-zinc-500 text-sm mt-2">
              {isEnglish
                ? "Quantifiable results registered through our geographic database over two decades."
                : "Resultados auditados e registrados em nosso banco de dados geoespacial ao longo de duas décadas."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 text-center">
            {IMPACT_STATS.map((stat, idx) => (
              <div key={idx} className="space-y-2 p-5 sm:p-6 rounded-2xl bg-theme-bg border border-emerald-50/80">
                <span className="text-3xl sm:text-5xl font-black font-serif text-theme-forest block tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-bold font-sans text-theme-dark/70 block">
                  {isEnglish ? stat.labelEn : stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Competencies (O que fazemos) */}
      <section className="max-w-7xl mx-auto space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-theme-forest uppercase">
            {isEnglish ? "What We Do" : "Eixos de Atuação"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-theme-dark tracking-tight">
            {isEnglish ? "Integrated Tech and Ecology" : "Inovação Tecnológica à Serviço da Conservação"}
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
            {isEnglish
              ? "We work across four fundamental pillars to guarantee complete biophysical planning, restoration, and social mobilization in Brazil."
              : "Atuamos em quatro eixos fundamentais para garantir o planejamento do território, a recuperação ecológica e a mobilização das comunidades locais."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Layers className="w-8 h-8 text-theme-forest" />,
              title: "Geoprocessamento",
              titleEn: "Geoprocessing",
              desc: "Mapeamento temporal, sensoriamento remoto de alta resolução e inteligência cartográfica para proteção biológica.",
              descEn: "Temporal mapping, high-resolution remote sensing, and cartographic intelligence for biological protection."
            },
            {
              icon: <Sprout className="w-8 h-8 text-theme-forest" />,
              title: "Restauração Florestal",
              titleEn: "Forest Restoration",
              desc: "Coleta sustentável de sementes nativas e plantios de enriquecimento ecológico em APPs degradadas.",
              descEn: "Sustainable harvesting of native seeds and enrichment ecological plantings in degraded riparian areas."
            },
            {
              icon: <Droplets className="w-8 h-8 text-theme-forest" />,
              title: "Proteção de Recursos Hídricos",
              titleEn: "Water Spring Protection",
              desc: "Monitoramento e cercamento de nascentes de rios cruciais para o abastecimento público urbano e rural.",
              descEn: "Monitoring and fencing of critical headwaters supplying municipal and rural public systems."
            },
            {
              icon: <BookOpen className="w-8 h-8 text-theme-forest" />,
              title: "Educação Ambiental",
              titleEn: "Environmental Education",
              desc: "Capacitação escolar, engajamento prático de agricultores e fortalecimento da consciência regional.",
              descEn: "School workshops, farmer engagement, and strengthening regional environmental awareness."
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-emerald-100 hover:border-theme-lime transition-all duration-300 space-y-5 flex flex-col justify-between shadow-sm shadow-emerald-950/2">
              <div className="space-y-4">
                <div className="bg-emerald-50 w-14 h-14 rounded-2xl flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold font-serif text-theme-dark">
                  {isEnglish ? item.titleEn : item.title}
                </h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                  {isEnglish ? item.descEn : item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Banner Promo for AI Cerrado Assistant & GIS interactive */}
      <section className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-theme-forest p-8 sm:p-12 shadow-md flex flex-col lg:flex-row items-center justify-between gap-12 text-white">
          {/* Background circles */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full filter blur-3xl pointer-events-none"></div>
          
          <div className="space-y-6 max-w-2xl text-center lg:text-left z-10">
            <span className="text-xs font-bold font-mono bg-white/10 text-theme-lime px-3 py-1 rounded-lg border border-white/20 uppercase inline-block">
              {isEnglish ? "AI Interactive" : "Inovação Interativa"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white tracking-tight leading-tight">
              {isEnglish ? "Meet our AI assistant & GIS Sandbox!" : "Fale com o nosso Assistente Inteligente IA"}
            </h2>
            <p className="text-sm text-emerald-100/80 leading-relaxed font-sans">
              {isEnglish
                ? "Have specific questions about Cerrado ecological dynamics or the projects managed by Oréades? Chat with our smart bot trained on our geoprocessing documents."
                : "Tem dúvidas específicas sobre a ecologia do Cerrado, áreas prioritárias de restauração ou os projetos da Oréades? Fale em tempo real com o nosso assistente virtual treinado com base em nosso acervo técnico."}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => setCurrentTab("chat")}
                className="w-full sm:w-auto px-6 py-3 bg-theme-lime hover:bg-white hover:text-theme-forest text-white font-bold rounded-xl text-sm transition-all"
              >
                {isEnglish ? "Start AI Chat" : "Iniciar Conversa com IA"}
              </button>
              <button
                onClick={() => setCurrentTab("gis")}
                className="w-full sm:w-auto px-6 py-3 bg-white/10 hover:bg-white/25 text-white border border-white/20 font-bold rounded-xl text-sm transition-all"
              >
                {isEnglish ? "Use GIS Sandbox" : "Testar Camadas do Mapa"}
              </button>
              <button
                onClick={() => setCurrentTab("catalog")}
                className="w-full sm:w-auto px-6 py-3 bg-theme-lime text-black font-extrabold rounded-xl text-sm transition-all hover:bg-emerald-400 shadow-md"
              >
                {isEnglish ? "Digital Catalog" : "Catálogo Digital"}
              </button>
            </div>
          </div>

          {/* Interactive Graphic Representation */}
          <div className="relative w-64 h-64 shrink-0 flex items-center justify-center bg-white/5 rounded-full border border-white/10 shadow-inner z-10">
            <div className="absolute inset-4 rounded-full border border-dashed border-theme-lime/40 animate-[spin_60s_linear_infinite]"></div>
            <div className="absolute inset-10 rounded-full border border-white/10 animate-[pulse_3s_infinite]"></div>
            <div className="bg-theme-lime p-5 rounded-full shadow-lg">
              <Compass className="w-16 h-16 text-white animate-[spin_10s_ease-in-out_infinite]" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Highlighted Project Card */}
      <section className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold font-mono text-theme-forest uppercase block tracking-wider mb-2">
              {isEnglish ? "Featured Initatives" : "Ações em Destaque"}
            </span>
            <h2 className="text-3xl font-bold font-serif text-theme-dark tracking-tight">
              {isEnglish ? "Restoration in Action" : "Projetos de Maior Impacto"}
            </h2>
          </div>
          <button
            onClick={() => setCurrentTab("projects")}
            className="text-theme-forest font-bold text-sm hover:text-theme-lime flex items-center space-x-1 hover:underline"
          >
            <span>{isEnglish ? "View all projects" : "Ver todos os projetos"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.slice(0, 2).map((project) => (
            <div
              key={project.id}
              onClick={() => setCurrentTab("projects")}
              className="group bg-white rounded-3xl overflow-hidden border border-emerald-100 hover:border-theme-lime transition-all duration-300 cursor-pointer shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden bg-zinc-100">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-theme-dark text-[10px] font-bold font-mono tracking-wider px-3 py-1 rounded-lg uppercase text-theme-lime">
                    {project.year}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold font-serif text-theme-dark group-hover:text-theme-lime transition-colors">
                    {isEnglish ? project.titleEn : project.title}
                  </h3>
                  <p className="text-xs text-zinc-600 leading-relaxed font-sans line-clamp-3">
                    {isEnglish ? project.descriptionEn : project.description}
                  </p>
                </div>
              </div>

              {/* Mini Stats box */}
              <div className="px-6 pb-6 pt-4 border-t border-emerald-50/80 grid grid-cols-2 gap-4 bg-emerald-50/20">
                {project.stats.slice(0, 2).map((st, i) => (
                  <div key={i} className="text-xs">
                    <span className="text-zinc-500 block font-medium">{st.label}</span>
                    <span className="text-sm font-bold text-theme-forest font-mono mt-0.5 inline-block">{st.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Call to Support */}
      <section className="max-w-7xl mx-auto text-center bg-white border border-emerald-100 rounded-3xl p-8 sm:p-16 space-y-6 relative overflow-hidden shadow-sm">
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-theme-lime/5 rounded-full filter blur-2xl pointer-events-none"></div>
        <div className="max-w-2xl mx-auto space-y-6">
          <Heart className="w-12 h-12 text-theme-lime mx-auto animate-pulse" />
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-theme-dark tracking-tight">
            {isEnglish ? "Support Oréades Mission" : "Faça Parte Dessa Missão"}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-sans">
            {isEnglish
              ? "Every seed collected, spring fenced, and tree planted protects the future of Brazilian water basins and biodiversity. Join as a partner, sponsor, or direct donor."
              : "Cada semente coletada, nascente cercada e muda plantada ajuda a proteger o futuro dos rios e do clima brasileiro. Apoie financeiramente ou envolva sua empresa em nossas ações de compensação de carbono."}
          </p>
          <button
            onClick={() => setCurrentTab("donate")}
            className="bg-theme-lime hover:bg-theme-forest text-white font-bold px-8 py-3.5 rounded-xl transition-all font-sans inline-flex items-center space-x-2 shadow-sm hover:scale-105"
          >
            <span>{isEnglish ? "Become a Supporter" : "Apoiar a Oréades"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      </div>

    </div>
  );
}

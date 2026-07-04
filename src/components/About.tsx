import React, { useState } from "react";
import { 
  Shield, 
  Target, 
  Eye, 
  Award, 
  Heart, 
  Mail, 
  Calendar, 
  Compass,
  X,
  Copy,
  Check,
  Quote,
  ExternalLink,
  Sparkles,
  ArrowRight,
  BookOpen
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { TEAM } from "../data";

interface AboutProps {
  isEnglish: boolean;
}

const MEMBER_EXTRAS: Record<string, {
  category: "leadership" | "technical" | "both";
  specialties: string[];
  specialtiesEn: string[];
  quote: string;
  quoteEn: string;
  linkedin?: string;
  stat: { value: string; label: string; labelEn: string };
  funFact: string;
  funFactEn: string;
}> = {
  "Dr. Renato de Faria": {
    category: "both",
    specialties: ["SIG & Geoprocessamento", "Engenharia Florestal", "Mapeamento Multicritério", "Planejamento Territorial"],
    specialtiesEn: ["GIS & Geoprocessing", "Forestry Engineering", "Multi-criteria Mapping", "Territorial Planning"],
    quote: "A geotecnologia é os olhos que nos permitem planejar onde a floresta voltará a viver.",
    quoteEn: "Geotechnology is the eyes that allow us to plan where the forest will live again.",
    stat: { value: "25+ anos", label: "Estudos de Campo", labelEn: "Field Studies" },
    funFact: "Pioneiro no uso de imagens de radar para mapeamento ambiental no Sudoeste de Goiás.",
    funFactEn: "Pioneer in using radar satellite imagery for environmental mapping in Southwestern Goiás."
  },
  "Dra. Fernanda Souza": {
    category: "technical",
    specialties: ["Botânica Tropical", "Restauração Florestal", "Sementes Nativas", "Germinação & Dormência"],
    specialtiesEn: ["Tropical Botany", "Forest Restoration", "Native Seeds", "Germination & Dormancy"],
    quote: "Cada semente do Cerrado carrega consigo o código da resistência e da regeneração.",
    quoteEn: "Every Cerrado seed carries within it the code of resistance and regeneration.",
    stat: { value: "500k+", label: "Mudas Plantadas", labelEn: "Seedlings Planted" },
    funFact: "Catalogou mais de 120 espécies florestais nativas viáveis para restauração ecológica de APPs.",
    funFactEn: "Cataloged over 120 native forest species viable for ecological restoration of preservation areas."
  },
  "Carlos Eduardo Santos": {
    category: "technical",
    specialties: ["Sensoriamento Remoto", "Satélites & Radar", "Bancos de Dados Espaciais", "Algoritmos SIG"],
    specialtiesEn: ["Remote Sensing", "Satellites & Radar", "Spatial Databases", "GIS Algorithms"],
    quote: "Do espaço ao solo, monitoramos as bacias para garantir que cada gota d'água conte.",
    quoteEn: "From space to soil, we monitor the basins to ensure every drop of water counts.",
    stat: { value: "15.000 ha", label: "Área de Corredores", labelEn: "Corridor Area Mapped" },
    funFact: "Desenvolveu o modelo automatizado de priorização de nascentes degradadas adotado na bacia do Jacuba.",
    funFactEn: "Developed the automated mapping model for prioritizing degraded springs used in the Jacuba basin."
  },
  "Mariana Lima, M.Sc.": {
    category: "both",
    specialties: ["Pedagogia", "Educação do Campo", "Mobilização Comunitária", "Trilhas Guiadas"],
    specialtiesEn: ["Pedagogy", "Rural Education", "Community Mobilization", "Guided Eco-Trails"],
    quote: "Conectar as pessoas com a terra é a única forma de garantir um Cerrado para amanhã.",
    quoteEn: "Connecting people with the land is the only way to ensure a Cerrado for tomorrow.",
    stat: { value: "12.000+", label: "Alunos Atendidos", labelEn: "Students Engaged" },
    funFact: "Coordenou mais de 150 expedições pedagógicas com crianças e jovens no Parque Nacional das Emas.",
    funFactEn: "Coordinated over 150 educational field trips with children in the Emas National Park."
  }
};

export default function About({ isEnglish }: AboutProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | "leadership" | "technical">("all");
  const [selectedMember, setSelectedMember] = useState<typeof TEAM[0] | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const historyEvents = [
    {
      year: "2001",
      title: "Fundação da Oréades",
      titleEn: "Founding of Oréades",
      desc: "Um grupo de cientistas, engenheiros florestais e geógrafos liderado pelo Dr. Renato de Faria se une em Mineiros-GO com a visão de criar uma entidade técnica para estudar o Cerrado.",
      descEn: "A group of scientists, forestry engineers, and geographers led by Dr. Renato de Faria unites in Mineiros-GO with the vision to create a technical entity to study the Cerrado."
    },
    {
      year: "2004",
      title: "Qualificação como OSCIP",
      titleEn: "OSCIP Qualification",
      desc: "Reconhecimento oficial pelo Ministério da Justiça como Organização da Sociedade Civil de Interesse Público, formalizando parcerias federais e estaduais.",
      descEn: "Official recognition by the Ministry of Justice as a Civil Society Organization of Public Interest, formalizing federal and state partnerships."
    },
    {
      year: "2012",
      title: "Lançamento do Corredor Ecológico",
      titleEn: "Ecological Corridor Launch",
      desc: "Início dos estudos georreferenciados para conectar o Parque Nacional das Emas com as matas da bacia do rio Taquari, engajando grandes produtores de grãos.",
      descEn: "Initiation of georeferenced studies to connect Emas National Park with the forests of the Taquari river basin, engaging major grain farmers."
    },
    {
      year: "2018",
      title: "Rede 'Semeando o Cerrado'",
      titleEn: "'Seeding Cerrado' Network",
      desc: "Criação da primeira rede de coletores tradicionais de sementes, integrando geração de renda para assentamentos rurais com conservação florestal.",
      descEn: "Creation of the first traditional seed collector network, integration of income generation for rural settlements with forest conservation."
    },
    {
      year: "2025",
      title: "Meio Milhão de Árvores",
      titleEn: "Half a Million Trees",
      desc: "Alcance da marca de 500.000 mudas plantadas e georreferenciadas na bacia do rio Jacuba e bacias vizinhas no Sudoeste Goiano.",
      descEn: "Reaching the milestone of 500,000 planted and georeferenced seedlings in the Jacuba River basin and neighboring basins in Southwest Goiás."
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. Header Intro */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold font-mono tracking-widest text-theme-forest uppercase">
          {isEnglish ? "Who We Are" : "Institucional"}
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold font-serif text-theme-dark tracking-tight">
          {isEnglish ? "Our Story & Purpose" : "Nossa História e Propósito"}
        </h1>
        <p className="text-zinc-600 text-sm sm:text-base leading-relaxed font-sans">
          {isEnglish
            ? "For over two decades, Oréades has built bridge technologies connecting remote sensing with actual grassroots restoration."
            : "Desde 2001, a Oréades desenvolve metodologias inovadoras e atua em campo para manter o Cerrado de pé, protegendo a biodiversidade e os recursos hídricos."}
        </p>
      </section>

      {/* 2. Mission, Vision, Values Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Mission */}
          <div className="bg-white p-8 rounded-3xl border border-emerald-100 shadow-sm space-y-4">
            <div className="bg-emerald-50 w-12 h-12 rounded-2xl flex items-center justify-center text-theme-forest">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-theme-dark font-serif">
              {isEnglish ? "Mission" : "Missão"}
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed font-sans">
              {isEnglish
                ? "To conserve the Cerrado biome through geotechnology, forest restoration, and social mobilization, fostering regional sustainable development."
                : "Conservar o Cerrado e outros biomas brasileiros por meio de inteligência geográfica, restauração ecológica e educação ambiental, aliando conservação à geração de renda."}
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white p-8 rounded-3xl border border-emerald-100 shadow-sm space-y-4">
            <div className="bg-emerald-50 w-12 h-12 rounded-2xl flex items-center justify-center text-theme-forest">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-theme-dark font-serif">
              {isEnglish ? "Vision" : "Visão"}
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed font-sans">
              {isEnglish
                ? "To be a national standard-bearer in geotechnology applied to environmental conservation and biological connectivity."
                : "Ser referência em geotecnologias aplicadas ao planejamento territorial sustentável, conservação e recomposição florestal no Brasil."}
            </p>
          </div>

          {/* Values */}
          <div className="bg-white p-8 rounded-3xl border border-emerald-100 shadow-sm space-y-4">
            <div className="bg-emerald-50 w-12 h-12 rounded-2xl flex items-center justify-center text-theme-forest">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-theme-dark font-serif">
              {isEnglish ? "Values" : "Valores"}
            </h3>
            <p className="text-xs text-zinc-500 leading-relaxed font-sans">
              {isEnglish
                ? "Scientific rigor, institutional transparency, socio-environmental ethics, community respect, and technological innovation."
                : "Ética socioambiental, rigor científico, transparência institucional, cooperação participativa e constante inovação tecnológica."}
            </p>
          </div>

        </div>
      </section>

      {/* 3. Timeline / History */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-theme-dark tracking-tight">
            {isEnglish ? "Our Journey" : "Linha do Tempo"}
          </h2>
          <p className="text-xs text-zinc-500 mt-2">
            {isEnglish ? "Key milestones in our history" : "Principais marcos da nossa trajetória"}
          </p>
        </div>

        <div className="relative border-l border-emerald-100 ml-4 space-y-12">
          {historyEvents.map((evt, idx) => (
            <div key={idx} className="relative pl-8 group">
              {/* Dot indicator */}
              <div className="absolute -left-3 top-1 w-6 h-6 bg-white border-2 border-theme-lime rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-2 h-2 bg-theme-lime rounded-full"></div>
              </div>
              <div className="space-y-1.5 font-sans bg-white border border-emerald-50 p-6 rounded-2xl shadow-sm">
                <span className="text-sm font-bold font-mono text-theme-forest">
                  {evt.year}
                </span>
                <h3 className="text-lg font-bold text-theme-dark font-serif">
                  {isEnglish ? evt.titleEn : evt.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                  {isEnglish ? evt.descEn : evt.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Team / Board */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-[10px] font-bold font-mono uppercase tracking-widest text-theme-forest bg-emerald-50 px-3 py-1 rounded-full">
            {isEnglish ? "Human Capital" : "Capital Humano"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-theme-dark tracking-tight">
            {isEnglish ? "Meet our team" : "Corpo Técnico e Diretoria"}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 font-sans leading-relaxed">
            {isEnglish
              ? "A specialized team of engineers, biologists, and geographers dedicated to defending the Cerrado savannah."
              : "Profissionais especializados de engenharia, biologia, pedagogia e geografia focados no planejamento do território e conservação biológica."}
          </p>
        </div>

        {/* Categories Tab Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 bg-emerald-50/50 p-1.5 rounded-2xl max-w-lg mx-auto border border-emerald-100/60 font-sans">
          {(["all", "leadership", "technical"] as const).map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`relative px-4 py-2 text-xs font-semibold rounded-xl transition-colors duration-200 cursor-pointer ${
                  isActive ? "text-white" : "text-zinc-600 hover:text-theme-dark"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTeamFilterBg"
                    className="absolute inset-0 bg-theme-forest rounded-xl -z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">
                  {filter === "all"
                    ? (isEnglish ? "All Members" : "Todos os Membros")
                    : filter === "leadership"
                    ? (isEnglish ? "Board" : "Diretoria")
                    : (isEnglish ? "Technical Staff" : "Corpo Técnico")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Staggered Cards Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-4"
        >
          <AnimatePresence mode="popLayout">
            {TEAM.filter(member => {
              const extra = MEMBER_EXTRAS[member.name];
              if (!extra) return true;
              if (activeFilter === "all") return true;
              if (activeFilter === "leadership") return extra.category === "leadership" || extra.category === "both";
              if (activeFilter === "technical") return extra.category === "technical" || extra.category === "both";
              return true;
            }).map((member) => {
              const extra = MEMBER_EXTRAS[member.name];
              return (
                <motion.div
                  layout
                  key={member.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  onClick={() => setSelectedMember(member)}
                  className="group bg-white border border-emerald-100/85 rounded-3xl p-6 flex flex-col justify-between text-center cursor-pointer relative overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 hover:border-theme-lime/60 min-h-[420px]"
                >
                  <div className="space-y-4">
                    {/* Visual accent top line */}
                    <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-theme-forest/20 via-theme-lime/40 to-theme-forest/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Circle Photo */}
                    <div className="relative w-28 h-28 mx-auto rounded-full overflow-hidden bg-zinc-50 border-2 border-emerald-50 group-hover:border-theme-lime transition-all duration-300 shadow-inner">
                      <img
                        src={member.imageUrl}
                        alt={member.name}
                        className="w-full h-full object-cover filter brightness-95 scale-100 group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    
                    {/* Text */}
                    <div className="space-y-1">
                      <h4 className="font-bold text-theme-dark text-lg font-serif tracking-tight leading-tight group-hover:text-theme-forest transition-colors duration-200">{member.name}</h4>
                      <span className="text-[11px] font-bold font-mono text-theme-forest block uppercase tracking-wider">
                        {isEnglish ? member.roleEn : member.role}
                      </span>
                    </div>

                    {/* Compact Specialties (top 2) */}
                    {extra && (
                      <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                        {(isEnglish ? extra.specialtiesEn : extra.specialties).slice(0, 2).map((spec, sidx) => (
                          <span key={sidx} className="text-[9.5px] font-semibold bg-emerald-50 text-theme-forest px-2 py-0.5 rounded-full border border-emerald-100/40">
                            {spec}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Bio Snippet */}
                    <p className="text-xs text-zinc-500 leading-relaxed font-sans line-clamp-3">
                      {isEnglish ? member.bioEn : member.bio}
                    </p>
                  </div>

                  {/* Footer Interactive Hint */}
                  <div className="pt-4 mt-4 border-t border-emerald-50/50 flex items-center justify-center text-xs font-semibold text-theme-forest font-sans group-hover:text-theme-lime transition-colors">
                    <span className="mr-1.5">{isEnglish ? "View Profile" : "Conhecer Trajetória"}</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Profile Modal Overlay */}
        <AnimatePresence>
          {selectedMember && (() => {
            const extra = MEMBER_EXTRAS[selectedMember.name];
            return (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-theme-dark/65 backdrop-blur-md"
                onClick={() => setSelectedMember(null)}
              >
                {/* Modal Container */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: 20 }}
                  transition={{ type: "spring", damping: 25, stiffness: 180 }}
                  className="bg-white rounded-3xl shadow-xl border border-emerald-100 max-w-4xl w-full overflow-hidden max-h-[90vh] flex flex-col relative"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Close button */}
                  <button
                    onClick={() => setSelectedMember(null)}
                    className="absolute top-5 right-5 p-2 rounded-full bg-zinc-50 hover:bg-rose-50 hover:text-rose-600 text-zinc-500 transition-colors z-10 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Content (Scrollable) */}
                  <div className="overflow-y-auto p-6 sm:p-10">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
                      
                      {/* Left Column: Media & Actions */}
                      <div className="md:col-span-5 flex flex-col items-center text-center space-y-6">
                        
                        {/* High-res squircle photo */}
                        <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden shadow-md border-4 border-emerald-50">
                          <img
                            src={selectedMember.imageUrl}
                            alt={selectedMember.name}
                            className="w-full h-full object-cover filter brightness-95"
                            referrerPolicy="no-referrer"
                          />
                          
                          {/* Floating Stat Badge */}
                          {extra && (
                            <div className="absolute bottom-3 right-3 bg-theme-lime text-theme-forest text-[11px] font-bold font-sans px-3 py-1.5 rounded-2xl shadow-md border border-white flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5 animate-pulse text-theme-forest" />
                              <span>{isEnglish ? extra.stat.value : extra.stat.value}</span>
                            </div>
                          )}
                        </div>

                        {/* Impact Stat Title */}
                        {extra && (
                          <div className="bg-emerald-50/50 border border-emerald-100/50 rounded-2xl px-4 py-2 w-full max-w-xs">
                            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-theme-forest block">
                              {isEnglish ? "Impact Metric" : "Métrica de Impacto"}
                            </span>
                            <span className="text-sm font-bold text-zinc-800">
                              {isEnglish ? extra.stat.labelEn : extra.stat.label}
                            </span>
                          </div>
                        )}

                        {/* Contact details & buttons */}
                        {selectedMember.email && (
                          <div className="space-y-2.5 w-full max-w-xs pt-2">
                            <div className="flex items-center justify-center gap-1.5 text-zinc-500 text-xs font-mono">
                              <Mail className="w-3.5 h-3.5 text-theme-forest" />
                              <span className="truncate">{selectedMember.email}</span>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <a
                                href={`mailto:${selectedMember.email}`}
                                className="inline-flex items-center justify-center gap-1.5 bg-theme-forest hover:bg-theme-lime text-white hover:text-theme-forest text-xs font-bold py-2.5 px-3 rounded-xl transition-all shadow-sm"
                              >
                                <Mail className="w-3.5 h-3.5" />
                                <span>{isEnglish ? "Write Email" : "Escrever"}</span>
                              </a>
                              <button
                                onClick={() => copyToClipboard(selectedMember.email!)}
                                className={`inline-flex items-center justify-center gap-1.5 text-xs font-bold py-2.5 px-3 rounded-xl transition-all border shadow-sm cursor-pointer ${
                                  isCopied
                                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                                    : "bg-white hover:bg-zinc-50 border-zinc-200 text-zinc-700"
                                }`}
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                    <span>{isEnglish ? "Copied!" : "Copiado!"}</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{isEnglish ? "Copy Email" : "Copiar"}</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Right Column: Bio & Specialties */}
                      <div className="md:col-span-7 space-y-6 flex flex-col justify-between">
                        <div className="space-y-4">
                          {/* Title & Role */}
                          <div className="space-y-1">
                            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-theme-dark">{selectedMember.name}</h3>
                            <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-theme-forest px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-sans">
                              <span>{isEnglish ? selectedMember.roleEn : selectedMember.role}</span>
                            </div>
                          </div>

                          {/* Philosophy / Quote */}
                          {extra && (
                            <div className="relative pl-8 pr-4 py-3 bg-zinc-50 rounded-2xl border-l-4 border-theme-lime italic text-zinc-600 text-sm font-serif leading-relaxed">
                              <Quote className="absolute -left-1.5 -top-1.5 w-6 h-6 text-theme-lime/40 rotate-180" />
                              <p>"{isEnglish ? extra.quoteEn : extra.quote}"</p>
                            </div>
                          )}

                          {/* Full biography description */}
                          <div className="space-y-2">
                            <h4 className="text-xs font-bold font-sans uppercase tracking-wider text-zinc-400">
                              {isEnglish ? "Professional Path" : "Trajetória Profissional"}
                            </h4>
                            <p className="text-sm text-zinc-600 leading-relaxed font-sans">
                              {isEnglish ? selectedMember.bioEn : selectedMember.bio}
                            </p>
                          </div>

                          {/* Specialties */}
                          {extra && (
                            <div className="space-y-2">
                              <h4 className="text-xs font-bold font-sans uppercase tracking-wider text-zinc-400">
                                {isEnglish ? "Areas of Expertise" : "Especialidades Técnicas"}
                              </h4>
                              <div className="flex flex-wrap gap-1.5">
                                {(isEnglish ? extra.specialtiesEn : extra.specialties).map((spec, sidx) => (
                                  <span key={sidx} className="text-[11px] font-semibold bg-emerald-50/70 border border-emerald-100/60 text-theme-forest px-3 py-1 rounded-xl">
                                    {spec}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Fun fact box */}
                        {extra && (
                          <div className="bg-amber-50/45 border border-amber-100/60 rounded-2xl p-4 flex items-start gap-3 mt-4">
                            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                              <Sparkles className="w-4 h-4 animate-bounce" />
                            </div>
                            <div className="space-y-1">
                              <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-amber-700 block">
                                {isEnglish ? "Did you know?" : "Você sabia?"}
                              </span>
                              <p className="text-xs text-zinc-600 font-sans leading-relaxed">
                                {isEnglish ? extra.funFactEn : extra.funFact}
                              </p>
                            </div>
                          </div>
                        )}

                      </div>

                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </section>

    </div>
  );
}

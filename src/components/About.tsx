import React from "react";
import { Shield, Target, Eye, Award, Heart, Mail, Calendar, Compass } from "lucide-react";
import { TEAM } from "../data";

interface AboutProps {
  isEnglish: boolean;
}

export default function About({ isEnglish }: AboutProps) {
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
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-theme-dark tracking-tight">
            {isEnglish ? "Meet our team" : "Corpo Técnico e Diretoria"}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 font-sans leading-relaxed">
            {isEnglish
              ? "A specialized team of engineers, biologists, and geographers dedicated to defending the Cerrado savannah."
              : "Profissionais especializados de engenharia, biologia, pedagogia e geografia focados no planejamento do território e conservação biológica."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM.map((member, idx) => (
            <div key={idx} className="bg-white border border-emerald-100 rounded-3xl p-6 text-center space-y-4 hover:border-theme-lime transition-colors shadow-sm">
              <div className="relative w-28 h-28 mx-auto rounded-2xl overflow-hidden bg-zinc-50">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="w-full h-full object-cover filter brightness-95"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-theme-dark text-base font-serif">{member.name}</h4>
                <span className="text-[11px] font-bold font-mono text-theme-forest block uppercase">
                  {isEnglish ? member.roleEn : member.role}
                </span>
              </div>
              <p className="text-[11.5px] text-zinc-500 leading-relaxed font-sans text-center">
                {isEnglish ? member.bioEn : member.bio}
              </p>
              {member.email && (
                <div className="pt-3 border-t border-emerald-50 flex items-center justify-center space-x-1 text-xs text-zinc-400">
                  <Mail className="w-3.5 h-3.5 text-theme-forest shrink-0" />
                  <a href={`mailto:${member.email}`} className="text-theme-forest hover:text-theme-lime font-mono text-[10.5px] truncate">
                    {member.email}
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

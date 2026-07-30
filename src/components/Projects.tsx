import React, { useState } from "react";
import { Check, Filter, Calendar, Award, Sparkles, MapPin, Eye } from "lucide-react";
import { PROJECTS } from "../data";
import InteractiveActionMap from "./InteractiveActionMap";

interface ProjectsProps {
  isEnglish: boolean;
}

export default function Projects({ isEnglish }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const categories = [
    { id: "all", label: "Todos", labelEn: "All" },
    { id: "reforestation", label: "Reflorestamento", labelEn: "Reforestation" },
    { id: "gis", label: "Geoprocessamento", labelEn: "Geoprocessing" },
    { id: "education", label: "Educação Ambiental", labelEn: "Education" },
    { id: "planning", label: "Planejamento", labelEn: "Planning" }
  ];

  const filteredProjects = activeFilter === "all"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <div className="space-y-16 pb-20">
      
      {/* Page Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold font-mono tracking-widest text-theme-forest uppercase">
          {isEnglish ? "What We Do" : "Ações em Campo"}
        </span>
        <h1 className="text-4xl font-bold font-serif text-theme-dark tracking-tight">
          {isEnglish ? "Our Active Projects" : "Projetos e Programas"}
        </h1>
        <p className="text-zinc-600 text-sm sm:text-base leading-relaxed font-sans">
          {isEnglish
            ? "We design and execute environmental initiatives utilizing custom cartography and community mobilization."
            : "Desenvolvemos iniciativas robustas que unem a precisão dos satélites ao trabalho prático com proprietários de terras e coletores de sementes."}
        </p>
      </section>

      {/* Featured Interactive Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <InteractiveActionMap isEnglish={isEnglish} />
      </section>

      {/* Filter Category Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveFilter(cat.id)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all font-sans flex items-center space-x-1.5 ${
              activeFilter === cat.id
                ? "bg-theme-lime text-white shadow-md scale-105"
                : "bg-white border border-emerald-100 text-zinc-500 hover:text-theme-dark hover:border-emerald-200"
            }`}
          >
            {activeFilter === cat.id && <Filter className="w-4 h-4" />}
            <span>{isEnglish ? cat.labelEn : cat.label}</span>
          </button>
        ))}
      </section>

      {/* Projects Catalog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {filteredProjects.map((p, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={p.id}
                className={`flex flex-col lg:flex-row gap-10 lg:items-center bg-white p-6 sm:p-8 rounded-3xl border border-emerald-100 shadow-sm ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Photo frame */}
                <div className="w-full lg:w-1/2 aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-50 shadow-sm shrink-0 border border-emerald-50">
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="w-full h-full object-cover filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Information contents */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2.5">
                      <span className="text-[10px] font-bold font-mono tracking-wider bg-emerald-50 text-theme-forest px-2.5 py-1 rounded-lg border border-emerald-100 uppercase">
                        {isEnglish ? categories.find(c => c.id === p.category)?.labelEn : categories.find(c => c.id === p.category)?.label}
                      </span>
                      <span className="text-zinc-500 text-xs font-semibold flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1 text-theme-forest" />
                        {p.year}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold font-serif text-theme-dark tracking-tight">
                      {isEnglish ? p.titleEn : p.title}
                    </h2>
                  </div>

                  <p className="text-sm text-zinc-600 leading-relaxed font-sans">
                    {isEnglish ? p.longDescriptionEn : p.longDescription}
                  </p>

                  {/* Impact statement banner */}
                  <div className="bg-emerald-50/20 p-4.5 rounded-2xl border border-emerald-100 flex items-start space-x-3">
                    <Award className="w-5 h-5 text-theme-lime shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-theme-dark font-serif block mb-0.5">
                        {isEnglish ? "Social & Ecological Benefit" : "Benefício e Impacto Direto"}
                      </span>
                      <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                        {isEnglish ? p.impactEn : p.impact}
                      </p>
                    </div>
                  </div>

                  {/* Highlight indicators row */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-emerald-50">
                    {p.stats.map((st, i) => (
                      <div key={i} className="space-y-1">
                        <span className="text-zinc-400 text-[10px] uppercase font-sans tracking-wide block">{st.label}</span>
                        <span className="text-base font-bold text-theme-forest font-mono block">{st.value}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            );
          })}

          {filteredProjects.length === 0 && (
            <div className="text-center py-16 text-zinc-500 font-sans">
              {isEnglish ? "No projects found in this category." : "Nenhum projeto encontrado nesta categoria."}
            </div>
          )}
        </div>
      </section>

    </div>
  );
}

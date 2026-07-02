import React, { useState } from "react";
import { Heart, Sprout, ShieldCheck, HelpCircle, ArrowRight, DollarSign, Award, Users, Droplets } from "lucide-react";

interface DonateProps {
  isEnglish: boolean;
}

export default function Donate({ isEnglish }: DonateProps) {
  const [donationValue, setDonationValue] = useState<number>(150);

  // Dynamic calculations based on sliding range
  const calculateImpact = (val: number) => {
    return {
      trees: Math.floor(val / 10),
      seeds: (val * 0.15).toFixed(1),
      springs: Math.floor(val / 150),
      education: Math.floor(val / 20)
    };
  };

  const impact = calculateImpact(donationValue);

  return (
    <div className="space-y-20 pb-20">
      
      {/* Page Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold font-mono tracking-widest text-theme-forest uppercase">
          {isEnglish ? "Support the Cerrado" : "Faça Sua Parte"}
        </span>
        <h1 className="text-4xl font-bold font-serif text-theme-dark tracking-tight">
          {isEnglish ? "Invest in Natural Heritage" : "Apoie o Centro de Geoprocessamento"}
        </h1>
        <p className="text-zinc-600 text-sm sm:text-base leading-relaxed font-sans">
          {isEnglish
            ? "Your contribution is directly transformed into seed collection networks, GPS mapping, and native reforestation."
            : "Sua contribuição financeira é revertida integralmente em fomento para coletores tradicionais, reflorestamento e proteção de mananciais."}
        </p>
      </section>

      {/* Interactive Carbon & Ecology Impact Calculator */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-emerald-100 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
          
          <div className="text-center space-y-2">
            <h3 className="text-xl font-bold font-serif text-theme-dark">
              {isEnglish ? "Interactive Ecological Impact Calculator" : "Simulador de Impacto Socioambiental"}
            </h3>
            <p className="text-xs text-zinc-500 font-sans">
              {isEnglish
                ? "Drag the slider to choose your monthly contribution and see your real ecological benefits mapped."
                : "Arraste o controle para escolher um valor e veja o impacto estimado correspondente em campo."}
            </p>
          </div>

          {/* Slider input container */}
          <div className="space-y-4 bg-emerald-50/20 p-6 rounded-2xl border border-emerald-100/50 text-center">
            <span className="text-xs text-theme-forest font-bold block uppercase tracking-wider font-mono">
              {isEnglish ? "Donation Value" : "Valor do Apoio"}
            </span>
            <div className="flex items-center justify-center space-x-2 text-3xl sm:text-5xl font-black font-mono text-theme-forest">
              <span className="text-2xl sm:text-3xl text-theme-lime font-bold">R$</span>
              <span>{donationValue}</span>
            </div>
            
            <input
              type="range"
              min="20"
              max="2000"
              step="10"
              value={donationValue}
              onChange={(e) => setDonationValue(Number(e.target.value))}
              className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-theme-lime"
            />
            <div className="flex justify-between text-[11px] font-mono text-zinc-400">
              <span>R$ 20</span>
              <span>R$ 1.000</span>
              <span>R$ 2.000</span>
            </div>
          </div>

          {/* Dynamic Metrics grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Metric 1: Trees */}
            <div className="bg-white border border-emerald-100/80 p-4 rounded-2xl text-center space-y-2 shadow-sm">
              <Sprout className="w-6 h-6 text-theme-forest mx-auto" />
              <span className="text-2xl font-black font-mono text-theme-dark block">{impact.trees}</span>
              <span className="text-[10px] text-zinc-500 block uppercase font-sans tracking-wide">
                {isEnglish ? "Trees Planted" : "Árvores Plantadas"}
              </span>
            </div>

            {/* Metric 2: Seeds */}
            <div className="bg-white border border-emerald-100/80 p-4 rounded-2xl text-center space-y-2 shadow-sm">
              <Award className="w-6 h-6 text-theme-lime mx-auto" />
              <span className="text-2xl font-black font-mono text-theme-dark block">{impact.seeds} kg</span>
              <span className="text-[10px] text-zinc-500 block uppercase font-sans tracking-wide">
                {isEnglish ? "Seeds Harvested" : "Sementes Coletadas"}
              </span>
            </div>

            {/* Metric 3: Water springs */}
            <div className="bg-white border border-emerald-100/80 p-4 rounded-2xl text-center space-y-2 shadow-sm">
              <Droplets className="w-6 h-6 text-theme-forest mx-auto" />
              <span className="text-2xl font-black font-mono text-theme-dark block">
                {impact.springs > 0 ? `${impact.springs}` : "Parcial"}
              </span>
              <span className="text-[10px] text-zinc-500 block uppercase font-sans tracking-wide">
                {isEnglish ? "Springs Protected" : "Nascentes Protegidas"}
              </span>
            </div>

            {/* Metric 4: Education */}
            <div className="bg-white border border-emerald-100/80 p-4 rounded-2xl text-center space-y-2 shadow-sm">
              <Users className="w-6 h-6 text-theme-lime mx-auto" />
              <span className="text-2xl font-black font-mono text-theme-dark block">{impact.education}</span>
              <span className="text-[10px] text-zinc-500 block uppercase font-sans tracking-wide">
                {isEnglish ? "Students Trained" : "Alunos Atendidos"}
              </span>
            </div>

          </div>

          {/* Secure Transfer & Pix Details */}
          <div className="pt-6 border-t border-emerald-50 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-3 text-zinc-500">
              <ShieldCheck className="w-6 h-6 text-theme-forest shrink-0" />
              <span className="text-xs leading-relaxed font-sans text-zinc-500">
                {isEnglish
                  ? "Oréades is a verified Brazilian OSCIP. Donations are eligible for fiscal deductible offset mechanisms under Brazilian environmental regulatory policies."
                  : "Associação idônea certificada como OSCIP. Doações com prestação de contas periódicas e elegíveis para benefícios tributários corporativos."}
              </span>
            </div>

            <button className="bg-theme-lime hover:bg-theme-forest text-white font-bold px-6 py-3.5 rounded-xl text-xs transition-all flex items-center space-x-1.5 shrink-0 shadow-sm">
              <DollarSign className="w-4 h-4" />
              <span>{isEnglish ? "Contribute via PIX" : "Fazer Contribuição Pix"}</span>
            </button>
          </div>

        </div>
      </section>

      {/* Corporate Partnerships / Compensação de Carbono */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-8 sm:p-12 rounded-3xl border border-emerald-100 shadow-sm items-center">
          
          <div className="space-y-6">
            <span className="text-xs font-bold font-mono bg-emerald-50 text-theme-forest px-3 py-1 rounded-lg border border-emerald-100 uppercase inline-block">
              {isEnglish ? "ESG Partnership" : "Aliança ESG"}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-theme-dark tracking-tight">
              {isEnglish ? "Does your company need Carbon Compensation?" : "Compensação Florestal Corporativa"}
            </h3>
            <p className="text-sm text-zinc-600 leading-relaxed font-sans">
              {isEnglish
                ? "Our geoprocessing center executes complete ecological modeling for private corporations, certifying Carbon Offsets (neutralization) and compliance mapping with the Brazilian Forest Code."
                : "Auxiliamos empresas e produtores a atingirem conformidade ambiental, elaborando diagnósticos para Adequação Legal, Cadastro Ambiental Rural (CAR), e compensação de emissões (crédito de carbono) através de reflorestamento rastreável por satélite."}
            </p>
            <div className="flex items-center space-x-2 text-xs text-zinc-500">
              <ShieldCheck className="w-4 h-4 text-theme-lime" />
              <span>{isEnglish ? "Auditable GIS Reforestation Tracker" : "Reflorestamento auditável via SIG"}</span>
            </div>
          </div>

          <div className="bg-emerald-50/20 p-6 sm:p-8 rounded-3xl border border-emerald-100/50 space-y-6">
            <h4 className="font-bold text-theme-dark font-serif text-sm tracking-wider uppercase pb-3 border-b border-emerald-100">
              {isEnglish ? "Enterprise Inquiries" : "Falar com nossa Diretoria"}
            </h4>
            <div className="space-y-4 text-xs font-sans text-zinc-600">
              <p>
                {isEnglish
                  ? "Reach out directly for custom corporate offsets, mapping partnerships, or ESG program sponsorship."
                  : "Envie-nos detalhes sobre o passivo ambiental de sua empresa ou propriedades rurais para desenharmos uma proposta técnica personalizada."}
              </p>
              <div className="bg-white p-4 rounded-xl border border-emerald-100 font-mono text-[11px] text-theme-forest shadow-sm">
                Email: diretoria@oreades.org.br <br />
                Fone: +55 (64) 3661-3442
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

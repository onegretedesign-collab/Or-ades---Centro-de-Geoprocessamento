import React, { useState } from "react";
import { GraduationCap, BookOpen, School, Sparkles, Award, CheckCircle, Calendar, Send } from "lucide-react";

interface EnvironmentalEducationProps {
  isEnglish: boolean;
}

export default function EnvironmentalEducation({ isEnglish }: EnvironmentalEducationProps) {
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [schoolName, setSchoolName] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [contactName, setContactName] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const handleSubmitWorkshop = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setSchoolName("");
      setCity("");
      setContactName("");
      setEmail("");
    }, 4000);
  };

  const initiatives = [
    {
      title: "Oficinas Práticas de Plantio & Sementes",
      desc: "Atividades de campo onde alunos e professores participam diretamente da germinação e plantio de mudas do Cerrado no pátio escolar ou áreas de preservação.",
      target: "Alunos do Ensino Fundamental I e II"
    },
    {
      title: "Trilhas Ecológicas Orientadas",
      desc: "Visitas guiadas em reservas e parques de conservação da região de Mineiros para reconhecimento da fauna, flora e identificação de nascentes de água pura.",
      target: "Ensino Médio e Universitários"
    },
    {
      title: "Capacitação de Educadores em Geotecnologia",
      desc: "Cursos presenciais para professores de geografia e biologia sobre como usar o Google Earth, mapas temáticos e aplicativos de sensoriamento na sala de aula.",
      target: "Professores e Educadores da Rede Pública"
    },
    {
      title: "Jogos Pedagógicos & Cartilhas Educativas",
      desc: "Desenvolvimento e distribuição gratuita de material didático lúdico sobre o Bioma Cerrado, bacias hidrográficas e reciclagem.",
      target: "Comunidades Rurais e Escolas"
    }
  ];

  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-theme-dark text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-emerald-900/40 shadow-xl">
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-theme-lime/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-theme-lime/20 border border-theme-lime/30 px-3.5 py-1.5 rounded-full text-theme-lime text-xs font-mono font-bold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" />
            <span>{isEnglish ? "Pedagogical Action" : "Ação Pedagógica & Cidadania"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white tracking-tight">
            {isEnglish ? "Environmental Education" : "Educação Ambiental"}
          </h1>
          <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed">
            {isEnglish
              ? "Empowering students, teachers, and communities through interactive workshops, ecological trails, and environmental geotechnology tools."
              : "Acreditamos que a conservação permanente do Cerrado começa na sala de aula. Levamos ciência, geotecnologia e conscientização ecológica para escolas e comunidades."}
          </p>
        </div>
      </div>

      {/* Initiatives Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {initiatives.map((item, idx) => (
          <div
            key={idx}
            className="bg-white border border-emerald-100 rounded-3xl p-8 space-y-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="bg-emerald-50 text-theme-forest border border-emerald-200 text-xs font-mono font-bold px-3 py-1 rounded-full uppercase inline-block">
                {item.target}
              </span>

              <h3 className="text-xl font-bold font-serif text-zinc-900">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-sans">
                {item.desc}
              </p>
            </div>

            <div className="pt-3 border-t border-zinc-100 flex items-center space-x-2 text-xs text-emerald-800 font-bold font-mono">
              <Sparkles className="w-4 h-4 text-theme-lime" />
              <span>Material Didático Gratuito</span>
            </div>
          </div>
        ))}
      </div>

      {/* Schedule Workshop for Schools Form */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-emerald-100 shadow-md space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-bold text-theme-forest font-mono uppercase tracking-wider block">
            Solicitar Ação ou Oficina Escolar
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold font-serif text-zinc-900">
            Leve a Oréades para sua Escola ou Comunidade
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-2xl">
            Preencha o formulário abaixo para agendar uma palestra, oficina de sementes nativas ou treinamento para educadores em sua instituição.
          </p>
        </div>

        <form onSubmit={handleSubmitWorkshop} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-700">Nome da Escola / Instituição</label>
            <input
              type="text"
              required
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              placeholder="Ex: Escola Municipal Cecília Meireles"
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-theme-lime"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-700">Município / Estado</label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Ex: Mineiros - GO"
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-theme-lime"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-700">Nome do Responsável / Professor</label>
            <input
              type="text"
              required
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Ex: Prof. Maria da Silva"
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-theme-lime"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-700">E-mail para Contato</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="professor@escola.edu.br"
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-theme-lime"
            />
          </div>

          <div className="md:col-span-2 pt-2">
            <button
              type="submit"
              className="bg-theme-lime hover:bg-emerald-400 text-black px-8 py-3.5 rounded-xl font-extrabold text-xs transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer w-full sm:w-auto"
            >
              <Send className="w-4 h-4" />
              <span>Enviar Solicitação de Oficina</span>
            </button>
          </div>

          {formSubmitted && (
            <div className="md:col-span-2 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center space-x-2 animate-pulse">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Solicitação enviada com sucesso! Nossa equipe pedagógica entrará em contato em breve.</span>
            </div>
          )}
        </form>
      </div>

    </div>
  );
}

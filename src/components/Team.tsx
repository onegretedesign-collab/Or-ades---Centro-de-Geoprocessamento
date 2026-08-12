import React from "react";
import { Users, Award, Mail, Linkedin, Compass, ShieldCheck } from "lucide-react";

interface TeamProps {
  isEnglish: boolean;
}

interface Member {
  name: string;
  role: string;
  roleEn: string;
  category: "directors" | "tech" | "educators";
  bio: string;
  bioEn: string;
  imageUrl: string;
  email?: string;
  linkedin?: string;
}

export default function Team({ isEnglish }: TeamProps) {
  const members: Member[] = [
    {
      name: "Dr. Roberto Guimarães",
      role: "Diretor Presidente & Fundador",
      roleEn: "Executive Director & Founder",
      category: "directors",
      bio: "Engenheiro Florestal e Doutor em Geoprocessamento. Dedica mais de 25 anos à conservação do Cerrado e planejamento territorial.",
      bioEn: "Forestry Engineer and PhD in Geoprocessing. Has dedicated over 25 years to Cerrado conservation and spatial planning.",
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      email: "roberto@oreades.org.br"
    },
    {
      name: "Dra. Luciana Mendonça",
      role: "Coordenadora de Restauração Ecológica",
      roleEn: "Ecological Restoration Coordinator",
      category: "directors",
      bio: "Bióloga e Doutora em Ecologia de Biomas Tropicais. Especialista em fenologia e germinação de sementes nativas do Cerrado.",
      bioEn: "Biologist and PhD in Tropical Ecology. Specialist in phenology and native Cerrado seed germination.",
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      email: "luciana@oreades.org.br"
    },
    {
      name: "Eng. Fernando Siqueira",
      role: "Líder de Geoprocessamento e Drones",
      roleEn: "GIS & Remote Sensing Lead",
      category: "tech",
      bio: "Engenheiro Cartógrafo especialista em sensoriamento remoto, modelagem hidrológica e processamento de imagens de satélite.",
      bioEn: "Cartographic Engineer specializing in remote sensing, hydrological modeling, and satellite image processing.",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      email: "fernando@oreades.org.br"
    },
    {
      name: "Profa. Mariana Castro",
      role: "Coordenadora de Educação Ambiental",
      roleEn: "Environmental Education Lead",
      category: "educators",
      bio: "Pedagoga e Mestre em Gestão Ambiental. Lidera projetos com escolas públicas e redes comunitárias da bacia do Araguaia.",
      bioEn: "Pedagogue and Master in Environmental Management. Leads projects with public schools and community networks.",
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
      email: "mariana@oreades.org.br"
    },
    {
      name: "Carlos Eduardo Alencar",
      role: "Analista de Campo & Articulação Social",
      roleEn: "Field Analyst & Community Engagement",
      category: "tech",
      bio: "Geógrafo e técnico em agroecologia. Responsável pelo diálogo com produtores rurais e cercamento de nascentes.",
      bioEn: "Geographer and agroecology technician. Responsible for dialogue with farmers and spring fencing.",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      email: "carlos@oreades.org.br"
    },
    {
      name: "Beatriz Oliveira",
      role: "Especialista em Dados & Banco de Dados SIG",
      roleEn: "GIS Data & Database Specialist",
      category: "tech",
      bio: "Cientista de Dados especialista em PostgreSQL/PostGIS, desenvolvimento de dashboards e integrações de mapas online.",
      bioEn: "Data Scientist specializing in PostgreSQL/PostGIS, dashboard creation, and online webmap integration.",
      imageUrl: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80",
      email: "beatriz@oreades.org.br"
    }
  ];

  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-theme-dark text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-emerald-900/40 shadow-xl">
        <div className="absolute right-10 top-0 w-80 h-80 bg-theme-lime/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-theme-lime/20 border border-theme-lime/30 px-3.5 py-1.5 rounded-full text-theme-lime text-xs font-mono font-bold uppercase tracking-wider">
            <Users className="w-4 h-4" />
            <span>{isEnglish ? "Our Specialists" : "Nossos Especialistas"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white tracking-tight">
            {isEnglish ? "Multi-Disciplinary Team" : "Nossa Equipe"}
          </h1>
          <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed">
            {isEnglish
              ? "A dedicated team of forestry engineers, geographers, biologists, data scientists, and educators working together to preserve the Cerrado."
              : "Conheça o corpo técnico, pesquisadores, educadores e especialistas em geoprocessamento que dedicam seu trabalho diário à conservação e recuperação ambiental no Cerrado."}
          </p>
        </div>
      </div>

      {/* Grid of Team Members */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {members.map((member, idx) => (
          <div
            key={idx}
            className="bg-white border border-emerald-100 rounded-3xl p-6 space-y-5 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
          >
            <div className="space-y-4">
              <div className="relative h-64 rounded-2xl overflow-hidden bg-zinc-100 border border-emerald-100">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border border-white/20">
                  {isEnglish ? member.roleEn : member.role}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-xl text-zinc-900 font-serif leading-tight">
                  {member.name}
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed font-sans mt-2">
                  {isEnglish ? member.bioEn : member.bio}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
              <span className="text-[11px] text-theme-forest font-bold font-mono flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-theme-lime" />
                <span>Oréades
                </span>
              </span>

              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="p-2 rounded-xl bg-emerald-50 hover:bg-theme-lime text-theme-forest hover:text-black transition-all cursor-pointer"
                  title={`Enviar email para ${member.name}`}
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

import React, { useState } from "react";
import { Camera, Image as ImageIcon, Filter, Maximize2, X, MapPin, Tag } from "lucide-react";

interface PhotoGalleryProps {
  isEnglish: boolean;
}

interface PhotoItem {
  id: string;
  title: string;
  category: "planting" | "fauna" | "gis" | "education";
  categoryLabel: string;
  location: string;
  date: string;
  imageUrl: string;
  description: string;
}

export default function PhotoGallery({ isEnglish }: PhotoGalleryProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [activePhoto, setActivePhoto] = useState<PhotoItem | null>(null);

  const photos: PhotoItem[] = [
    {
      id: "p1",
      title: "Mutirão de Plantio no Rio Formoso",
      category: "planting",
      categoryLabel: "Plantio & Restauração",
      location: "Mineiros - GO",
      date: "Janeiro 2025",
      imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
      description: "Voluntários e técnicos da Oréades realizando o plantio de 1.200 mudas nativas do Cerrado em área de preservação permanente."
    },
    {
      id: "p2",
      title: "Monitoramento com Drones Geoespaciais",
      category: "gis",
      categoryLabel: "Geoprocessamento",
      location: "Bacia do Rio Araguaia",
      date: "Dezembro 2024",
      imageUrl: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80",
      description: "Mapeamento em alta precisão para identificação de áreas degradadas e cálculo de biomassa florestal."
    },
    {
      id: "p3",
      title: "Fauna do Cerrado - Tamanduá-Bandeira",
      category: "fauna",
      categoryLabel: "Fauna & Flora",
      location: "Parque Nacional das Emas",
      date: "Novembro 2024",
      imageUrl: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1200&q=80",
      description: "Registro feito por câmeras de monitoramento fauna durante a auditoria dos corredores ecológicos mantidos pela Oréades."
    },
    {
      id: "p4",
      title: "Oficina de Sementes na Escola Rural",
      category: "education",
      categoryLabel: "Educação Ambiental",
      location: "Comunidade Cedro",
      date: "Outubro 2024",
      imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
      description: "Estudantes aprendendo técnicas de identificação, limpeza e quebra de dormência de sementes de baru e ipê."
    },
    {
      id: "p5",
      title: "Recuperação de Nascente Protegida",
      category: "planting",
      categoryLabel: "Plantio & Restauração",
      location: "Nascente Verissimo",
      date: "Setembro 2024",
      imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
      description: "Nascente totalmente cercada e regenerada com mata ciliar recuperada após 3 anos de intervenção ecológica."
    },
    {
      id: "p6",
      title: "Coleta de Dados em Campo com GPS",
      category: "gis",
      categoryLabel: "Geoprocessamento",
      location: "Serra do Salto",
      date: "Agosto 2024",
      imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
      description: "Equipe de geoprocessamento validando pontos de nascentes e limites de propriedades rurais sustentáveis."
    }
  ];

  const filteredPhotos = selectedFilter === "all"
    ? photos
    : photos.filter((p) => p.category === selectedFilter);

  return (
    <div className="space-y-10 pb-16 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-theme-dark text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-emerald-900/40 shadow-xl">
        <div className="absolute left-1/2 top-0 w-96 h-96 bg-theme-lime/10 rounded-full blur-3xl pointer-events-none -translate-x-1/2" />
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-theme-lime/20 border border-theme-lime/30 px-3.5 py-1.5 rounded-full text-theme-lime text-xs font-mono font-bold uppercase tracking-wider">
            <Camera className="w-4 h-4" />
            <span>{isEnglish ? "Field Records & Visuals" : "Registros de Campo"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white tracking-tight">
            {isEnglish ? "Photo Gallery" : "Galeria de Fotos"}
          </h1>
          <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed">
            {isEnglish
              ? "Explore visual records of our reforestation expeditions, fauna monitoring, GIS field validation, and educational workshops in the Cerrado."
              : "Acompanhe de perto as imagens das nossas ações de restauração florestal, monitoramento de fauna, geoprocessamento em campo e atividades com escolas."}
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center flex-wrap gap-2 bg-white p-3.5 rounded-2xl border border-emerald-100 shadow-sm">
        {[
          { id: "all", label: "Todas as Fotos" },
          { id: "planting", label: "Plantio & Restauração" },
          { id: "gis", label: "Geoprocessamento" },
          { id: "fauna", label: "Fauna & Flora" },
          { id: "education", label: "Educação Ambiental" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedFilter(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedFilter === tab.id
                ? "bg-theme-lime text-black shadow-sm font-extrabold"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid of Photos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPhotos.map((photo) => (
          <div
            key={photo.id}
            onClick={() => setActivePhoto(photo)}
            className="group bg-white border border-emerald-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col transform hover:-translate-y-1"
          >
            <div className="relative h-60 overflow-hidden bg-zinc-900">
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-theme-lime border border-white/20 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase">
                {photo.categoryLabel}
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-white space-y-1">
                <h3 className="font-bold text-base font-serif leading-tight text-white drop-shadow">
                  {photo.title}
                </h3>
                <div className="flex items-center space-x-2 text-[11px] text-emerald-200 font-mono">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-theme-lime" /> {photo.location}</span>
                  <span>•</span>
                  <span>{photo.date}</span>
                </div>
              </div>

              <div className="absolute top-3 right-3 bg-theme-lime text-black p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-zinc-900 border border-zinc-800 text-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative">
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-rose-600 text-white p-2.5 rounded-full transition-all border border-white/20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative max-h-[60vh] bg-black flex items-center justify-center overflow-hidden">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                className="max-h-[60vh] w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 space-y-3 bg-zinc-900">
              <div className="flex items-center justify-between">
                <span className="bg-theme-lime/20 text-theme-lime border border-theme-lime/30 text-xs font-mono font-bold px-3 py-0.5 rounded-full uppercase">
                  {activePhoto.categoryLabel}
                </span>
                <span className="text-xs text-zinc-400 font-mono flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-theme-lime" /> {activePhoto.location} • {activePhoto.date}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-serif text-white">
                {activePhoto.title}
              </h3>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                {activePhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

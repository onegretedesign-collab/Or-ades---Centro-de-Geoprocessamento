import React, { useState } from "react";
import { Download, FileText, Map, Shield, Search, Filter, ExternalLink, CheckCircle, FolderDown } from "lucide-react";

interface DownloadsProps {
  isEnglish: boolean;
}

interface DownloadItem {
  id: string;
  title: string;
  titleEn: string;
  category: "maps" | "reports" | "guides" | "educational";
  type: "PDF" | "SHP" | "KMZ" | "ZIP";
  size: string;
  description: string;
  descriptionEn: string;
  date: string;
  url?: string;
}

export default function Downloads({ isEnglish }: DownloadsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const items: DownloadItem[] = [
    {
      id: "map-springs-2025",
      title: "Mapa das Nascentes Mapeadas de Mineiros-GO (2025)",
      titleEn: "Map of Mapped Springs in Mineiros-GO (2025)",
      category: "maps",
      type: "PDF",
      size: "14.2 MB",
      description: "Mapeamento em alta resolução contendo mais de 450 nascentes identificadas e status de preservação na bacia do Rio Araguaia/Tocantins.",
      descriptionEn: "High-resolution map containing over 450 identified springs and preservation status in the Araguaia/Tocantins basin.",
      date: "Janeiro 2025"
    },
    {
      id: "shp-cerrado-corridors",
      title: "Camadas Vetoriais SHP - Corredores Ecológicos do Cerrado",
      titleEn: "SHP Vector Layers - Cerrado Ecological Corridors",
      category: "maps",
      type: "SHP",
      size: "28.5 MB",
      description: "Arquivos shapefile geoespaciais completos com limites territoriais, áreas prioritárias e fragmentos florestais nativos.",
      descriptionEn: "Complete geospatial shapefile archives with territorial boundaries, priority areas and native forest fragments.",
      date: "Dezembro 2024"
    },
    {
      id: "report-annual-2024",
      title: "Relatório Anual de Impacto & Sustentabilidade 2024",
      titleEn: "2024 Annual Impact & Sustainability Report",
      category: "reports",
      type: "PDF",
      size: "8.7 MB",
      description: "Documento oficial detalhando os resultados de reflorestamento, hectaragem recuperada, investimentos e auditoria ambiental.",
      descriptionEn: "Official document detailing reforestation results, recovered hectares, investments, and environmental audit.",
      date: "Fevereiro 2025"
    },
    {
      id: "guide-cerrado-flora",
      title: "Guia Ilustrado de Identificação de Sementes e Árvores do Cerrado",
      titleEn: "Illustrated Seed and Tree Identification Guide of the Cerrado",
      category: "guides",
      type: "PDF",
      size: "19.1 MB",
      description: "Manual prático com fotos e instruções para coleta de sementes nativas, quebra de dormência e plantio de mudas do Cerrado.",
      descriptionEn: "Practical manual with photos and instructions for collecting native seeds, dormancy breaking, and planting Cerrado seedlings.",
      date: "Novembro 2024"
    },
    {
      id: "kit-edu-ambiental",
      title: "Kit Pedagógico de Educação Ambiental - Escolas e Comunidades",
      titleEn: "Environmental Education Pedagogical Kit - Schools and Communities",
      category: "educational",
      type: "ZIP",
      size: "42.0 MB",
      description: "Atividades interativas, cartilhas para impressão, jogos ecológicos e apresentações para professores da rede pública.",
      descriptionEn: "Interactive activities, printable booklets, ecological games, and presentations for public school teachers.",
      date: "Outubro 2024"
    },
    {
      id: "kmz-gis-sanctuaries",
      title: "Arquivo KMZ / Google Earth - Unidades de Conservação de Goiás",
      titleEn: "KMZ / Google Earth File - Conservation Units of Goiás",
      category: "maps",
      type: "KMZ",
      size: "6.4 MB",
      description: "Arquivo georreferenciado compatível com Google Earth para visualização 3D dos Parques Nacionais e APAs da região.",
      descriptionEn: "Georeferenced file compatible with Google Earth for 3D viewing of National Parks and APAs in the region.",
      date: "Agosto 2024"
    }
  ];

  const filteredItems = items.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSimulateDownload = (item: DownloadItem) => {
    setDownloadedId(item.id);
    
    // Create text file simulation for download
    const content = `ORÉADES NÚCLEO DE GEOPROCESSAMENTO E CONSERVAÇÃO DO CERRADO
------------------------------------------------------------------
Documento: ${item.title}
Tipo: ${item.type}
Tamanho: ${item.size}
Data de Lançamento: ${item.date}
Descrição: ${item.description}

Visite nosso site oficial para saber mais sobre nossos projetos de geoprocessamento e restauração ambiental no Cerrado.
Site: https://oreades.org.br
    `;
    
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${item.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setTimeout(() => setDownloadedId(null), 3000);
  };

  return (
    <div className="space-y-10 pb-16 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="bg-theme-dark text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-emerald-900/40 shadow-xl">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-theme-lime/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-theme-lime/20 border border-theme-lime/30 px-3.5 py-1.5 rounded-full text-theme-lime text-xs font-mono font-bold uppercase tracking-wider">
            <FolderDown className="w-4 h-4" />
            <span>{isEnglish ? "Open Data & Resources" : "Dados Abertos & Acervo"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white tracking-tight">
            {isEnglish ? "Downloads & GIS Materials" : "Central de Downloads"}
          </h1>
          <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed">
            {isEnglish
              ? "Access free maps, spatial data layers, annual reports, field guides, and educational kits prepared by the Oréades technical team."
              : "Acesse gratuitamente mapas, dados espaciais (SHP/KMZ), relatórios anuais, manuais de identificação e kits pedagógicos produzidos pelo Núcleo de Geoprocessamento da Oréades."}
          </p>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm">
        
        {/* Category Pills */}
        <div className="flex items-center flex-wrap gap-2 w-full md:w-auto">
          {[
            { id: "all", label: "Todos" },
            { id: "maps", label: "Mapas & SIG" },
            { id: "reports", label: "Relatórios" },
            { id: "guides", label: "Guias de Campo" },
            { id: "educational", label: "Educativo" },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-theme-lime text-black shadow-sm font-extrabold"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar arquivo..."
            className="w-full bg-zinc-50 border border-zinc-200 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-theme-lime font-sans"
          />
        </div>

      </div>

      {/* Downloads Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-emerald-100 rounded-2xl p-6 flex flex-col justify-between space-y-5 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-extrabold uppercase border ${
                  item.type === "PDF"
                    ? "bg-rose-50 text-rose-700 border-rose-200"
                    : item.type === "SHP"
                    ? "bg-amber-50 text-amber-700 border-amber-200"
                    : item.type === "KMZ"
                    ? "bg-sky-50 text-sky-700 border-sky-200"
                    : "bg-emerald-50 text-emerald-700 border-emerald-200"
                }`}>
                  {item.type} • {item.size}
                </span>

                <span className="text-[11px] text-zinc-400 font-mono">
                  {item.date}
                </span>
              </div>

              <h3 className="font-bold text-base text-zinc-900 group-hover:text-theme-forest transition-colors font-serif leading-snug">
                {isEnglish ? item.titleEn : item.title}
              </h3>

              <p className="text-xs text-zinc-600 leading-relaxed font-sans">
                {isEnglish ? item.descriptionEn : item.description}
              </p>
            </div>

            <button
              onClick={() => handleSimulateDownload(item)}
              className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                downloadedId === item.id
                  ? "bg-emerald-700 text-white shadow-md"
                  : "bg-theme-lime hover:bg-emerald-400 text-black shadow-sm"
              }`}
            >
              {downloadedId === item.id ? (
                <>
                  <CheckCircle className="w-4 h-4 text-white" />
                  <span>Download Concluído!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Baixar Arquivo Grátis</span>
                </>
              )}
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}

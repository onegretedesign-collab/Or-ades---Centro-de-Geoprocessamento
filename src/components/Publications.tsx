import React, { useState } from "react";
import { Search, Download, FileText, Map, BookOpen, Clock, Tag, ExternalLink, X, Check, Loader2 } from "lucide-react";
import { DOCUMENTS } from "../data";
import { DocumentItem } from "../types";

interface PublicationsProps {
  isEnglish: boolean;
}

export default function Publications({ isEnglish }: PublicationsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);

  const categories = [
    { id: "all", label: "Todos", labelEn: "All" },
    { id: "book", label: "Manuais e Livros", labelEn: "Guides & Books" },
    { id: "map", label: "Bases Cartográficas", labelEn: "Maps & GIS" },
    { id: "article", label: "Artigos Científicos", labelEn: "Papers" },
    { id: "report", label: "Relatórios de Gestão", labelEn: "Reports" }
  ];

  const filteredDocs = DOCUMENTS.filter((doc) => {
    const matchesSearch = 
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.descriptionEn.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCat = activeCategory === "all" || doc.category === activeCategory;

    return matchesSearch && matchesCat;
  });

  const handleDownload = (docId: string) => {
    if (downloadingId) return;

    setDownloadingId(docId);
    
    // Simulate high-precision server-side download stream
    setTimeout(() => {
      setDownloadingId(null);
      setDownloadedIds([...downloadedIds, docId]);
      
      // Simulate real browser download anchor trigger
      const link = document.createElement("a");
      link.href = "#";
      link.setAttribute("download", `oreades-${docId}`);
      document.body.appendChild(link);
      // Wait, let's not click since it's sandbox, but have nice visual success feedback
    }, 1800);
  };

  const getDocIcon = (cat: string) => {
    switch (cat) {
      case "map": return <Map className="w-5 h-5 text-theme-forest" />;
      case "book": return <BookOpen className="w-5 h-5 text-theme-lime" />;
      case "article": return <FileText className="w-5 h-5 text-theme-forest" />;
      default: return <FileText className="w-5 h-5 text-zinc-400" />;
    }
  };

  return (
    <div className="space-y-16 pb-20">
      
      {/* 1. Header Intro */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold font-mono tracking-widest text-theme-forest uppercase">
          {isEnglish ? "Knowledge Center" : "Acervo de Conhecimento"}
        </span>
        <h1 className="text-4xl font-bold font-serif text-theme-dark tracking-tight">
          {isEnglish ? "Publications & Map Library" : "Biblioteca de Publicações e Mapas"}
        </h1>
        <p className="text-zinc-600 text-sm sm:text-base leading-relaxed font-sans">
          {isEnglish
            ? "Download thematic maps, scientific papers, plant identification books, and administrative transparency reports."
            : "Acesse e baixe gratuitamente nossas bases cartográficas vetoriais, guias botânicos ilustrados, pesquisas científicas e relatórios de transparência."}
        </p>
      </section>

      {/* 2. Interactive Search and Category Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search box */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4.5 h-4.5 text-zinc-400" />
            <input
              type="text"
              placeholder={isEnglish ? "Search by title, author, keyword..." : "Buscar por título, autor, palavra-chave..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-emerald-100 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-theme-lime focus:ring-1 focus:ring-theme-lime transition-all font-sans"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 justify-center md:justify-end w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all font-sans border ${
                  activeCategory === cat.id
                    ? "bg-theme-lime text-white border-transparent shadow-sm"
                    : "bg-white border-emerald-100 text-zinc-500 hover:text-theme-dark"
                }`}
              >
                {isEnglish ? cat.labelEn : cat.label}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Publications Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDocs.map((doc) => {
            const isDownloading = downloadingId === doc.id;
            const isDownloaded = downloadedIds.includes(doc.id);

            return (
              <div
                key={doc.id}
                className="bg-white border border-emerald-100 hover:border-theme-lime/60 rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-100/50">
                        {getDocIcon(doc.category)}
                      </div>
                      <span className="text-[10px] font-mono uppercase font-bold text-theme-forest tracking-wider">
                        {categories.find(c => c.id === doc.category)?.label}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-500 bg-zinc-50 px-2 py-1 rounded-md border border-zinc-100">
                      {doc.size}
                    </span>
                  </div>

                  <h3
                    onClick={() => setSelectedDoc(doc)}
                    className="text-base font-bold text-theme-dark hover:text-theme-lime font-serif transition-colors cursor-pointer leading-snug line-clamp-2"
                  >
                    {isEnglish ? doc.titleEn : doc.title}
                  </h3>

                  <p className="text-xs text-zinc-500 leading-relaxed font-sans line-clamp-3">
                    {isEnglish ? doc.descriptionEn : doc.description}
                  </p>
                </div>

                {/* Footer metadata and download action button */}
                <div className="pt-4 mt-6 border-t border-emerald-50 flex items-center justify-between gap-4">
                  <div className="text-[11px] font-sans text-zinc-500">
                    <span className="block font-medium">{doc.author}</span>
                    <span className="block mt-0.5">{isEnglish ? `Published: ${doc.year}` : `Ano de Publicação: ${doc.year}`}</span>
                  </div>

                  <button
                    onClick={() => handleDownload(doc.id)}
                    disabled={isDownloading}
                    className={`px-4.5 py-2.5 rounded-xl font-bold font-sans text-xs transition-all flex items-center space-x-2 shrink-0 ${
                      isDownloaded
                        ? "bg-zinc-50 border border-zinc-200 text-zinc-400 cursor-default"
                        : isDownloading
                        ? "bg-emerald-50 text-theme-forest border border-emerald-100/50"
                        : "bg-theme-lime hover:bg-theme-forest text-white hover:scale-105"
                    }`}
                  >
                    {isDownloaded ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-theme-lime" />
                        <span>{isEnglish ? "Downloaded" : "Concluído"}</span>
                      </>
                    ) : isDownloading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-theme-forest" />
                        <span>{isEnglish ? "Downloading..." : "Baixando..."}</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>{isEnglish ? "Download" : "Baixar Grátis"}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}

          {filteredDocs.length === 0 && (
            <div className="col-span-2 text-center py-20 text-zinc-500 font-sans">
              {isEnglish ? "No documents match your query." : "Nenhuma publicação corresponde à busca."}
            </div>
          )}
        </div>
      </section>

      {/* Selected Publication Detail Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/40 backdrop-blur-sm">
          <div className="bg-white border border-emerald-100 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative">
            
            <button
              onClick={() => setSelectedDoc(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-theme-dark p-1.5 hover:bg-zinc-50 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 space-y-6">
              
              <div className="flex items-center space-x-2 text-theme-forest">
                {getDocIcon(selectedDoc.category)}
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                  {categories.find(c => c.id === selectedDoc.category)?.label}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-theme-dark font-serif tracking-tight">
                  {isEnglish ? selectedDoc.titleEn : selectedDoc.title}
                </h3>
                <div className="flex items-center space-x-4 text-xs text-zinc-500 font-sans">
                  <span className="font-medium">{selectedDoc.author}</span>
                  <span>&bull;</span>
                  <span>{selectedDoc.year}</span>
                  <span>&bull;</span>
                  <span>{selectedDoc.size}</span>
                </div>
              </div>

              <div className="bg-emerald-50/20 p-5 rounded-2xl border border-emerald-100/50 text-sm text-zinc-600 leading-relaxed font-sans">
                {isEnglish ? selectedDoc.descriptionEn : selectedDoc.description}
              </div>

              {/* Extra Simulated Content Preview indices */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-serif">
                  {isEnglish ? "Document Index / Sections" : "Sumário do Documento"}
                </h4>
                <ul className="text-xs text-zinc-500 space-y-1.5 bg-emerald-50/10 p-4 rounded-xl border border-emerald-100/40 font-sans">
                  <li>01. {isEnglish ? "Introduction & Methods" : "Introdução e Marco Metodológico"}</li>
                  <li>02. {isEnglish ? "GIS Modeling & Regional Indicators" : "Modelagem de SIG e Indicadores Regionais"}</li>
                  <li>03. {isEnglish ? "Grassroots Field Restoration Activities" : "Atividades de Campo e Restauração Participativa"}</li>
                  <li>04. {isEnglish ? "Results, Audits, and Continuous Development" : "Resultados Consolidados, Auditorias e Conclusões"}</li>
                </ul>
              </div>

              <div className="flex justify-end pt-4 border-t border-emerald-50">
                <button
                  onClick={() => {
                    handleDownload(selectedDoc.id);
                    setSelectedDoc(null);
                  }}
                  className="bg-theme-lime hover:bg-theme-forest text-white px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center space-x-2"
                >
                  <Download className="w-4.5 h-4.5" />
                  <span>{isEnglish ? "Download Complete PDF" : "Fazer Download Gratuito"}</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

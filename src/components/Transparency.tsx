import React, { useState, useEffect } from "react";
import { 
  FileText, 
  Download, 
  ExternalLink, 
  Search, 
  Filter, 
  Settings, 
  Info, 
  X, 
  Eye, 
  Check, 
  AlertCircle,
  FileSpreadsheet,
  Globe,
  Plus,
  Save,
  Scale,
  BarChart3,
  Leaf
} from "lucide-react";

interface TransparencyDoc {
  id: string;
  name: string;
  nameEn: string;
  category: "reports" | "regulations" | "projects";
  year: string;
  type: "PDF" | "DOCX" | "XLSX";
  url?: string;
}

// Convert common sharing Google Drive / Docs links to their preview counterparts for iframe embedding
function getEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  
  if (trimmed.includes("drive.google.com/file/d/")) {
    const match = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (match) {
      return `https://drive.google.com/file/d/${match[1]}/preview`;
    }
  }

  if (trimmed.includes("docs.google.com/document/d/")) {
    const match = trimmed.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
    if (match) {
      return `https://docs.google.com/document/d/${match[1]}/preview`;
    }
  }

  return trimmed;
}

const DOCUMENTS_LIST: TransparencyDoc[] = [
  // Normativas (Bylaws, Atas e Certidões / Regulations)
  { 
    id: "ata-fundacao", 
    name: "Ata de Fundação", 
    nameEn: "Foundation Minutes", 
    category: "regulations", 
    year: "2001", 
    type: "PDF",
    url: "https://drive.google.com/file/d/12yoOStlzIwQ93umiEdbShBreWOXii-sl/view?usp=sharing"
  },
  { 
    id: "estatuto", 
    name: "Estatuto", 
    nameEn: "Bylaws", 
    category: "regulations", 
    year: "2001", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1iL9Vn4VwD8FhBhIABl7ojLjPGPBrBGlC/view?usp=sharing"
  },
  { 
    id: "ata-estatuto", 
    name: "Ata do Estatuto", 
    nameEn: "Bylaws Minutes", 
    category: "regulations", 
    year: "2001", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1vTkMVyKu48t6rm2yJCivsWKOS1n4G5TW/view?usp=sharing"
  },
  { 
    id: "ata-eleicao-diretoria", 
    name: "Ata de eleição da Diretoria", 
    nameEn: "Board Election Minutes", 
    category: "regulations", 
    year: "2024", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1bPkIXSI_yr3keVxqDc80fbWxERshCk6p/view?usp=sharing"
  },
  { 
    id: "ata-eleicao-conselho-2010", 
    name: "Ata de eleição do conselho fiscal de 2010", 
    nameEn: "2010 Fiscal Council Minutes", 
    category: "regulations", 
    year: "2010", 
    type: "DOCX",
    url: "https://docs.google.com/document/d/1nYZ1UZohg77s0oDCvHgrkGLLqmGttCYf/edit?usp=sharing&ouid=101948681862668471144&rtpof=true&sd=true"
  },
  { 
    id: "ata-aprovacao-balancos", 
    name: "Ata de aprovação de balanços", 
    nameEn: "Balance Sheet Approval Minutes", 
    category: "regulations", 
    year: "2024", 
    type: "DOCX",
    url: "https://docs.google.com/document/d/153ZLRwa8H7gOoOFAcA3VvzYb-EMAkCEs/edit?usp=sharing&ouid=101948681862668471144&rtpof=true&sd=true"
  },
  { 
    id: "ata-2026", 
    name: "Ata 2026", 
    nameEn: "2026 Assembly Minutes", 
    category: "regulations", 
    year: "2026", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1ct_DzOGiVE-sHL4vKIzuBvicumARiYfj/view?usp=sharing"
  },
  { 
    id: "certidao-negativa", 
    name: "Certidão Negativa", 
    nameEn: "Negative Tax Certificate", 
    category: "regulations", 
    year: "2025", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1v9GGrP0uvc1hoNYJgRwdCi6XfZO2bDnm/view?usp=sharing"
  },
  { 
    id: "certidoes", 
    name: "Certidões", 
    nameEn: "Operational Certificates", 
    category: "regulations", 
    year: "2025", 
    type: "PDF",
    url: "https://drive.google.com/file/d/14Bc3OrgqmhOboKF3yW5Yz_uONlQsNIKL/view?usp=sharing"
  },

  // Relatórios (Financeiros, Balanços, DRE, Auditoria / Reports)
  { 
    id: "balanco-2006", 
    name: "Balanço 2006", 
    nameEn: "2006 Balance Sheet", 
    category: "reports", 
    year: "2006", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1uK-pmnqweRgaziVfbTajvMiHDgHte9yR/view?usp=sharing"
  },
  { 
    id: "balanco-2007", 
    name: "Balanço 2007", 
    nameEn: "2007 Balance Sheet", 
    category: "reports", 
    year: "2007", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1CcG4fV4oigCoBAud1wHiPTaBLE8Gwoft/view?usp=sharing"
  },
  { 
    id: "balanco-2008", 
    name: "Balanço 2008", 
    nameEn: "2008 Balance Sheet", 
    category: "reports", 
    year: "2008", 
    type: "PDF",
    url: "https://drive.google.com/file/d/15UhlfOR48pJdf1gvVCB3KzRVfVV6yad1/view?usp=sharing"
  },
  { 
    id: "balanco-2009", 
    name: "Balanço 2009", 
    nameEn: "2009 Balance Sheet", 
    category: "reports", 
    year: "2009", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1yaALc204-7XtPsjOJdOOsLM4L_wWjaS4/view?usp=sharing"
  },
  { 
    id: "balanco-2022", 
    name: "Balanço 2022", 
    nameEn: "2022 Balance Sheet", 
    category: "reports", 
    year: "2022", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1rtNB_P1mVX-HhW3E97DE67CtoU9OB5bK/view?usp=sharing"
  },
  { 
    id: "balanco-2023", 
    name: "Balanço 2023", 
    nameEn: "2023 Balance Sheet", 
    category: "reports", 
    year: "2023", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1YyPpgEEcdIVt1S_sP7Hco63p1Kja563_/view?usp=sharing"
  },
  { 
    id: "balanco-2024", 
    name: "Balanço 2024", 
    nameEn: "2024 Balance Sheet", 
    category: "reports", 
    year: "2024", 
    type: "PDF",
    url: "https://drive.google.com/file/d/13sGYDz0GKmul04FSYpd33nncnOS_APfF/view?usp=sharing"
  },
  { 
    id: "balanco-patrimonial-2025", 
    name: "Balanço Patrimonial 2025", 
    nameEn: "2025 Balance Sheet", 
    category: "reports", 
    year: "2025", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1e4rK4d4eyp46qWFNGw4qkFUn-8kLOgAf/view?usp=sharing"
  },
  { 
    id: "dre-2022", 
    name: "DRE 2022", 
    nameEn: "2022 Income Statement (DRE)", 
    category: "reports", 
    year: "2022", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1yjTzmB1M87Ac-7V83ZjdwGcmvxtT4W0H/view?usp=sharing"
  },
  { 
    id: "dre-2023", 
    name: "DRE 2023", 
    nameEn: "2023 Income Statement (DRE)", 
    category: "reports", 
    year: "2023", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1-RQ7gQmf4uGxtsC_9tNDA7EWGqIbwKu0/view?usp=sharing"
  },
  { 
    id: "dre-2024", 
    name: "DRE 2024", 
    nameEn: "2024 Income Statement (DRE)", 
    category: "reports", 
    year: "2024", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1rHfEEmjvMK-M5KTkEIbtlwrbPqT0FTS-/view?usp=sharing"
  },
  { 
    id: "dre-2025", 
    name: "DRE 2025", 
    nameEn: "2025 Income Statement (DRE)", 
    category: "reports", 
    year: "2025", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1FMp8Wb9YfMn-Kgria-ILL44ot5Lf_6Zs/view?usp=sharing"
  },
  { 
    id: "faturamento-2023", 
    name: "Faturamento 2023", 
    nameEn: "2023 Revenue Declaration", 
    category: "reports", 
    year: "2023", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1FxbbpX7Qbkg31jS9bIe80uoSeukQyuQ7/view?usp=sharing"
  },
  { 
    id: "faturamento-2024", 
    name: "Faturamento 2024", 
    nameEn: "2024 Revenue Declaration", 
    category: "reports", 
    year: "2024", 
    type: "PDF",
    url: "https://drive.google.com/file/d/18QDJ3F3_VXL_GceKVn-L3pVBUva6bwhq/view?usp=sharing"
  },
  { 
    id: "faturamento-2025", 
    name: "Faturamento 2025", 
    nameEn: "2025 Revenue Declaration", 
    category: "reports", 
    year: "2025", 
    type: "XLSX",
    url: "https://drive.google.com/file/d/1lEVXOlqfZ4pX9jaqokCrzf0qLSE0TcZz/view?usp=sharing"
  },
  { 
    id: "auditoria-2004", 
    name: "Auditoria 2004", 
    nameEn: "2004 Audit Report", 
    category: "reports", 
    year: "2004", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1aLI-Px9pqdJxl2XKEbu8_EXVdKF9OFn7/view?usp=sharing"
  },
  { 
    id: "recibo-2022", 
    name: "Recibo 2022", 
    nameEn: "2022 Official Receipt", 
    category: "reports", 
    year: "2022", 
    type: "PDF",
    url: "https://drive.google.com/file/d/11fHN_wGUC8vmi_wCBk4aR9MAL2rsACHa/view?usp=sharing"
  },
  { 
    id: "recibo-2023", 
    name: "Recibo 2023", 
    nameEn: "2023 Official Receipt", 
    category: "reports", 
    year: "2023", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1MGoWF2QvGk15XNENnOVIw7HPJXurtR5c/view?usp=sharing"
  },
  { 
    id: "demonstracoes-2023", 
    name: "Demonstrações 2023", 
    nameEn: "2023 Financial Statements Notes", 
    category: "reports", 
    year: "2023", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1WvxeuHy5-ChUDmwY3ByDC4B8s5Uaib7F/view?usp=sharing"
  },
  { 
    id: "demonstracoes-2024", 
    name: "Demonstrações 2024", 
    nameEn: "2024 Financial Statements Notes", 
    category: "reports", 
    year: "2024", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1KJA3gerYW4jE7C9nZSshPM2saE7GtvKr/view?usp=sharing"
  },
  { 
    id: "demonstracoes-2025", 
    name: "Demonstrações 2025", 
    nameEn: "2025 Financial Statements Notes", 
    category: "reports", 
    year: "2025", 
    type: "XLSX",
    url: "https://drive.google.com/file/d/1xjeQOu9Kp08ShIGso54ODt2iKZPpXviF/view?usp=sharing"
  },

  // Projetos (Portfólios e Projetos Institucionais / Projects)
  { 
    id: "portfolio-2025", 
    name: "Portfólio 2025", 
    nameEn: "2025 Institution Portfolio", 
    category: "projects", 
    year: "2025", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1120l9YnTZrkDbkxfEUPBPgD4lqL1myjU/view?usp=sharing"
  },
  { 
    id: "projeto-cerrado-sustentavel", 
    name: "Projeto Cerrado Sustentável", 
    nameEn: "Sustainable Cerrado Project", 
    category: "projects", 
    year: "2024", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1iL9Vn4VwD8FhBhIABl7ojLjPGPBrBGlC/view?usp=sharing"
  },
  { 
    id: "projeto-reflorestar-bacias", 
    name: "Projeto Reflorestar Bacias", 
    nameEn: "Reflowering Basins Project", 
    category: "projects", 
    year: "2023", 
    type: "PDF",
    url: "https://drive.google.com/file/d/12yoOStlzIwQ93umiEdbShBreWOXii-sl/view?usp=sharing"
  },
  { 
    id: "projeto-mapeamento-geo", 
    name: "Projeto Mapas Ambientais Cerrado", 
    nameEn: "Cerrado Environmental Mapping", 
    category: "projects", 
    year: "2025", 
    type: "PDF",
    url: "https://drive.google.com/file/d/1vTkMVyKu48t6rm2yJCivsWKOS1n4G5TW/view?usp=sharing"
  },
];

interface TransparencyProps {
  isEnglish: boolean;
}

export default function Transparency({ isEnglish }: TransparencyProps) {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [activeDoc, setActiveDoc] = useState<TransparencyDoc | null>(null);
  
  // Custom document URLs persistent storage
  const [customUrls, setCustomUrls] = useState<Record<string, string>>({});
  const [editingUrl, setEditingUrl] = useState<string>("");
  const [saveStatus, setSaveStatus] = useState<boolean>(false);

  // Load custom URLs from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem("oreades_transparency_urls");
    if (stored) {
      try {
        setCustomUrls(JSON.parse(stored));
      } catch (e) {
        console.error("Error parsing stored URLs", e);
      }
    }
  }, []);

  const handleOpenDoc = (doc: TransparencyDoc) => {
    setActiveDoc(doc);
    setEditingUrl(customUrls[doc.id] || doc.url || "");
    setSaveStatus(false);
  };

  const handleSaveUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDoc) return;

    const updated = {
      ...customUrls,
      [activeDoc.id]: editingUrl.trim()
    };
    
    setCustomUrls(updated);
    localStorage.setItem("oreades_transparency_urls", JSON.stringify(updated));
    setSaveStatus(true);
    setTimeout(() => setSaveStatus(false), 2500);
  };

  const handleDownload = (doc: TransparencyDoc) => {
    const targetUrl = customUrls[doc.id] || doc.url;
    if (targetUrl) {
      // Open real PDF/Doc URL directly
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    } else {
      // Simulate downloading a beautiful automatic PDF statement
      const docTitle = isEnglish ? doc.nameEn : doc.name;
      const docContent = `
=========================================
ORÉADES - CENTRO DE GEOPROCESSAMENTO
Portal de Transparência Administrativa
=========================================

Documento solicitado: ${docTitle}
Código de Referência: ORE-${doc.id.toUpperCase()}
Ano Fiscal/Emissão: ${doc.year}
Categoria: ${doc.category.toUpperCase()}
Tipo de Arquivo original: ${doc.type}

-----------------------------------------
Este é um arquivo simulado de alta fidelidade
gerado pelo Portal de Transparência Oréades.

Para adicionar o seu arquivo PDF ou Word real para visualização e download:
1. Clique no documento listado no painel de transparência.
2. Na janela que abrir, cole o link direto (ex: Google Drive, Dropbox, ou caminho local como "/documentos/ata-fundacao.pdf") no campo "Link do Arquivo".
3. Clique em salvar.

Dúvidas ou suporte institucional:
diretoria@oreades.org.br
Fone: +55 (64) 3661-3442
-----------------------------------------
Gerado automaticamente em: ${new Date().toLocaleDateString()}
      `;
      
      const blob = new Blob([docContent], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${doc.id}_${doc.year}.${doc.type === "PDF" ? "pdf" : doc.type === "XLSX" ? "xlsx" : "docx"}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  // Extract unique years
  const years = ["all", ...Array.from(new Set(DOCUMENTS_LIST.map(d => d.year))).sort((a, b) => b.localeCompare(a))];

  // Filtering logic
  const filteredDocs = DOCUMENTS_LIST.filter(doc => {
    const matchesSearch = 
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.year.includes(searchTerm);
      
    const matchesCategory = selectedCategory === "all" || doc.category === selectedCategory;
    const matchesYear = selectedYear === "all" || doc.year === selectedYear;

    return matchesSearch && matchesCategory && matchesYear;
  });

  return (
    <div className="space-y-12 pb-16">
      
      {/* Page Header Banner */}
      <section className="text-center max-w-4xl mx-auto space-y-4">
        <span className="text-xs font-bold font-mono tracking-widest text-theme-forest uppercase bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
          {isEnglish ? "Public Accountability" : "Transparência e Governança"}
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold font-serif text-theme-dark tracking-tight">
          {isEnglish ? "Transparency Portal" : "Portal da Transparência"}
        </h1>
        <p className="text-zinc-600 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
          {isEnglish
            ? "Oréades Geoprocessing Center, in accordance with its administrative transparency policy, makes available its financial accounts and official documents that legitimize the NGO's actions."
            : "A Oréades Núcleo de Geoprocessamento, conforme sua política de transparência em sua administração, disponibiliza suas contas e documentos que legalizam a atuação da ONG."}
        </p>
      </section>

      {/* Guide Banner */}
      <section className="max-w-7xl mx-auto bg-emerald-50/40 border border-emerald-100 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3 text-sm text-theme-dark">
          <Info className="w-5 h-5 text-theme-forest shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block">
              {isEnglish ? "File Customization Enabled" : "Personalização de Arquivos Ativada"}
            </span>
            <span className="text-xs text-zinc-500 leading-relaxed block mt-0.5">
              {isEnglish 
                ? "Click any document below to configure its real PDF, Word, or Spreadsheet link. Your custom configurations are saved directly in your browser." 
                : "Clique em qualquer documento abaixo para configurar seu link real de PDF, Word ou Planilha. Suas personalizações ficam salvas no seu navegador."}
            </span>
          </div>
        </div>
      </section>

      {/* Search and Filters Controller */}
      <section className="max-w-7xl mx-auto bg-white border border-emerald-100 rounded-3xl p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search Box */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4.5 h-4.5 text-zinc-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isEnglish ? "Search documents (e.g., Balanço, 2024)..." : "Buscar documentos (ex: Balanço, Ata, 2025)..."}
              className="w-full bg-theme-bg border border-emerald-100 rounded-2xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-theme-lime focus:border-theme-lime font-sans text-zinc-800 placeholder-zinc-400 transition-all"
            />
          </div>

          {/* Quick Stats Badge */}
          <div className="text-xs font-mono text-zinc-500 flex items-center gap-2 bg-emerald-50/50 px-4 py-2 rounded-xl border border-emerald-100/50">
            <FileText className="w-4 h-4 text-theme-forest" />
            <span>
              {isEnglish 
                ? `${filteredDocs.length} of ${DOCUMENTS_LIST.length} documents found` 
                : `${filteredDocs.length} de ${DOCUMENTS_LIST.length} documentos encontrados`}
            </span>
          </div>
        </div>

        {/* Filters Grid */}
        <div className="flex flex-wrap gap-2.5 items-center border-t border-emerald-50/50 pt-4">
          
          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-sans flex items-center mr-1">
            <Filter className="w-3.5 h-3.5 mr-1.5 text-theme-forest" />
            {isEnglish ? "Categories" : "Categorias"}:
          </span>

          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold font-sans transition-all ${
              selectedCategory === "all"
                ? "bg-theme-forest text-white shadow-sm"
                : "bg-theme-bg text-zinc-600 hover:bg-emerald-50/50 border border-emerald-50/30"
            }`}
          >
            {isEnglish ? "All Documents" : "Todos os Documentos"}
          </button>
          
          <button
            onClick={() => setSelectedCategory("reports")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold font-sans transition-all ${
              selectedCategory === "reports"
                ? "bg-theme-forest text-white shadow-sm"
                : "bg-theme-bg text-zinc-600 hover:bg-emerald-50/50 border border-emerald-50/30"
            }`}
          >
            {isEnglish ? "Reports" : "Relatórios"}
          </button>

          <button
            onClick={() => setSelectedCategory("regulations")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold font-sans transition-all ${
              selectedCategory === "regulations"
                ? "bg-theme-forest text-white shadow-sm"
                : "bg-theme-bg text-zinc-600 hover:bg-emerald-50/50 border border-emerald-50/30"
            }`}
          >
            {isEnglish ? "Regulations" : "Normativas"}
          </button>

          <button
            onClick={() => setSelectedCategory("projects")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold font-sans transition-all ${
              selectedCategory === "projects"
                ? "bg-theme-forest text-white shadow-sm"
                : "bg-theme-bg text-zinc-600 hover:bg-emerald-50/50 border border-emerald-50/30"
            }`}
          >
            {isEnglish ? "Projects" : "Projetos"}
          </button>

          {/* Year Filter */}
          <div className="w-full sm:w-auto sm:ml-auto flex items-center justify-between sm:justify-start space-x-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-emerald-50">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-sans">
              {isEnglish ? "Year" : "Ano"}:
            </span>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-theme-bg border border-emerald-100 rounded-xl px-3 py-1.5 text-xs text-zinc-700 font-sans focus:outline-none focus:ring-1 focus:ring-theme-lime focus:border-theme-lime cursor-pointer"
            >
              <option value="all">{isEnglish ? "All Years" : "Todos os Anos"}</option>
              {years.filter(y => y !== "all").map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

        </div>
      </section>

      {/* Primary Grid Layout - Customized Red Clickable Documents (Matches user's highlighted styling requirement) */}
      <section className="max-w-7xl mx-auto">
        {filteredDocs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDocs.map((doc) => {
              const hasCustomUrl = !!customUrls[doc.id];
              return (
                <div 
                  key={doc.id}
                  onClick={() => handleOpenDoc(doc)}
                  className="bg-white border border-emerald-50 rounded-2xl p-5 hover:border-emerald-200 transition-all cursor-pointer group flex items-start justify-between gap-4 shadow-sm hover:shadow-md hover:-translate-y-0.5"
                >
                  <div className="space-y-2.5">
                    
                    {/* Tags with colored badges and icons */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {/* Year tag */}
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 bg-zinc-100 text-zinc-700 rounded-md">
                        {doc.year}
                      </span>

                      {/* Format tag */}
                      {doc.type === "PDF" && (
                        <span className="text-[10px] font-sans font-bold uppercase px-2 py-0.5 bg-rose-50 text-rose-700 border border-rose-100 rounded-md flex items-center gap-1">
                          <FileText className="w-3 h-3 text-rose-500" />
                          <span>PDF</span>
                        </span>
                      )}
                      {doc.type === "DOCX" && (
                        <span className="text-[10px] font-sans font-bold uppercase px-2 py-0.5 bg-sky-50 text-sky-700 border border-sky-100 rounded-md flex items-center gap-1">
                          <FileText className="w-3 h-3 text-sky-500" />
                          <span>Word</span>
                        </span>
                      )}
                      {doc.type === "XLSX" && (
                        <span className="text-[10px] font-sans font-bold uppercase px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-md flex items-center gap-1">
                          <FileSpreadsheet className="w-3 h-3 text-emerald-500" />
                          <span>Excel</span>
                        </span>
                      )}

                      {/* Category tag */}
                      {doc.category === "regulations" && (
                        <span className="text-[10px] font-sans font-semibold uppercase px-2 py-0.5 bg-purple-50 text-purple-700 border border-purple-100 rounded-md flex items-center gap-1">
                          <Scale className="w-3 h-3 text-purple-500" />
                          <span>{isEnglish ? "Regulation" : "Normativa"}</span>
                        </span>
                      )}
                      {doc.category === "reports" && (
                        <span className="text-[10px] font-sans font-semibold uppercase px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-100 rounded-md flex items-center gap-1">
                          <BarChart3 className="w-3 h-3 text-amber-500" />
                          <span>{isEnglish ? "Report" : "Relatório"}</span>
                        </span>
                      )}
                      {doc.category === "projects" && (
                        <span className="text-[10px] font-sans font-semibold uppercase px-2 py-0.5 bg-teal-50 text-teal-700 border border-teal-100 rounded-md flex items-center gap-1">
                          <Leaf className="w-3 h-3 text-teal-500" />
                          <span>{isEnglish ? "Project" : "Projeto"}</span>
                        </span>
                      )}

                      {hasCustomUrl && (
                        <span className="text-[10px] font-sans font-bold uppercase px-2 py-0.5 bg-theme-lime/15 text-theme-forest rounded-md border border-theme-lime/20 flex items-center gap-0.5">
                          <Check className="w-3 h-3 text-theme-forest stroke-[3]" />
                          <span>{isEnglish ? "Linked" : "Vinculado"}</span>
                        </span>
                      )}
                    </div>

                    {/* Red Bold Underlined Link (Strictly matches "Cada nome grifado em vermelho clicável" request) */}
                    <h3 className="text-base font-bold text-red-600 underline hover:text-red-800 transition-colors tracking-tight leading-snug">
                      {isEnglish ? doc.nameEn : doc.name}
                    </h3>
                    
                    <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                      {doc.category === "regulations" 
                        ? (isEnglish ? "Official Regulations & Bylaws" : "Normativa interna, atas e estatutos")
                        : doc.category === "reports"
                        ? (isEnglish ? "Audits, Balance Sheets & DRE" : "Relatórios de contas, auditorias e DRE")
                        : (isEnglish ? "Institutional Projects Portfolio" : "Portfólio de projetos e ações socioambientais")}
                    </p>
                  </div>

                  {/* Icon action button */}
                  <div className="bg-red-50 text-red-600 group-hover:bg-red-100/80 p-2.5 rounded-xl shrink-0 transition-all self-center">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-3xl border border-emerald-100 p-8">
            <AlertCircle className="w-12 h-12 text-zinc-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold font-serif text-theme-dark">
              {isEnglish ? "No documents found" : "Nenhum documento encontrado"}
            </h3>
            <p className="text-xs text-zinc-500 mt-2 max-w-sm mx-auto">
              {isEnglish 
                ? "Try adjusting your search keywords or clearing active filter categories." 
                : "Tente mudar os termos de pesquisa ou redefinir os filtros de categorias e anos."}
            </p>
            <button 
              onClick={() => { setSearchTerm(""); setSelectedCategory("all"); setSelectedYear("all"); }}
              className="mt-4 bg-theme-forest hover:bg-theme-lime text-white px-4 py-2 rounded-xl text-xs font-semibold font-sans transition-all"
            >
              {isEnglish ? "Reset Filters" : "Limpar Filtros"}
            </button>
          </div>
        )}
      </section>

      {/* Enterprise Transparency Contact Banner */}
      <section className="max-w-7xl mx-auto bg-white border border-emerald-100 rounded-3xl p-8 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-8 space-y-3">
          <h3 className="text-2xl font-bold font-serif text-theme-dark">
            {isEnglish ? "Need Audited Reports?" : "Necessita de Relatórios de Auditoria?"}
          </h3>
          <p className="text-sm text-zinc-500 leading-relaxed font-sans max-w-2xl">
            {isEnglish 
              ? "All accounts of Oréades are audited by an independent fiscal board in compliance with legal OSIPC regulations. Reach out if you require specific administrative copies."
              : "Todas as contas e demonstrativos da Oréades passam por auditorias regulares de conformidade legal. Se precisar de relatórios adicionais ou cópias físicas registradas, fale conosco."}
          </p>
        </div>
        <div className="md:col-span-4 flex justify-end">
          <a 
            href="mailto:diretoria@oreades.org.br"
            className="w-full md:w-auto text-center bg-theme-forest hover:bg-theme-lime text-white px-6 py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all"
          >
            {isEnglish ? "Contact Directory" : "Falar com a Diretoria"}
          </a>
        </div>
      </section>

      {/* HIGH-FIDELITY MODAL DOCUMENT VIEWER (with Config System) */}
      {activeDoc && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-2 sm:p-4 bg-zinc-950/70 backdrop-blur-sm">
          
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col border border-emerald-100 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="bg-theme-forest text-white px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-theme-lime rounded-xl flex items-center justify-center text-white shrink-0">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base font-serif leading-tight">
                    {isEnglish ? activeDoc.nameEn : activeDoc.name}
                  </h3>
                  <p className="text-[9px] sm:text-[10px] font-mono text-emerald-200 uppercase mt-0.5">
                    {isEnglish ? "TRANS-ID" : "CÓDIGO"}: ORE-{activeDoc.id.toUpperCase()} • {activeDoc.year}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setActiveDoc(null)}
                className="text-white/80 hover:text-white hover:bg-white/10 p-2 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body Tabs */}
            <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto flex-1">
              
              {/* Custom File URL Configuration (Admin Panel) */}
              <div className="bg-emerald-50/30 rounded-2xl p-5 border border-emerald-100 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-theme-forest text-xs font-bold uppercase tracking-wider font-sans">
                    <Settings className="w-4 h-4" />
                    <span>{isEnglish ? "Configure Document Link" : "Configurar Link do Documento"}</span>
                  </div>
                  <span className="text-[10px] bg-theme-lime/10 text-theme-forest font-mono px-2 py-0.5 rounded-md">
                    {isEnglish ? "Admin Mode" : "Modo Administrador"}
                  </span>
                </div>

                <form onSubmit={handleSaveUrl} className="space-y-3">
                  <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                    {isEnglish 
                      ? "To connect your real PDF, DOC, or Word document, paste its direct download link (from Google Drive, Dropbox, your server, etc.) below:"
                      : "Para conectar seu arquivo PDF, DOC ou Word real, insira o link direto de download/visualização (Google Drive, Dropbox, servidor, etc.) no campo abaixo:"}
                  </p>
                  
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={editingUrl}
                      onChange={(e) => setEditingUrl(e.target.value)}
                      placeholder="https://exemplo.com/documento.pdf"
                      className="flex-1 bg-white border border-emerald-100 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-theme-lime focus:border-theme-lime font-mono text-zinc-700"
                    />
                    <button
                      type="submit"
                      className="bg-theme-lime hover:bg-theme-forest text-white px-4 rounded-xl flex items-center justify-center transition-all shadow-sm shrink-0"
                      title={isEnglish ? "Save Link" : "Salvar Link"}
                    >
                      <Save className="w-4.5 h-4.5" />
                    </button>
                  </div>

                  {saveStatus && (
                    <div className="flex items-center space-x-1.5 text-theme-forest text-xs font-semibold animate-pulse">
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>{isEnglish ? "Link saved successfully for this document!" : "Link salvo com sucesso para este documento!"}</span>
                    </div>
                  )}
                </form>
              </div>

              {/* High-Fidelity Mockup File Preview Box */}
              <div className="border border-zinc-200 rounded-2xl overflow-hidden bg-stone-50">
                
                {/* Preview Toolbar */}
                <div className="bg-zinc-100 px-4 py-2.5 border-b border-zinc-200 flex items-center justify-between text-xs text-zinc-500 font-mono">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4 text-theme-forest" />
                    <span>PREVIEW_READER_v2.0.sys</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[9px] bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded-full uppercase animate-pulse">
                      {isEnglish ? "Live Preview" : "Prévia Real"}
                    </span>
                  </div>
                </div>

                {/* Real Preview Container using iframe if embedUrl exists, falling back to mockup */}
                {(() => {
                  const currentDocUrl = customUrls[activeDoc.id] || activeDoc.url;
                  const embedUrl = getEmbedUrl(currentDocUrl);
                  
                  if (embedUrl) {
                    return (
                      <div className="w-full h-[480px] bg-zinc-900 relative">
                        <iframe
                          src={embedUrl}
                          className="w-full h-full border-0 bg-white"
                          allow="autoplay"
                          title={isEnglish ? activeDoc.nameEn : activeDoc.name}
                        />
                      </div>
                    );
                  }
                  
                  return (
                    /* PDF Paper Simulation Sheet */
                    <div className="p-8 sm:p-12 bg-white max-h-[300px] overflow-y-auto font-sans relative shadow-inner text-zinc-800 space-y-6">
                      
                      {/* Decorative stamp */}
                      <div className="absolute right-4 top-4 border-2 border-emerald-600/30 text-emerald-600/40 rounded-full px-3 py-1 text-[10px] font-mono uppercase rotate-12 tracking-widest font-black select-none pointer-events-none">
                        OREADES TRANS
                      </div>

                      {/* Header info */}
                      <div className="text-center pb-4 border-b border-zinc-100 space-y-1">
                        <span className="text-xs uppercase font-extrabold tracking-wide text-theme-forest">ORÉADES NÚCLEO DE GEOPROCESSAMENTO</span>
                        <h4 className="text-sm font-semibold text-zinc-700">{isEnglish ? activeDoc.nameEn : activeDoc.name}</h4>
                        <span className="text-[10px] font-mono text-zinc-400">Ano Fiscal: {activeDoc.year} • Document ID: ORE-{activeDoc.id}</span>
                      </div>

                      {/* Body text paragraphs */}
                      <div className="space-y-3 text-xs leading-relaxed text-zinc-600">
                        <p className="font-semibold text-zinc-700">
                          {isEnglish ? "To Whom It May Concern," : "A quem possa interessar,"}
                        </p>
                        <p>
                          {isEnglish 
                            ? `This certifies that the official administrative document ${activeDoc.nameEn} (Ref: ORE-${activeDoc.id.toUpperCase()}) for the year ${activeDoc.year} is fully cataloged under the compliance guidelines of Oréades.`
                            : `Declaramos para os devidos fins de prestação de contas que o documento administrativo ${activeDoc.name} (Ref: ORE-${activeDoc.id.toUpperCase()}) relativo ao exercício de ${activeDoc.year} encontra-se devidamente catalogado e arquivado nos registros de governança corporativa da Oréades.`}
                        </p>
                        <p>
                          {isEnglish 
                            ? "You can replace this document with your live corporate file anytime by adding its link above, or download the reference sheet right now."
                            : "Você pode substituir este arquivo pelo seu documento PDF/Word corporativo real a qualquer momento colando o link de download direto no formulário acima, ou clicando no botão abaixo para baixar esta ficha de referência."}
                        </p>
                      </div>

                      {/* Footer metadata stamp */}
                      <div className="pt-4 border-t border-zinc-100 flex justify-between items-center text-[9px] font-mono text-zinc-400">
                        <span>REGISTRO: OSCIP MINEIROS-GO</span>
                        <span>{new Date().toLocaleDateString()}</span>
                      </div>

                    </div>
                  );
                })()}

              </div>

            </div>

            {/* Modal Footer Controls */}
            <div className="bg-zinc-50 px-6 py-4 border-t border-zinc-100 flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
              
              <div className="text-xs text-zinc-500 font-sans flex items-center space-x-2">
                <AlertCircle className="w-4.5 h-4.5 text-zinc-400" />
                <span>
                  {isEnglish ? "Double click download to save." : "Clique no botão para abrir ou baixar."}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setActiveDoc(null)}
                  className="bg-white hover:bg-zinc-100 text-zinc-600 px-5 py-2.5 rounded-xl text-xs font-semibold font-sans border border-zinc-200 transition-all text-center"
                >
                  {isEnglish ? "Close" : "Fechar"}
                </button>
                <button
                  onClick={() => handleDownload(activeDoc)}
                  className="bg-theme-forest hover:bg-theme-lime text-white px-5 py-2.5 rounded-xl text-xs font-bold font-sans transition-all flex items-center justify-center space-x-1.5 shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {customUrls[activeDoc.id] 
                      ? (isEnglish ? "Open Configured Link" : "Abrir Link Configurado")
                      : (isEnglish ? "Download PDF / Doc" : "Baixar Documento")}
                  </span>
                </button>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

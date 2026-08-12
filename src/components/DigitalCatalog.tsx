import React, { useState, useMemo } from "react";
import { 
  CATALOG_ITEMS, 
  CatalogItem 
} from "../data/catalog";
import { 
  Search, 
  Filter, 
  Sprout, 
  MapPin, 
  BookOpen, 
  ShoppingBag, 
  CheckCircle2, 
  Info, 
  Send, 
  X, 
  Sparkles, 
  FileText, 
  ChevronRight, 
  Download, 
  Share2, 
  PhoneCall, 
  ArrowRight,
  ShieldAlert,
  TreePine,
  Camera
} from "lucide-react";

interface DigitalCatalogProps {
  isEnglish?: boolean;
}

export default function DigitalCatalog({ isEnglish = false }: DigitalCatalogProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const [requestItem, setRequestItem] = useState<CatalogItem | null>(null);

  // Form state for inquiry / order
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [orderCode, setOrderCode] = useState("");
  const [quantity, setQuantity] = useState("10");
  const [purpose, setPurpose] = useState("Reflorestamento APP / Reserva Legal");
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [userCity, setUserCity] = useState("Mineiros / GO");
  const [userNotes, setUserNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter items based on search and category
  const filteredItems = useMemo(() => {
    return CATALOG_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;

      const query = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.titleEn.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        (item.scientificName && item.scientificName.toLowerCase().includes(query)) ||
        item.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const handleOpenRequest = (item: CatalogItem) => {
    setRequestItem(item);
    setFormSubmitted(false);
    setQuantity(item.category === "mudas" ? "20" : "1");
    setPurpose(item.category === "mudas" ? "Reflorestamento APP / Reserva Legal" : "Consulta Técnica / Uso Pessoal");
  };

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const randomId = Math.floor(1000 + Math.random() * 9000);
      setOrderCode(`ORD-2026-${randomId}`);
      setFormSubmitted(true);
    }, 800);
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500 pb-12">
      
      {/* 1. Header Hero Banner */}
      <section className="relative rounded-3xl bg-theme-dark text-white overflow-hidden shadow-2xl border border-theme-forest/40 p-6 sm:p-10 lg:p-12">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1920')" }}
        />
        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="inline-flex items-center space-x-2 bg-theme-lime/20 border border-theme-lime/40 text-theme-lime px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>{isEnglish ? "Official Digital Catalog" : "Catálogo Digital Oficial"}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-serif tracking-tight text-white leading-tight">
            {isEnglish
              ? "Products, Services & Native Biodiversity of the Cerrado"
              : "Mudas, Serviços SIG & Produtos da Sociobiodiversidade"}
          </h1>

          <p className="text-emerald-100/80 text-base sm:text-lg leading-relaxed max-w-3xl font-sans">
            {isEnglish
              ? "Explore our portfolio of native Cerrado seedlings and seeds, specialized geoprocessing and GIS mapping services, technical field guides, and sustainable community products from Mineiros and southwestern Goiás."
              : "Explore nosso acervo completo de mudas e sementes nativas do Cerrado, serviços especializados de geoprocessamento e mapeamentos SIG, manuais de restauração ecológica e produtos sustentáveis gerados pelas comunidades do entorno do Parque Nacional das Emas."}
          </p>

          {/* Key Metrics / Category Highlights */}
          <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 border-t border-white/10">
            <div className="bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
              <div className="flex items-center space-x-2 text-theme-lime font-bold text-lg font-serif">
                <Sprout className="w-5 h-5 shrink-0" />
                <span>120+ Espécies</span>
              </div>
              <p className="text-[11px] text-emerald-100/60 mt-0.5">Mudas & Sementes Nativas</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
              <div className="flex items-center space-x-2 text-theme-lime font-bold text-lg font-serif">
                <MapPin className="w-5 h-5 shrink-0" />
                <span>Serviços SIG</span>
              </div>
              <p className="text-[11px] text-emerald-100/60 mt-0.5">CAR, PRAD & Drones RTK</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
              <div className="flex items-center space-x-2 text-theme-lime font-bold text-lg font-serif">
                <BookOpen className="w-5 h-5 shrink-0" />
                <span>Guias & PDF</span>
              </div>
              <p className="text-[11px] text-emerald-100/60 mt-0.5">Download Gratuito</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
              <div className="flex items-center space-x-2 text-theme-lime font-bold text-lg font-serif">
                <ShoppingBag className="w-5 h-5 shrink-0" />
                <span>Comércio Justo</span>
              </div>
              <p className="text-[11px] text-emerald-100/60 mt-0.5">Comunidades de Mineiros</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Controls & Search Filter Section */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-emerald-100/80 space-y-6">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                isEnglish
                  ? "Search by species, scientific name, code (e.g. MUD-001) or service..."
                  : "Buscar por espécie, nome científico, código (ex: MUD-001, SIG-101) ou serviço..."
              }
              className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-theme-lime focus:border-transparent transition-all placeholder:text-gray-400"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Results Counter */}
          <div className="text-xs font-bold text-gray-500 bg-gray-100 px-4 py-3 rounded-xl flex items-center space-x-2 shrink-0">
            <Filter className="w-4 h-4 text-theme-forest" />
            <span>
              {isEnglish
                ? `${filteredItems.length} items found`
                : `${filteredItems.length} itens encontrados`}
            </span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-thin">
          {[
            { id: "all", label: "Todos os Itens", labelEn: "All Items", icon: Sparkles },
            { id: "mudas", label: "Mudas & Sementes", labelEn: "Seedlings & Seeds", icon: Sprout },
            { id: "geoprocessamento", label: "Serviços SIG", labelEn: "GIS Services", icon: MapPin },
            { id: "publicacoes", label: "Guias & Publicações", labelEn: "Guides & Books", icon: BookOpen },
            { id: "albuns", label: "Álbuns Fotográficos (2)", labelEn: "Photo Albums (2)", icon: Camera },
            { id: "sociobiodiversidade", label: "Sociobiodiversidade", labelEn: "Sociobiodiversity", icon: ShoppingBag },
          ].map((cat) => {
            const Icon = cat.icon;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold font-sans whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-theme-lime text-black shadow-sm font-extrabold scale-[1.02]"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-black"
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? "text-black" : "text-gray-500"}`} />
                <span>{isEnglish ? cat.labelEn : cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Catalog Grid Display */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 space-y-4">
          <Info className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="text-xl font-bold font-serif text-gray-800">
            {isEnglish ? "No items match your search" : "Nenhum item encontrado"}
          </h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            {isEnglish
              ? "Try adjusting your keywords or clearing the category filter to view all available items."
              : "Tente buscar por termos mais genéricos ou limpe o filtro de categorias para ver todos os itens do catálogo."}
          </p>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("all");
            }}
            className="px-5 py-2.5 bg-theme-dark text-white rounded-xl text-xs font-bold hover:bg-black transition-all"
          >
            {isEnglish ? "Reset Filters" : "Limpar Filtros"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-3xl border border-emerald-100/90 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Image Banner */}
                <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                  <img
                    src={item.imageUrl}
                    alt={isEnglish ? item.titleEn : item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                  {/* Code Badge */}
                  <span className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-white font-mono text-[10px] font-bold px-2.5 py-1 rounded-lg border border-white/20">
                    {item.code}
                  </span>

                  {/* Category Badge */}
                  {item.badge && (
                    <span className="absolute top-3 right-3 bg-theme-lime text-black font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      {item.badge}
                    </span>
                  )}

                  {/* Scientific Name / Tag */}
                  {item.scientificName && (
                    <span className="absolute bottom-3 left-3 right-3 text-white/90 text-xs italic font-serif truncate">
                      {item.scientificName}
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-theme-forest uppercase tracking-wider">
                    <span>{isEnglish ? item.categoryLabelEn : item.categoryLabel}</span>
                  </div>

                  <h3 className="text-lg font-bold font-serif text-gray-900 group-hover:text-theme-forest transition-colors line-clamp-2">
                    {isEnglish ? item.titleEn : item.title}
                  </h3>

                  <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed font-sans">
                    {isEnglish ? item.descriptionEn : item.description}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-5 pt-0 space-y-3 border-t border-gray-100 mt-2">
                <div className="flex items-center justify-between pt-3">
                  <span className="text-xs font-extrabold text-theme-dark bg-emerald-50 border border-emerald-200/80 px-3 py-1.5 rounded-xl">
                    {item.priceOrStatus}
                  </span>
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="text-xs font-bold text-theme-forest hover:text-theme-lime flex items-center space-x-1 transition-colors cursor-pointer"
                  >
                    <span>{isEnglish ? "Specs" : "Ficha Técnica"}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="w-full py-2.5 px-3 rounded-xl border border-gray-200 hover:border-theme-forest text-gray-700 hover:text-theme-forest text-xs font-bold transition-all text-center cursor-pointer"
                  >
                    {isEnglish ? "Details" : "Detalhes"}
                  </button>
                  
                  <button
                    onClick={() => handleOpenRequest(item)}
                    className="w-full py-2.5 px-3 rounded-xl bg-theme-lime hover:bg-emerald-500 text-black font-bold text-xs transition-all text-center shadow-sm cursor-pointer flex items-center justify-center space-x-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isEnglish ? "Inquire" : "Solicitar"}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. Technical Specs Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-emerald-100 p-6 sm:p-8 space-y-6 relative">
            
            {/* Close button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Header info */}
            <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-5">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shrink-0 border border-gray-200 shadow-sm"
              />
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center space-x-2">
                  <span className="bg-black text-white font-mono text-[10px] font-bold px-2.5 py-0.5 rounded">
                    {selectedItem.code}
                  </span>
                  <span className="text-xs font-bold text-theme-forest uppercase tracking-wider">
                    {isEnglish ? selectedItem.categoryLabelEn : selectedItem.categoryLabel}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-gray-900 leading-snug">
                  {isEnglish ? selectedItem.titleEn : selectedItem.title}
                </h2>
                {selectedItem.scientificName && (
                  <p className="text-sm italic text-gray-600 font-serif">
                    {selectedItem.scientificName}
                  </p>
                )}
                <div className="pt-1">
                  <span className="inline-block bg-emerald-100 text-theme-dark font-extrabold text-xs px-3 py-1 rounded-lg">
                    {selectedItem.priceOrStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2 border-t border-gray-100 pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-sans">
                {isEnglish ? "Overview & Ecological Role" : "Visão Geral e Relevância Ecológica"}
              </h4>
              <p className="text-sm text-gray-700 leading-relaxed font-sans">
                {isEnglish ? selectedItem.longDetailsEn : selectedItem.longDetails}
              </p>
            </div>

            {/* Technical Specifications Table */}
            <div className="space-y-2 border-t border-gray-100 pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-sans">
                {isEnglish ? "Technical Specifications" : "Especificações Técnicas"}
              </h4>
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-2.5 text-xs font-sans">
                {selectedItem.specs.map((spec, idx) => (
                  <div key={idx} className="flex items-center justify-between border-b border-gray-200/60 pb-2 last:border-none last:pb-0">
                    <span className="text-gray-500 font-medium">
                      {isEnglish ? spec.labelEn : spec.label}
                    </span>
                    <span className="text-gray-900 font-bold text-right">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => {
                  const item = selectedItem;
                  setSelectedItem(null);
                  handleOpenRequest(item);
                }}
                className="w-full sm:flex-1 py-3.5 px-6 rounded-2xl bg-theme-lime hover:bg-emerald-500 text-black font-extrabold text-sm shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isEnglish ? "Request Proposal / Reserve Item" : "Solicitar Proposta / Reservar Item"}
                </span>
              </button>

              <button
                onClick={() => setSelectedItem(null)}
                className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm transition-all cursor-pointer"
              >
                {isEnglish ? "Close" : "Fechar"}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 5. Inquiry / Order Request Modal */}
      {requestItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-emerald-100 p-6 sm:p-8 relative">
            
            {/* Close button */}
            <button
              onClick={() => setRequestItem(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {formSubmitted ? (
              <div className="text-center py-6 space-y-6 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-emerald-100 text-theme-forest rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10 text-theme-forest" />
                </div>

                <div className="space-y-2">
                  <span className="bg-emerald-50 text-theme-forest font-mono text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
                    Protocolo: {orderCode}
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-gray-900">
                    {isEnglish ? "Solicitation Received!" : "Solicitação Enviada com Sucesso!"}
                  </h3>
                  <p className="text-xs text-gray-600 max-w-md mx-auto font-sans leading-relaxed">
                    {isEnglish
                      ? `Thank you, ${userName}! Your request for "${requestItem.title}" has been registered. Our technical team from Oréades in Mineiros-GO will contact you within 24 business hours.`
                      : `Obrigado, ${userName}! Sua solicitação para "${requestItem.title}" foi registrada com sucesso. Nossa equipe técnica da Oréades em Mineiros-GO entrará em contato em até 24h úteis.`}
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-2xl text-left space-y-2 border border-gray-100 text-xs font-sans">
                  <div className="flex justify-between text-gray-500">
                    <span>Item:</span>
                    <span className="font-bold text-gray-800">{requestItem.title}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Código:</span>
                    <span className="font-mono font-bold text-gray-800">{requestItem.code}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>E-mail informado:</span>
                    <span className="font-bold text-gray-800">{userEmail}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Telefone:</span>
                    <span className="font-bold text-gray-800">{userPhone || "(Não informado)"}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setRequestItem(null)}
                    className="w-full py-3.5 px-6 rounded-2xl bg-theme-dark text-white font-bold text-sm hover:bg-black transition-all cursor-pointer"
                  >
                    {isEnglish ? "Back to Catalog" : "Voltar ao Catálogo"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSendInquiry} className="space-y-5">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="bg-theme-lime text-black font-mono text-[10px] font-bold px-2.5 py-0.5 rounded">
                      {requestItem.code}
                    </span>
                    <span className="text-xs font-bold text-theme-forest uppercase tracking-wider">
                      {isEnglish ? "Direct Inquiry" : "Solicitação Direta"}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-serif text-gray-900">
                    {requestItem.title}
                  </h3>
                  <p className="text-xs text-gray-500 font-sans">
                    Preencha os dados abaixo para receber uma cotação, reserva de mudas ou atendimento técnico especializado da Oréades.
                  </p>
                </div>

                {/* Specific field for quantity/scope */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 font-sans">
                      {requestItem.category === "mudas" 
                        ? "Quantidade de Mudas / Sementes" 
                        : requestItem.category === "geoprocessamento"
                        ? "Área da Propriedade (Hectares)"
                        : "Quantidade de Exemplares"}
                    </label>
                    <input
                      type="text"
                      required
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="Ex: 50 mudas ou 100 ha"
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-theme-lime"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 font-sans">
                      Finalidade Principal
                    </label>
                    <select
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-theme-lime"
                    >
                      <option value="Reflorestamento APP / Reserva Legal">Reflorestamento APP / Reserva Legal</option>
                      <option value="Adequação Ambiental RURAL (CAR / PRAD)">Adequação Ambiental RURAL (CAR / PRAD)</option>
                      <option value="Projeto de Educação ou Pesquisa">Projeto de Educação ou Pesquisa</option>
                      <option value="Jardim / Agrofloresta Pessoal">Jardim / Agrofloresta Pessoal</option>
                      <option value="Consumo de Produtos da Sociobiodiversidade">Consumo Sustentável</option>
                    </select>
                  </div>
                </div>

                {/* Personal Information */}
                <div className="space-y-3 pt-2 border-t border-gray-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-sans">
                    Seus Dados de Contato
                  </h4>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 font-sans">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="Seu nome ou nome da empresa"
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-theme-lime"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1 font-sans">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        required
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        placeholder="seu.email@exemplo.com"
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-theme-lime"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1 font-sans">
                        Telefone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={userPhone}
                        onChange={(e) => setUserPhone(e.target.value)}
                        placeholder="(64) 99999-0000"
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-theme-lime"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 font-sans">
                      Município / Estado
                    </label>
                    <input
                      type="text"
                      value={userCity}
                      onChange={(e) => setUserCity(e.target.value)}
                      placeholder="Ex: Mineiros - GO"
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-theme-lime"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1 font-sans">
                      Observações ou Dúvidas Adicionais
                    </label>
                    <textarea
                      rows={2}
                      value={userNotes}
                      onChange={(e) => setUserNotes(e.target.value)}
                      placeholder="Descreva detalhes específicos do seu projeto..."
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-theme-lime"
                    />
                  </div>
                </div>

                <div className="pt-3 flex items-center space-x-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-2xl bg-theme-lime hover:bg-emerald-500 text-black font-extrabold text-sm shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Enviar Solicitação à Oréades</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* 6. Information Banner for Environmental Partnerships */}
      <section className="rounded-3xl bg-emerald-900 text-white p-8 sm:p-10 border border-emerald-700/60 shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2 text-theme-lime text-xs font-bold uppercase tracking-wider">
              <TreePine className="w-4 h-4" />
              <span>{isEnglish ? "Support & Partnerships" : "Parcerias & Apoio Técnico"}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
              {isEnglish 
                ? "Need customized native seedlings or GIS surveys for your property?" 
                : "Precisa de lote específico de mudas ou mapeamento de grande porte?"}
            </h3>
            <p className="text-emerald-100/80 text-sm font-sans leading-relaxed">
              {isEnglish
                ? "Our technical team works directly with rural producers, municipalities, and companies in Goiás to plan environmental compensation, forest restoration, and hydrographic basin recovery."
                : "Nossa equipe técnica atua diretamente com produtores rurais, prefeituras e empresas no Sudoeste Goiano no planejamento de compensação ambiental, restauração de matas ciliares e diagnóstico de bacias hidrográficas."}
            </p>
          </div>

          <div className="shrink-0 w-full md:w-auto">
            <a
              href="mailto:contato@oreades.org.br?subject=Consulta%20Catálogo%20Digital%20Oréades"
              className="inline-flex items-center justify-center space-x-2 w-full md:w-auto px-6 py-4 rounded-2xl bg-theme-lime hover:bg-emerald-400 text-black font-extrabold text-sm shadow-md transition-all cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{isEnglish ? "Talk to Technical Staff" : "Falar com Equipe Técnica"}</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

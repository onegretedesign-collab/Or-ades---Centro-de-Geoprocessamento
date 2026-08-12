import React, { useState, useRef, useEffect } from "react";
import { Compass, Menu, X, Globe, MessageSquare, ChevronDown, Download, Handshake, Camera, Users, Layers, GraduationCap, FolderKanban, BookOpen, Leaf } from "lucide-react";

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isEnglish: boolean;
  setIsEnglish: (val: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (val: boolean) => void;
}

export default function Header({
  currentTab,
  setCurrentTab,
  isEnglish,
  setIsEnglish,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}: HeaderProps) {
  const [isMoreOpen, setIsMoreOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const menuItems = [
    { id: "home", label: "Início", labelEn: "Home" },
    { id: "about", label: "Quem Somos", labelEn: "About Us" },
    { id: "gis", label: "Geoprocessamento", labelEn: "Geoprocessing" },
    { id: "publications", label: "Publicações", labelEn: "Publications" },
  ];

  const moreItems = [
    { id: "carbon", label: "Carbono", labelEn: "Carbon Offset", icon: Leaf },
    { id: "projects", label: "Projetos", labelEn: "Projects", icon: FolderKanban },
    { id: "catalog", label: "Catálogo Digital", labelEn: "Digital Catalog", icon: BookOpen },
    { id: "downloads", label: "Download", labelEn: "Downloads", icon: Download },
    { id: "partners", label: "Parceiros", labelEn: "Partners", icon: Handshake },
    { id: "gallery", label: "Galeria de Fotos", labelEn: "Photo Gallery", icon: Camera },
    { id: "team", label: "Equipe", labelEn: "Team", icon: Users },
    { id: "programs", label: "Programas", labelEn: "Programs", icon: Layers },
    { id: "environmental-education", label: "Educação Ambiental", labelEn: "Environmental Education", icon: GraduationCap },
  ];

  const isMoreActive = moreItems.some((item) => item.id === currentTab);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-theme-lime border-b border-black/10 text-black shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer transition-opacity hover:opacity-90" 
            onClick={() => setCurrentTab("home")}
            title="Oréades - Centro de Geoprocessamento"
          >
            <img 
              src="https://i.postimg.cc/HxhKBXtb/LOGO.png" 
              alt="Oréades - Centro de Geoprocessamento" 
              className="h-12 sm:h-14 w-auto max-w-[220px] sm:max-w-[280px] object-contain py-1"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-3.5 xl:space-x-5 font-medium text-xs xl:text-sm uppercase tracking-wider">
            {menuItems.map((item) => {
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentTab(item.id);
                    setIsMoreOpen(false);
                  }}
                  className={`relative py-2 transition-colors font-sans cursor-pointer ${
                    active 
                      ? "text-black font-extrabold" 
                      : "text-black/80 hover:text-black font-bold"
                  }`}
                >
                  {isEnglish ? item.labelEn : item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-black rounded-full" />
                  )}
                </button>
              );
            })}

            {/* Cascade / Dropdown 'Veja mais' Button */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsMoreOpen(!isMoreOpen)}
                className={`flex items-center space-x-1.5 py-2 px-3.5 rounded-xl transition-all font-sans cursor-pointer ${
                  isMoreActive || isMoreOpen
                    ? "bg-black text-theme-lime font-extrabold shadow-sm"
                    : "bg-black/15 text-black hover:bg-black/25 font-bold"
                }`}
              >
                <span>{isEnglish ? "See More" : "Veja Mais"}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isMoreOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Cascade Dropdown Card */}
              {isMoreOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl py-2 z-50 text-white animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-4 py-2 border-b border-zinc-800 text-[10px] font-mono font-bold text-theme-lime uppercase tracking-wider">
                    {isEnglish ? "More Pages" : "Mais Seções & Páginas"}
                  </div>

                  <div className="py-1">
                    {moreItems.map((subItem) => {
                      const Icon = subItem.icon;
                      const active = currentTab === subItem.id;
                      return (
                        <button
                          key={subItem.id}
                          onClick={() => {
                            setCurrentTab(subItem.id);
                            setIsMoreOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 flex items-center space-x-3 text-xs font-sans transition-all cursor-pointer ${
                            active
                              ? "bg-theme-lime text-black font-extrabold"
                              : "text-zinc-200 hover:bg-zinc-800 hover:text-white"
                          }`}
                        >
                          <Icon className={`w-4 h-4 shrink-0 ${active ? "text-black" : "text-theme-lime"}`} />
                          <span>{isEnglish ? subItem.labelEn : subItem.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

          </nav>

          {/* Right Header Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            
            {/* AI Assistant Call to Action */}
            <button
              onClick={() => setCurrentTab("chat")}
              className={`flex items-center space-x-2 px-4.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                currentTab === "chat"
                  ? "bg-black text-theme-lime border-black shadow-sm"
                  : "bg-black text-white border-black hover:bg-zinc-800"
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 text-theme-lime" />
              <span>Pergunte à IA</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center space-x-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-black hover:text-zinc-800 p-2 focus:outline-none cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-theme-lime border-t border-black/10 py-4 px-4 space-y-2 max-h-[85vh] overflow-y-auto shadow-2xl">
          {menuItems.map((item) => {
            const active = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl text-base transition-all cursor-pointer ${
                  active 
                    ? "text-black bg-black/15 font-extrabold" 
                    : "text-black/90 hover:text-black hover:bg-black/10 font-bold"
                }`}
              >
                {isEnglish ? item.labelEn : item.label}
              </button>
            );
          })}

          {/* Mobile Veja Mais Header */}
          <div className="pt-3 border-t border-black/10">
            <div className="px-4 py-1 text-xs font-mono font-extrabold uppercase text-black/70 tracking-wider">
              {isEnglish ? "See More Pages" : "Veja Mais - Outras Seções"}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2">
              {moreItems.map((subItem) => {
                const Icon = subItem.icon;
                const active = currentTab === subItem.id;
                return (
                  <button
                    key={subItem.id}
                    onClick={() => {
                      setCurrentTab(subItem.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold flex items-center space-x-2 transition-all cursor-pointer ${
                      active
                        ? "bg-black text-theme-lime font-extrabold"
                        : "bg-black/10 text-black hover:bg-black/20"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{isEnglish ? subItem.labelEn : subItem.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-black/10 flex flex-col space-y-2">
            <button
              onClick={() => {
                setCurrentTab("chat");
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl bg-black text-white font-bold hover:bg-zinc-800 transition-all text-sm uppercase tracking-wider cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-theme-lime" />
              <span>{isEnglish ? "Ask Cerrado AI" : "Falar com Assistente IA"}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

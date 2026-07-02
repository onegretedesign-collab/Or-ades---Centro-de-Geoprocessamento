import React from "react";
import { Compass, Menu, X, Globe, MessageSquare } from "lucide-react";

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
  const menuItems = [
    { id: "home", label: "Início", labelEn: "Home" },
    { id: "about", label: "Quem Somos", labelEn: "About Us" },
    { id: "projects", label: "Projetos", labelEn: "Projects" },
    { id: "gis", label: "Geoprocessamento", labelEn: "Geoprocessing" },
    { id: "publications", label: "Publicações", labelEn: "Publications" },
    { id: "donate", label: "Apoiar", labelEn: "Support Us" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-theme-forest text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentTab("home")}>
            <div className="w-10 h-10 bg-theme-lime rounded-xl flex items-center justify-center font-extrabold text-2xl text-white shadow-sm shadow-emerald-950/10">
              O
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black font-sans tracking-tight leading-none text-white">
                ORÉADES
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-85 text-emerald-100 font-sans mt-0.5">
                {isEnglish ? "Geoprocessing Center" : "Centro de Geoprocessamento"}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6 font-medium text-sm uppercase tracking-wider">
            {menuItems.map((item) => {
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`relative py-2 transition-colors font-semibold font-sans ${
                    active 
                      ? "text-theme-lime font-bold" 
                      : "text-white/90 hover:text-theme-lime"
                  }`}
                >
                  {isEnglish ? item.labelEn : item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-theme-lime rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Header Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            
            {/* AI Assistant Call to Action */}
            <button
              onClick={() => setCurrentTab("chat")}
              className={`flex items-center space-x-2 px-4.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
                currentTab === "chat"
                  ? "bg-white text-theme-forest border-white shadow-sm"
                  : "bg-transparent border-white/30 text-white hover:bg-white hover:text-theme-forest hover:border-white"
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{isEnglish ? "Ask Cerrado AI" : "Pergunte à IA"}</span>
            </button>

            {/* Language Selector */}
            <button
              onClick={() => setIsEnglish(!isEnglish)}
              className="flex items-center space-x-1 px-3 py-2 rounded-xl border border-white/20 text-white/90 hover:text-white hover:bg-white/10 text-xs font-mono font-bold"
            >
              <Globe className="w-3.5 h-3.5 text-theme-lime" />
              <span>{isEnglish ? "PT-BR" : "EN-US"}</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center space-x-3">
            {/* Quick Language Toggle on Mobile */}
            <button
              onClick={() => setIsEnglish(!isEnglish)}
              className="px-2.5 py-1.5 rounded-lg border border-white/20 text-white text-xs font-mono flex items-center space-x-1"
            >
              <Globe className="w-3.5 h-3.5 text-theme-lime" />
              <span>{isEnglish ? "PT" : "EN"}</span>
            </button>
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-theme-lime p-2 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-theme-forest border-t border-white/10 py-4 px-4 space-y-2">
          {menuItems.map((item) => {
            const active = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                  active 
                    ? "text-theme-lime bg-black/10 font-bold" 
                    : "text-white/95 hover:text-theme-lime hover:bg-white/5"
                }`}
              >
                {isEnglish ? item.labelEn : item.label}
              </button>
            );
          })}
          <div className="pt-3 border-t border-white/10 flex flex-col space-y-2">
            <button
              onClick={() => {
                setCurrentTab("chat");
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl bg-theme-lime text-white font-bold hover:bg-white hover:text-theme-forest transition-all text-sm uppercase tracking-wider"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{isEnglish ? "Ask Cerrado AI" : "Falar com Assistente IA"}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

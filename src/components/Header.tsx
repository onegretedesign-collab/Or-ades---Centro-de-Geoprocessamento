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
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-zinc-900 border-b border-zinc-800/80 text-white shadow-md">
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
              <span>Pergunte à IA</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center space-x-3">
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
        <div className="lg:hidden bg-zinc-900 border-t border-white/10 py-4 px-4 space-y-2 max-h-[85vh] overflow-y-auto shadow-2xl">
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

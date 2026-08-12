/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import MapSandbox from "./components/MapSandbox";
import DigitalCatalog from "./components/DigitalCatalog";
import Publications from "./components/Publications";
import Donate from "./components/Donate";
import AIChat from "./components/AIChat";
import Transparency from "./components/Transparency";
import Downloads from "./components/Downloads";
import Partners from "./components/Partners";
import PhotoGallery from "./components/PhotoGallery";
import Team from "./components/Team";
import Programs from "./components/Programs";
import EnvironmentalEducation from "./components/EnvironmentalEducation";
import CarbonCredits from "./components/CarbonCredits";
import { MessageSquare, ArrowUp, Compass, Heart } from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");
  const isEnglish = false;
  const setIsEnglish = () => {};
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Scroll position monitor for floating actions
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth back to top helper
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Switch tab and automatically scroll to top for seamless experience
  const handleTabChange = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const renderActiveTab = () => {
    switch (currentTab) {
      case "home":
        return <Home setCurrentTab={handleTabChange} isEnglish={isEnglish} />;
      case "about":
        return <About isEnglish={isEnglish} />;
      case "projects":
        return <Projects isEnglish={isEnglish} />;
      case "gis":
        return <MapSandbox isEnglish={isEnglish} />;
      case "catalog":
        return <DigitalCatalog isEnglish={isEnglish} />;
      case "publications":
        return <Publications isEnglish={isEnglish} />;
      case "transparency":
        return <Transparency isEnglish={isEnglish} />;
      case "downloads":
        return <Downloads isEnglish={isEnglish} />;
      case "partners":
        return <Partners isEnglish={isEnglish} />;
      case "gallery":
        return <PhotoGallery isEnglish={isEnglish} />;
      case "team":
        return <Team isEnglish={isEnglish} />;
      case "programs":
        return <Programs isEnglish={isEnglish} />;
      case "environmental-education":
        return <EnvironmentalEducation isEnglish={isEnglish} />;
      case "carbon":
        return <CarbonCredits isEnglish={isEnglish} />;
      case "donate":
        return <Donate isEnglish={isEnglish} />;
      case "chat":
        return <AIChat isEnglish={isEnglish} />;
      default:
        return <Home setCurrentTab={handleTabChange} isEnglish={isEnglish} />;
    }
  };

  return (
    <div id="oreades-app" className="min-h-screen bg-theme-bg text-theme-dark flex flex-col font-sans selection:bg-theme-lime selection:text-white overflow-x-hidden">
      
      {/* 1. Sticky Navigation Header */}
      <Header
        currentTab={currentTab}
        setCurrentTab={handleTabChange}
        isEnglish={isEnglish}
        setIsEnglish={setIsEnglish}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* 2. Main Page Content (Staggered transition wrapper) */}
      <main className={`flex-grow w-full ${currentTab === "home" ? "py-0" : "max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10"}`}>
        <div className="transition-opacity duration-300">
          {renderActiveTab()}
        </div>
      </main>

      {/* 3. Global Footer */}
      <Footer setCurrentTab={handleTabChange} isEnglish={isEnglish} />

      {/* 4. Floating Action Buttons */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col space-y-2.5 items-end">
        {/* Persistent float Apoiar button (Floating Donate) */}
        {currentTab !== "donate" && (
          <button
            onClick={() => handleTabChange("donate")}
            className="flex items-center space-x-2 px-3.5 py-3 sm:px-5 sm:py-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-lg hover:scale-105 active:scale-95 transition-all group border border-amber-400/20 cursor-pointer"
            title="Apoiar a Oréades"
          >
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-white text-white animate-pulse" />
            <span className="text-xs sm:text-sm font-sans tracking-wide">
              Apoiar a Causa
            </span>
          </button>
        )}

        {/* Persistent float AI floating pill */}
        {currentTab !== "chat" && (
          <button
            onClick={() => handleTabChange("chat")}
            className="flex items-center space-x-2 px-3.5 py-3 sm:px-5 sm:py-4 rounded-2xl bg-theme-lime text-white font-bold shadow-lg hover:bg-theme-forest hover:scale-105 active:scale-95 transition-all group cursor-pointer"
            title="Pergunte à IA"
          >
            <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
            <span className="text-xs sm:text-sm font-sans tracking-wide">
              Pergunte à IA
            </span>
          </button>
        )}

        {/* Scroll back to top */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="p-3 sm:p-3.5 rounded-full bg-white border border-emerald-100 text-theme-forest hover:text-theme-lime hover:border-emerald-300 shadow-lg backdrop-blur-md transition-all hover:scale-110 active:scale-95 cursor-pointer"
            title="Voltar ao Topo"
          >
            <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
          </button>
        )}
      </div>

    </div>
  );
}

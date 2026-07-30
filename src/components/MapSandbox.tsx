import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Layers, MapPin, Eye, Info, Check, RefreshCw, AlertTriangle, Compass } from "lucide-react";

interface MapLayer {
  id: string;
  name: string;
  nameEn: string;
  color: string;
  description: string;
  descriptionEn: string;
}

interface MapFeature {
  id: string;
  name: string;
  nameEn: string;
  type: string;
  typeEn: string;
  municipality: string;
  lat: string;
  lng: string;
  status: string;
  statusEn: string;
  area: string;
  x: number; // Percentage coordinate
  y: number;
}

interface MapSandboxProps {
  isEnglish: boolean;
}

export default function MapSandbox({ isEnglish }: MapSandboxProps) {
  const [selectedLayers, setSelectedLayers] = useState<string[]>(["base", "conservation", "rivers"]);
  const [selectedFeature, setSelectedFeature] = useState<MapFeature | null>(null);
  const [customCoord, setCustomCoord] = useState<{ lat: string; lng: string; x: number; y: number } | null>(null);

  const layers: MapLayer[] = [
    {
      id: "conservation",
      name: "Unidades de Conservação (P. N. das Emas)",
      nameEn: "Conservation Units (Emas Nat. Park)",
      color: "border-amber-500 bg-amber-500/10",
      description: "Delimitação oficial de áreas protegidas por lei federal onde a Oréades desenvolve monitoramento.",
      descriptionEn: "Official delineation of federal protected areas where Oréades conducts monitoring."
    },
    {
      id: "rivers",
      name: "Hidrografia e Nascentes Protegidas",
      nameEn: "Hydrography & Protected Springs",
      color: "border-sky-400 bg-sky-400/20",
      description: "Mapeamento e monitoramento de nascentes, córregos (incluindo Jacuba) e bacias hidrográficas.",
      descriptionEn: "Mapping and monitoring of water springs, creeks (including Jacuba), and river basins."
    },
    {
      id: "corridors",
      name: "Corredores Ecológicos Planejados",
      nameEn: "Planned Ecological Corridors",
      color: "border-emerald-400 bg-emerald-400/15",
      description: "Zonas críticas mapeadas por algoritmos para conectar fragmentos florestais isolados.",
      descriptionEn: "Critical zones mapped by GIS algorithms to connect isolated forest fragments."
    },
    {
      id: "alerts",
      name: "Alertas de Desmatamento (Satelite)",
      nameEn: "Deforestation Alerts (Satellite)",
      color: "border-rose-500 bg-rose-500/25 animate-pulse",
      description: "Alertas em tempo real extraídos por radar e imagens Sentinel-2 para fiscalização imediata.",
      descriptionEn: "Real-time alerts extracted via radar and Sentinel-2 imagery for immediate inspection."
    }
  ];

  const features: MapFeature[] = [
    {
      id: "parque-emas",
      name: "Parque Nacional das Emas",
      nameEn: "Emas National Park",
      type: "Unidade de Conservação de Proteção Integral",
      typeEn: "Strict Nature Reserve",
      municipality: "Mineiros / Chapadão do Céu",
      lat: "18°06'23\" S",
      lng: "52°55'40\" W",
      status: "Protegido - Monitoramento Contínuo",
      statusEn: "Protected - Continuous Monitoring",
      area: "131.868 ha",
      x: 35,
      y: 65
    },
    {
      id: "nascente-jacuba",
      name: "Nascente Principal do Córrego Jacuba",
      nameEn: "Main Spring of Jacuba Creek",
      type: "Área de Preservação Permanente (APP) - Recuperada",
      typeEn: "Permanent Preservation Area (APP) - Restored",
      municipality: "Mineiros",
      lat: "17°35'12\" S",
      lng: "52°34'18\" W",
      status: "Restauração Florestal Concluída (Jacuba Vivo)",
      statusEn: "Forest Restoration Completed (Jacuba Vivo)",
      area: "12 ha",
      x: 62,
      y: 42
    },
    {
      id: "corredor-oeste",
      name: "Corredor Ecológico West-Goiás",
      nameEn: "West-Goiás Ecological Corridor",
      type: "Faixa de Conectividade de Biodiversidade",
      typeEn: "Biodiversity Connectivity Belt",
      municipality: "Mineiros",
      lat: "17°50'02\" S",
      lng: "52°48'11\" W",
      status: "Em Implementação - Parceria Privada",
      statusEn: "In Progress - Private Partnership",
      area: "3.200 ha",
      x: 48,
      y: 52
    },
    {
      id: "alerta-01",
      name: "Alerta de Desmatamento Recente #041",
      nameEn: "Recent Deforestation Alert #041",
      type: "Alerta de Supressão Vegetal - Sentinel-2",
      typeEn: "Vegetation Suppression Alert - Sentinel-2",
      municipality: "Santa Rita do Araguaia",
      lat: "17°58'44\" S",
      lng: "53°02'15\" W",
      status: "Fiscalização Acionada / Visita Técnica Agendada",
      statusEn: "Enforcement Notified / Technical Visit Scheduled",
      area: "14,5 ha",
      x: 20,
      y: 75
    },
    {
      id: "viveiro-semeando",
      name: "Viveiro Escola Semeando o Cerrado",
      nameEn: "Seeding the Cerrado Nursery School",
      type: "Centro de Germinação e Treinamento Comunitário",
      typeEn: "Germination and Community Training Center",
      municipality: "Mineiros",
      lat: "17°34'05\" S",
      lng: "52°33'10\" W",
      status: "Operação Total - 150.000 mudas/ano",
      statusEn: "Fully Operational - 150,000 seedlings/year",
      area: "1,5 ha",
      x: 72,
      y: 35
    }
  ];

  const toggleLayer = (layerId: string) => {
    if (selectedLayers.includes(layerId)) {
      setSelectedLayers(selectedLayers.filter((id) => id !== layerId));
    } else {
      setSelectedLayers([...selectedLayers, layerId]);
    }
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Check if clicked near an existing feature first
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    // Find closest feature within 5% radius
    const closest = features.find((f) => {
      const distance = Math.sqrt(Math.pow(f.x - clickX, 2) + Math.pow(f.y - clickY, 2));
      return distance < 6;
    });

    if (closest) {
      setSelectedFeature(closest);
      setCustomCoord(null);
    } else {
      // Create custom coordinate simulation
      const latSim = (17 + clickY / 100).toFixed(4);
      const lngSim = (52 + clickX / 100).toFixed(4);
      setCustomCoord({
        lat: `${latSim}° S`,
        lng: `${lngSim}° W`,
        x: clickX,
        y: clickY
      });
      setSelectedFeature(null);
    }
  };

  return (
    <div id="gis-interactive-sandbox" className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-emerald-100 rounded-3xl p-6 lg:p-8 shadow-sm">
      
      {/* Control Panel (left side) */}
      <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center space-x-3 text-theme-forest mb-3">
            <Layers className="w-6 h-6" />
            <h3 className="text-xl font-bold font-serif tracking-tight text-theme-dark">
              {isEnglish ? "GIS Layer Control" : "Painel de Geoprocessamento"}
            </h3>
          </div>
          <p className="text-sm text-zinc-600 mb-6">
            {isEnglish 
              ? "Toggle real layers of our cartographic base. Click on the map to query locations or inspect conservation indicators."
              : "Alterne as camadas oficiais de nossa base cartográfica. Clique no mapa para consultar coordenadas ou inspecionar indicadores."}
          </p>

          <div className="space-y-3">
            {layers.map((layer) => {
              const active = selectedLayers.includes(layer.id);
              return (
                <button
                  key={layer.id}
                  onClick={() => toggleLayer(layer.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-start space-x-3 ${
                    active
                      ? "bg-emerald-50/30 border-emerald-200 text-theme-dark shadow-sm"
                      : "bg-zinc-50 border-zinc-100 text-zinc-500 hover:border-emerald-100"
                  }`}
                >
                  <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border transition-all ${
                    active ? "bg-theme-lime border-theme-lime text-white" : "border-zinc-200"
                  }`}>
                    {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm flex items-center justify-between">
                      <span className={active ? "text-theme-dark font-bold" : "text-zinc-500"}>
                        {isEnglish ? layer.nameEn : layer.name}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      {isEnglish ? layer.descriptionEn : layer.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="bg-emerald-50/20 rounded-2xl p-4 border border-emerald-100/50 space-y-3 mt-6 lg:mt-0">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-400 uppercase tracking-wider pb-2 border-b border-emerald-100/50">
            <span>{isEnglish ? "Map Legend" : "Legenda SIG"}</span>
            <Compass className="w-4 h-4 text-theme-forest" />
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-zinc-600">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-amber-500"></span>
              <span>{isEnglish ? "Nat. Park" : "P.N. Emas"}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded bg-theme-lime"></span>
              <span>{isEnglish ? "Corridors" : "Corredores"}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-sky-400"></span>
              <span>{isEnglish ? "Springs" : "Nascentes"}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-rose-500 animate-pulse"></span>
              <span>{isEnglish ? "Alerts" : "Desmatamento"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* SVG Interactive Map (middle/right side) */}
      <div className="lg:col-span-8 flex flex-col space-y-4">
        <div className="relative aspect-[16/10] w-full bg-stone-50 border border-emerald-100 rounded-3xl overflow-hidden shadow-sm group cursor-crosshair">
          {/* Grid lines to resemble professional GIS mapping software */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5ebe5_1px,transparent_1px),linear-gradient(to_bottom,#e5ebe5_1px,transparent_1px)] bg-[size:4%_6.4%] opacity-60 pointer-events-none"></div>

          {/* Compass Rose overlay */}
          <div className="absolute top-4 right-4 pointer-events-none text-theme-forest bg-white/90 p-2.5 rounded-full border border-emerald-100 backdrop-blur-sm flex items-center justify-center shadow-sm">
            <div className="relative">
              <Compass className="w-10 h-10 animate-[spin_120s_linear_infinite]" />
              <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center font-bold text-[9px] text-theme-forest">N</div>
            </div>
          </div>

          {/* GIS coordinates status bar */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[11px] font-mono text-zinc-500 px-3.5 py-1.5 rounded-xl border border-emerald-100 flex items-center space-x-3 shadow-sm pointer-events-none">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-theme-lime opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-theme-lime"></span>
            </span>
            <span>{isEnglish ? "SATELLITE BASE: Sentinel-2A" : "BASE DE SATÉLITE: Sentinel-2A"}</span>
            <span className="text-zinc-200">|</span>
            <span>EPSG:4674 (SIRGAS 2000)</span>
          </div>

          {/* Map Area Canvas */}
          <div className="absolute inset-0" onClick={handleMapClick}>
            {/* SVG Base contours and layers */}
            <svg className="w-full h-full" viewBox="0 0 1000 625" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Sudoeste Goiano Base Contour (Simulated) */}
              <path
                d="M 100,50 C 300,30 450,90 600,60 C 750,30 900,100 950,250 C 990,380 850,500 780,550 C 650,600 500,530 350,580 C 150,620 50,500 80,350 C 110,200 40,80 100,50 Z"
                fill="#f0f5f0"
                stroke="#a8c3a8"
                strokeWidth="2"
                className="transition-colors duration-500"
              />

              {/* SAVANNAH BASE VEGETATION COVER */}
              <path
                d="M 120,80 C 220,100 350,110 400,200 C 450,280 320,380 250,320 C 180,260 120,240 100,150 Z"
                fill="#cce2cc"
                opacity="0.3"
              />
              <path
                d="M 620,180 C 750,120 850,220 880,320 C 910,420 800,480 720,440 C 650,400 580,320 620,180 Z"
                fill="#cce2cc"
                opacity="0.4"
              />

              {/* LAYER: Planned Ecological Corridors */}
              {selectedLayers.includes("corridors") && (
                <g className="opacity-80">
                  <motion.path
                     initial={{ pathLength: 0 }}
                     animate={{ pathLength: 1 }}
                     transition={{ duration: 1.5 }}
                     d="M 350,406 L 480,325 L 620,262"
                     stroke="#10b981"
                     strokeWidth="18"
                     strokeLinecap="round"
                     strokeDasharray="4 8"
                     opacity="0.25"
                  />
                  <motion.path
                     initial={{ pathLength: 0 }}
                     animate={{ pathLength: 1 }}
                     transition={{ duration: 1.5 }}
                     d="M 350,406 L 200,470 L 110,250"
                     stroke="#10b981"
                     strokeWidth="14"
                     strokeLinecap="round"
                     strokeDasharray="4 8"
                     opacity="0.25"
                  />
                </g>
              )}

              {/* LAYER: Unidades de Conservação (Emas National Park) */}
              {selectedLayers.includes("conservation") && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* National Park polygon */}
                  <polygon
                    points="240,320 450,310 480,480 300,520 220,410"
                    fill="#f59e0b"
                    fillOpacity="0.12"
                    stroke="#f59e0b"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                    className="cursor-pointer hover:fill-amber-500/20 transition-all"
                  />
                  <text x="300" y="380" fill="#d97706" fontSize="13" fontWeight="bold" className="font-sans opacity-70 pointer-events-none">
                    P. N. DAS EMAS
                  </text>
                </motion.g>
              )}

              {/* LAYER: Hydrography (Rivers & Creeks) */}
              {selectedLayers.includes("rivers") && (
                <g>
                  {/* Rivers lines */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2 }}
                    d="M 100,50 Q 250,150 350,140 T 600,280 T 750,450 T 950,520"
                    stroke="#38bdf8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2 }}
                    d="M 620,262 Q 610,310 620,400 T 780,550"
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <text x="635" y="340" fill="#0284c7" fontSize="10" className="font-mono opacity-60 italic pointer-events-none">
                    Córrego Jacuba
                  </text>
                  <text x="370" y="130" fill="#0284c7" fontSize="11" className="font-mono opacity-60 italic pointer-events-none">
                    Rio Araguaia
                  </text>
                </g>
              )}
            </svg>

            {/* Feature markers (interactive overlays) */}
            {features.map((f) => {
              // Only display specific markers depending on layer selections
              if (f.id === "parque-emas" && !selectedLayers.includes("conservation")) return null;
              if (f.id === "nascente-jacuba" && !selectedLayers.includes("rivers")) return null;
              if (f.id === "corredor-oeste" && !selectedLayers.includes("corridors")) return null;
              if (f.id === "alerta-01" && !selectedLayers.includes("alerts")) return null;

              const isSelected = selectedFeature?.id === f.id;
              const isAlert = f.type.includes("Alerta") || f.id.includes("alerta");

              return (
                <button
                  key={f.id}
                  style={{ left: `${f.x}%`, top: `${f.y}%` }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFeature(f);
                    setCustomCoord(null);
                  }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group/marker focus:outline-none z-10"
                >
                  <span className="relative flex h-8 w-8 items-center justify-center">
                    {/* Ring glow */}
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 ${
                      isAlert ? "bg-rose-400" : isSelected ? "bg-theme-lime" : "bg-emerald-400"
                    }`}></span>
                    {/* Internal circle */}
                    <span className={`relative inline-flex rounded-full h-4.5 w-4.5 items-center justify-center border shadow-sm transition-transform duration-300 group-hover/marker:scale-125 ${
                      isAlert 
                        ? "bg-rose-500 border-rose-300 text-white" 
                        : isSelected 
                        ? "bg-theme-lime border-theme-lime text-white" 
                        : "bg-theme-forest border-emerald-100 text-white"
                    }`}>
                      {isAlert ? (
                        <AlertTriangle className="w-2.5 h-2.5 stroke-[2.5]" />
                      ) : (
                        <MapPin className="w-2.5 h-2.5" />
                      )}
                    </span>
                  </span>
                  
                  {/* Tooltip name hovering */}
                  <span className="absolute left-1/2 bottom-full mb-1 transform -translate-x-1/2 bg-theme-dark text-white text-[10px] font-sans font-medium px-2 py-0.5 rounded border border-theme-dark whitespace-nowrap opacity-0 group-hover/marker:opacity-100 transition-opacity pointer-events-none shadow-md">
                    {isEnglish ? f.nameEn : f.name}
                  </span>
                </button>
              );
            })}

            {/* Custom Query Marker */}
            {customCoord && (
              <div
                style={{ left: `${customCoord.x}%`, top: `${customCoord.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
              >
                <div className="flex flex-col items-center">
                  <div className="bg-theme-lime text-white p-1 rounded-full shadow-lg border border-white animate-bounce">
                    <MapPin className="w-4 h-4 fill-white" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Interactive coordinate query indicator (Bottom bar) */}
          <div className="relative sm:absolute mt-3 sm:mt-0 bottom-2 sm:bottom-4 left-0 sm:left-4 right-0 sm:right-4 bg-white/95 backdrop-blur-sm px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl border border-emerald-100/80 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2 shadow-sm pointer-events-none">
            <div className="flex items-center space-x-3 text-zinc-500">
              <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-theme-forest shrink-0" />
              <div>
                <span className="font-semibold text-theme-dark">{isEnglish ? "Interactive GPS Cursor" : "Cursor GPS Interativo"}: </span>
                <span className="font-mono text-theme-forest font-bold text-[10px] sm:text-xs">
                  {customCoord 
                    ? `LAT: ${customCoord.lat} | LNG: ${customCoord.lng}` 
                    : selectedFeature 
                    ? `LAT: ${selectedFeature.lat} | LNG: ${selectedFeature.lng}` 
                    : isEnglish ? "Click anywhere on the canvas to extract coordinates" : "Clique em qualquer ponto da base para extrair coordenadas"}
                </span>
              </div>
            </div>
            <div className="text-[10px] sm:text-[11px] text-zinc-400 font-mono text-left sm:text-right shrink-0">
              {isEnglish ? "COORD. SYSTEM: SIRGAS2000" : "SISTEMA DE COORDENADAS: SIRGAS2000"}
            </div>
          </div>
        </div>

        {/* Feature Inspector details drawer/card */}
        <AnimatePresence mode="wait">
          {(selectedFeature || customCoord) ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm"
            >
              {selectedFeature ? (
                <div>
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4 pb-4 border-b border-emerald-50">
                    <div>
                      <span className="text-[10px] font-bold font-mono tracking-wider bg-emerald-50 text-theme-forest px-2.5 py-1 rounded-lg border border-emerald-100 uppercase mb-2 inline-block">
                        {isEnglish ? selectedFeature.typeEn : selectedFeature.type}
                      </span>
                      <h4 className="text-xl font-bold text-theme-dark font-serif tracking-tight">
                        {isEnglish ? selectedFeature.nameEn : selectedFeature.name}
                      </h4>
                    </div>
                    <div className="flex items-center space-x-2 shrink-0 bg-emerald-50/50 px-3 py-1.5 rounded-xl border border-emerald-100/30 text-[11px] font-mono text-theme-forest">
                      <Compass className="w-4 h-4 text-theme-forest" />
                      <span>{selectedFeature.lat} | {selectedFeature.lng}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                    <div className="bg-zinc-50/50 p-4 rounded-2xl border border-zinc-100">
                      <span className="text-zinc-400 text-xs block mb-1">{isEnglish ? "Municipality" : "Município"}</span>
                      <span className="font-semibold text-zinc-700">{selectedFeature.municipality}</span>
                    </div>
                    <div className="bg-zinc-50/50 p-4 rounded-2xl border border-zinc-100">
                      <span className="text-zinc-400 text-xs block mb-1">{isEnglish ? "Protected Area / Extent" : "Área / Extensão"}</span>
                      <span className="font-semibold text-zinc-700">{selectedFeature.area}</span>
                    </div>
                    <div className="bg-zinc-50/50 p-4 rounded-2xl border border-zinc-100">
                      <span className="text-zinc-400 text-xs block mb-1">{isEnglish ? "Environmental Status" : "Situação Ambiental"}</span>
                      <span className={`font-semibold ${selectedFeature.id.includes("alerta") ? "text-rose-500" : "text-theme-forest"}`}>
                        {isEnglish ? selectedFeature.statusEn : selectedFeature.status}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="inline-block w-2.5 h-2.5 rounded-full bg-theme-lime"></span>
                      <h4 className="font-semibold text-theme-dark text-base font-serif">
                        {isEnglish ? "Dynamic Spatial Query Result" : "Consulta de Ponto Espacial Dinâmica"}
                      </h4>
                    </div>
                    <p className="text-sm text-zinc-500">
                      {isEnglish 
                        ? `Extracted coordinate inside rural perimeter of Goiás. Estimated location: LAT ${customCoord?.lat} | LNG ${customCoord?.lng}`
                        : `Coordenada extraída dentro do perímetro rural de Goiás. Localização estimada: LAT ${customCoord?.lat} | LNG ${customCoord?.lng}`}
                    </p>
                  </div>
                  <div className="bg-emerald-50/20 px-4 py-2.5 rounded-xl border border-emerald-100/50 text-[11px] text-zinc-600 space-y-1 w-full md:w-auto font-mono">
                    <div className="flex justify-between md:space-x-4">
                      <span>{isEnglish ? "Cerrado Native Suitability" : "Aptidão para Restauração"}:</span>
                      <span className="text-theme-forest font-semibold">{isEnglish ? "HIGH (78%)" : "ALTA (78%)"}</span>
                    </div>
                    <div className="flex justify-between md:space-x-4">
                      <span>{isEnglish ? "Soil Moisture Index (NDWI)" : "Índice de Umidade (NDWI)"}:</span>
                      <span className="text-sky-600 font-semibold">0.42 (Adequado)</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="bg-zinc-50 border border-zinc-100 rounded-3xl p-6 text-center text-zinc-500 text-sm flex items-center justify-center space-x-2 py-8">
              <Info className="w-5 h-5 text-zinc-400" />
              <span>{isEnglish ? "Click on map icons or empty zones to inspect environmental georeferenced data." : "Clique nos ícones do mapa ou zonas livres para inspecionar dados geoambientais."}</span>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

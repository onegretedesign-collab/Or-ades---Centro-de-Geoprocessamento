import React, { useState, useMemo, useEffect } from "react";
import { 
  Users, 
  Search, 
  X, 
  Briefcase, 
  GraduationCap, 
  Award, 
  ShieldCheck, 
  Mail, 
  Sparkles, 
  Check, 
  Copy, 
  TreePine, 
  Compass, 
  HeartHandshake, 
  Sprout, 
  ChevronRight,
  Filter,
  Building2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface TeamProps {
  isEnglish: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  roleEn: string;
  occupation: string;
  occupationEn: string;
  category: "diretoria" | "tecnica" | "viveiro" | "fundadores" | "voluntarios" | "apoio";
  categoryLabel: string;
  categoryLabelEn: string;
  description: string;
  descriptionEn: string;
  imageUrl: string;
  department: string;
  departmentEn: string;
  badges: string[];
  badgesEn: string[];
}

export default function Team({ isEnglish }: TeamProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedMember(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const teamMembers: TeamMember[] = useMemo(() => [
    // 1. DIRETORIA & GESTÃO
    {
      id: "geovane-luciano-lima",
      name: "Geovane Luciano Lima",
      role: "Diretor-Presidente",
      roleEn: "Executive President",
      occupation: "Engenheiro Civil",
      occupationEn: "Civil Engineer",
      category: "diretoria",
      categoryLabel: "Diretoria & Gestão",
      categoryLabelEn: "Board & Management",
      department: "Diretoria Executiva",
      departmentEn: "Executive Board",
      description: "Liderança executiva e institucional da Oréades, responsável por articular parcerias estratégicas, governança de projetos socioambientais e expansão do impacto conservacionista no bioma Cerrado.",
      descriptionEn: "Executive and institutional leadership of Oréades, coordinating strategic partnerships, governance of environmental projects, and scaling conservation impact across the Cerrado.",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      badges: ["Liderança Executiva", "Engenharia Civil", "Governança"],
      badgesEn: ["Executive Leadership", "Civil Engineering", "Governance"]
    },
    {
      id: "roberta-mota-carvalho",
      name: "Roberta Mota Carvalho",
      role: "Vice Presidente",
      roleEn: "Vice President",
      occupation: "Pedagoga",
      occupationEn: "Pedagogue & Educator",
      category: "diretoria",
      categoryLabel: "Diretoria & Gestão",
      categoryLabelEn: "Board & Management",
      department: "Diretoria Executiva",
      departmentEn: "Executive Board",
      description: "Atuação estratégica na vice-presidência e na concepção de programas pedagógicos e educativos que integram comunidades rurais, escolas públicas e conscientização ambiental.",
      descriptionEn: "Strategic leadership as Vice President, designing educational programs that unite rural communities, public schools, and environmental awareness.",
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      badges: ["Vice-Presidência", "Pedagogia", "Educação Comunitária"],
      badgesEn: ["Vice Presidency", "Pedagogy", "Community Education"]
    },
    {
      id: "hugo-sergio-oliveira-dourado",
      name: "Hugo Sérgio Oliveira Dourado",
      role: "Diretor Tesoureiro",
      roleEn: "Treasurer Director",
      occupation: "Analista de Sistemas",
      occupationEn: "Systems Analyst",
      category: "diretoria",
      categoryLabel: "Diretoria & Gestão",
      categoryLabelEn: "Board & Management",
      department: "Gestão Financeira & TI",
      departmentEn: "Financial Management & IT",
      description: "Supervisão da gestão econômico-financeira, prestação de contas com transparência pública e integração de sistemas tecnológicos de controle institucional.",
      descriptionEn: "Oversight of economic and financial management, transparent accountability, and integration of institutional technology control systems.",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      badges: ["Tesouraria", "Sistemas", "Transparência"],
      badgesEn: ["Treasury", "Systems", "Transparency"]
    },
    {
      id: "celeste-marizes-da-silva",
      name: "Celeste Marizes da Silva",
      role: "Diretora-Secretária",
      roleEn: "Secretary Director",
      occupation: "Bióloga",
      occupationEn: "Biologist",
      category: "diretoria",
      categoryLabel: "Diretoria & Gestão",
      categoryLabelEn: "Board & Management",
      department: "Secretaria & Pesquisa Biológica",
      departmentEn: "Secretariat & Biological Research",
      description: "Coordenação dos registros institucionais, atas oficiais, articulação documental e subsídio biológico para as iniciativas de conservação da biodiversidade.",
      descriptionEn: "Coordination of institutional records, official documentation, and biological support for biodiversity conservation initiatives.",
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
      badges: ["Secretaria", "Biologia", "Documentação"],
      badgesEn: ["Secretariat", "Biology", "Documentation"]
    },
    {
      id: "renato-alves-moreira",
      name: "Renato Alves Moreira",
      role: "Gerente de Projetos / Sócio fundador",
      roleEn: "Project Manager / Founding Partner",
      occupation: "Engenheiro Agrônomo",
      occupationEn: "Agronomic Engineer",
      category: "diretoria",
      categoryLabel: "Diretoria & Gestão",
      categoryLabelEn: "Board & Management",
      department: "Gerência de Projetos Agronômicos",
      departmentEn: "Agronomic Project Management",
      description: "Sócio fundador e gerente de projetos, liderando o planejamento agronômico de plantios em larga escala, restauração ecológica e recuperação de solos degradados.",
      descriptionEn: "Founding partner and project manager, leading agronomic planning for large-scale planting, ecological restoration, and soil regeneration.",
      imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
      badges: ["Sócio Fundador", "Engenharia Agronômica", "Projetos"],
      badgesEn: ["Founding Partner", "Agronomy", "Projects"]
    },
    {
      id: "santinone-gimenes-pereira",
      name: "Santinone Gimenes Pereira",
      role: "Gerente Financeiro",
      roleEn: "Financial Manager",
      occupation: "Comerciário",
      occupationEn: "Commercial Specialist",
      category: "diretoria",
      categoryLabel: "Diretoria & Gestão",
      categoryLabelEn: "Board & Management",
      department: "Gerência Financeira",
      departmentEn: "Financial Management",
      description: "Administração do fluxo de caixa, negociações com fornecedores, aquisições de suprimentos para operações em campo e controle contábil.",
      descriptionEn: "Cash flow administration, vendor relations, supply procurement for field operations, and accounting supervision.",
      imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
      badges: ["Finanças", "Suprimentos", "Controladoria"],
      badgesEn: ["Finance", "Supplies", "Controllership"]
    },
    {
      id: "lilian-cabral-marques",
      name: "Lílian Cabral Marques",
      role: "Gerente Administrativa",
      roleEn: "Administrative Manager",
      occupation: "Administradora",
      occupationEn: "Business Administrator",
      category: "diretoria",
      categoryLabel: "Diretoria & Gestão",
      categoryLabelEn: "Board & Management",
      department: "Gerência Administrativa",
      departmentEn: "Administrative Management",
      description: "Coordenação das rotinas administrativas, gestão de recursos humanos, conformidade legal e suporte operacional a todos os núcleos da instituição.",
      descriptionEn: "Coordination of administrative routines, human resources management, legal compliance, and operational support across all departments.",
      imageUrl: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80",
      badges: ["Administração", "Gestão de Pessoas", "Logística"],
      badgesEn: ["Administration", "People Management", "Logistics"]
    },

    // 2. COORDENAÇÃO & CORPO TÉCNICO / SIG
    {
      id: "manoel-alves-barbosa-neto",
      name: "Manoel Alves Barbosa Neto",
      role: "Coordenador de Sistemas de Informações Geográficas (SIG)",
      roleEn: "GIS Coordinator",
      occupation: "Geógrafo - Analista Ambiental / Mestre em Agronegócio",
      occupationEn: "Geographer - Environmental Analyst / M.Sc. Agribusiness",
      category: "tecnica",
      categoryLabel: "Coordenação & Técnica",
      categoryLabelEn: "Coordination & Technical",
      department: "Centro de Geoprocessamento & SIG",
      departmentEn: "Geoprocessing & GIS Center",
      description: "Coordenação de inteligência geoespacial, sensoriamento remoto com drones RTK e satélites, elaboração de CAR, PRAD e modelagem de corredores ecológicos.",
      descriptionEn: "Coordination of geospatial intelligence, remote sensing with RTK drones and satellites, CAR/PRAD environmental mapping, and ecological corridor modeling.",
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      badges: ["Coordenação SIG", "Geografia", "Sensoriamento Remoto"],
      badgesEn: ["GIS Coordination", "Geography", "Remote Sensing"]
    },
    {
      id: "godofredo-martins",
      name: "Godofredo Martins",
      role: "Coordenador de Projetos",
      roleEn: "Project Coordinator",
      occupation: "Técnico Agrícola",
      occupationEn: "Agricultural Technician",
      category: "tecnica",
      categoryLabel: "Coordenação & Técnica",
      categoryLabelEn: "Coordination & Technical",
      department: "Coordenação de Campo",
      departmentEn: "Field Coordination",
      description: "Planejamento e acompanhamento das operações de campo, diálogo direto com produtores rurais, medição de áreas e execução de cronogramas de restauração.",
      descriptionEn: "Planning and field operation monitoring, direct engagement with local farmers, land surveys, and execution of ecological restoration timelines.",
      imageUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80",
      badges: ["Técnica Agrícola", "Operações de Campo", "Restauração"],
      badgesEn: ["Agricultural Tech", "Field Operations", "Restoration"]
    },
    {
      id: "diana-silva-de-jesus",
      name: "Diana Silva de Jesus",
      role: "Coordenadora do Viveiro",
      roleEn: "Nursery Coordinator",
      occupation: "Engenheira Florestal",
      occupationEn: "Forestry Engineer",
      category: "tecnica",
      categoryLabel: "Coordenação & Técnica",
      categoryLabelEn: "Coordination & Technical",
      department: "Viveiro de Mudas Nativas",
      departmentEn: "Native Seedling Nursery",
      description: "Coordenação técnica do viveiro florestal, protocolos de quebra de dormência, manejo fitossanitário e produção anual de milhares de mudas do Cerrado.",
      descriptionEn: "Technical coordination of the native forest nursery, seed dormancy protocols, phytosanitary management, and annual production of native species.",
      imageUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80",
      badges: ["Engenharia Florestal", "Viveiro Nativo", "Manejo de Mudas"],
      badgesEn: ["Forestry Engineering", "Native Nursery", "Seedling Management"]
    },
    {
      id: "romilto-xavier",
      name: "Romilto Xavier",
      role: "Técnico de Reflorestamento",
      roleEn: "Reforestation Technician",
      occupation: "Biólogo",
      occupationEn: "Biologist",
      category: "tecnica",
      categoryLabel: "Coordenação & Técnica",
      categoryLabelEn: "Coordination & Technical",
      department: "Restauração Ecológica de Campo",
      departmentEn: "Field Ecological Restoration",
      description: "Monitoramento biológico de parcelas reflorestadas, inventários florísticos, índices de sobrevivência de mudas e enriquecimento de áreas de preservação permanente.",
      descriptionEn: "Biological monitoring of reforested plots, floristic inventories, seedling survival rates, and enrichment of riparian preservation zones.",
      imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
      badges: ["Biólogo", "Reflorestamento", "Inventário Florístico"],
      badgesEn: ["Biologist", "Reforestation", "Floristic Inventory"]
    },
    {
      id: "rafael-freitas-costa",
      name: "Rafael Freitas Costa",
      role: "WebMaster",
      roleEn: "WebMaster & Systems",
      occupation: "Analista de Sistemas",
      occupationEn: "Systems Analyst",
      category: "tecnica",
      categoryLabel: "Coordenação & Técnica",
      categoryLabelEn: "Coordination & Technical",
      department: "Tecnologia da Informação & Web",
      departmentEn: "Information Technology & Web",
      description: "Desenvolvimento e manutenção contínua das plataformas digitais, portais institucionais, mapas interativos e acervo digital da Oréades.",
      descriptionEn: "Development and continuous maintenance of digital web platforms, institutional portals, interactive webmaps, and Oréades digital repository.",
      imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80",
      badges: ["WebMaster", "Analista de Sistemas", "TI"],
      badgesEn: ["WebMaster", "Systems Analyst", "IT"]
    },

    // 3. VIVEIRO & PRODUÇÃO EM CAMPO
    {
      id: "jorge-campos-da-rocha",
      name: "Jorge Campos da Rocha",
      role: "Viverista",
      roleEn: "Nursery Specialist",
      occupation: "Viverista",
      occupationEn: "Nursery Specialist",
      category: "viveiro",
      categoryLabel: "Viveiro & Campo",
      categoryLabelEn: "Nursery & Field",
      department: "Produção Florestal",
      departmentEn: "Forest Production",
      description: "Semeadura em tubetes, irrigação controlada, desbaste e condução de lotes de espécies arbóreas nativas para recuperação do Cerrado.",
      descriptionEn: "Sowing in containers, controlled irrigation, seedling thinning, and management of native tree batches for Cerrado restoration.",
      imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      badges: ["Viverista", "Mudas Nativas", "Produção"],
      badgesEn: ["Nurseryman", "Native Seedlings", "Production"]
    },
    {
      id: "ezequiel-de-oliveira",
      name: "Ezequiel de Oliveira",
      role: "Viverista",
      roleEn: "Nursery Specialist",
      occupation: "Viverista",
      occupationEn: "Nursery Specialist",
      category: "viveiro",
      categoryLabel: "Viveiro & Campo",
      categoryLabelEn: "Nursery & Field",
      department: "Produção Florestal",
      departmentEn: "Forest Production",
      description: "Preparação de substratos orgânicos, adubação de base, rustificação de mudas sob sol pleno e separação de lotes para expedição.",
      descriptionEn: "Preparation of organic substrates, basic fertilization, seedling sun-hardening, and batch selection for expedition.",
      imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
      badges: ["Viverista", "Substratos", "Rustificação"],
      badgesEn: ["Nurseryman", "Substrates", "Hardening"]
    },
    {
      id: "paulo-amaro-do-nascimento",
      name: "Paulo Amaro do Nascimento",
      role: "Viverista",
      roleEn: "Nursery Specialist",
      occupation: "Viverista",
      occupationEn: "Nursery Specialist",
      category: "viveiro",
      categoryLabel: "Viveiro & Campo",
      categoryLabelEn: "Nursery & Field",
      department: "Produção Florestal",
      departmentEn: "Forest Production",
      description: "Manejo rotineiro de canteiros, controle preventivo de pragas no viveiro e cuidados diários com espécies sensíveis de flora do Cerrado.",
      descriptionEn: "Routine seedling bed care, preventive pest management, and dedicated care for sensitive Cerrado native flora.",
      imageUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80",
      badges: ["Viverista", "Manejo Integrado", "Irrigação"],
      badgesEn: ["Nurseryman", "Integrated Care", "Irrigation"]
    },
    {
      id: "eurides-da-silva",
      name: "Eurides da Silva",
      role: "Viverista",
      roleEn: "Nursery Specialist",
      occupation: "Viverista",
      occupationEn: "Nursery Specialist",
      category: "viveiro",
      categoryLabel: "Viveiro & Campo",
      categoryLabelEn: "Nursery & Field",
      department: "Produção Florestal",
      departmentEn: "Forest Production",
      description: "Coleta e triagem de sementes nativas, beneficiamento manual e transplante de mudas nos viveiros comunitários.",
      descriptionEn: "Native seed collection and sorting, manual processing, and transplanting seedlings in community nurseries.",
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      badges: ["Viverista", "Sementes Nativas", "Beneficiamento"],
      badgesEn: ["Nurseryman", "Native Seeds", "Processing"]
    },
    {
      id: "wenderson-borges-de-souza",
      name: "Wenderson Borges de Souza",
      role: "Viverista",
      roleEn: "Nursery Specialist & Tech",
      occupation: "Técnico Agrícola",
      occupationEn: "Agricultural Technician",
      category: "viveiro",
      categoryLabel: "Viveiro & Campo",
      categoryLabelEn: "Nursery & Field",
      department: "Produção Florestal & Técnica",
      departmentEn: "Forest Production & Tech",
      description: "Aplicação de técnicas agrícolas modernas no viveiro, controle de nutrição vegetal e suporte técnico direto ao cronograma de plantios.",
      descriptionEn: "Application of modern agricultural techniques in the nursery, plant nutrition control, and direct technical support for planting schedules.",
      imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
      badges: ["Viverista", "Técnico Agrícola", "Nutrição Vegetal"],
      badgesEn: ["Nurseryman", "Agricultural Tech", "Plant Nutrition"]
    },
    {
      id: "aparecido-souza-da-conceicao",
      name: "Aparecido Souza da Conceição",
      role: "Viverista",
      roleEn: "Nursery Specialist",
      occupation: "Viverista",
      occupationEn: "Nursery Specialist",
      category: "viveiro",
      categoryLabel: "Viveiro & Campo",
      categoryLabelEn: "Nursery & Field",
      department: "Produção Florestal",
      departmentEn: "Forest Production",
      description: "Experiência prática no cultivo de mudas florestais, enraizamento e carregamento de cargas para frentes de restauração ecológica.",
      descriptionEn: "Hands-on experience in forest seedling propagation, rooting care, and truck dispatching for ecological restoration fronts.",
      imageUrl: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=600&q=80",
      badges: ["Viverista", "Logística de Mudas", "Campo"],
      badgesEn: ["Nurseryman", "Seedling Logistics", "Field"]
    },

    // 4. SÓCIOS FUNDADORES
    {
      id: "cynthia-pinheiro-machado",
      name: "Cynthia Pinheiro Machado",
      role: "Sócia fundadora",
      roleEn: "Founding Partner",
      occupation: "Bióloga",
      occupationEn: "Biologist",
      category: "fundadores",
      categoryLabel: "Sócios Fundadores",
      categoryLabelEn: "Founding Partners",
      department: "Fundação & Conselho Institucional",
      departmentEn: "Founding & Institutional Council",
      description: "Sócia fundadora da Oréades, pioneira na estruturação dos pilares científicos, éticos e ambientais que guiam a conservação do bioma.",
      descriptionEn: "Founding partner of Oréades, pioneer in structuring the scientific, ethical, and environmental pillars guiding Cerrado conservation.",
      imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      badges: ["Sócia Fundadora", "Bióloga", "Pioneirismo"],
      badgesEn: ["Founding Partner", "Biologist", "Pioneering"]
    },
    {
      id: "mario-barroso-ramos-neto",
      name: "Mário Barroso Ramos Neto",
      role: "Sócio fundador",
      roleEn: "Founding Partner",
      occupation: "Biólogo",
      occupationEn: "Biologist",
      category: "fundadores",
      categoryLabel: "Sócios Fundadores",
      categoryLabelEn: "Founding Partners",
      department: "Fundação & Conselho Institucional",
      departmentEn: "Founding & Institutional Council",
      description: "Sócio fundador, biólogo com sólida trajetória em pesquisas ecológicas e na concepção de corredores biológicos de conservação.",
      descriptionEn: "Founding partner and biologist with an extensive background in ecological research and designing biological conservation corridors.",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      badges: ["Sócio Fundador", "Biólogo", "Pesquisa"],
      badgesEn: ["Founding Partner", "Biologist", "Research"]
    },
    {
      id: "leticia-passinato",
      name: "Letícia Passinato",
      role: "Sócia fundadora",
      roleEn: "Founding Partner",
      occupation: "Engenheira Agrônoma",
      occupationEn: "Agronomic Engineer",
      category: "fundadores",
      categoryLabel: "Sócios Fundadores",
      categoryLabelEn: "Founding Partners",
      department: "Fundação & Conselho Institucional",
      departmentEn: "Founding & Institutional Council",
      description: "Sócia fundadora, atuante na integração sustentável entre a produção agropecuária consciente e a proteção dos recursos naturais nativos.",
      descriptionEn: "Founding partner, active in bridging sustainable agricultural production with the protection of native natural resources.",
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      badges: ["Sócia Fundadora", "Engenharia Agronômica", "Agroecologia"],
      badgesEn: ["Founding Partner", "Agronomy", "Agroecology"]
    },
    {
      id: "demerval-aparecido-goncalves",
      name: "Demerval Aparecido Gonçalves",
      role: "Sócio Fundador",
      roleEn: "Founding Partner",
      occupation: "Analista de Sistemas",
      occupationEn: "Systems Analyst",
      category: "fundadores",
      categoryLabel: "Sócios Fundadores",
      categoryLabelEn: "Founding Partners",
      department: "Fundação & Conselho Institucional",
      departmentEn: "Founding & Institutional Council",
      description: "Sócio fundador, responsável pela base tecnológica inicial que permitiu a criação do centro de geoprocessamento e bancos de dados geoespaciais.",
      descriptionEn: "Founding partner, responsible for the early technology foundation that enabled the geoprocessing center and geospatial databases.",
      imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
      badges: ["Sócio Fundador", "Sistemas", "Inovação"],
      badgesEn: ["Founding Partner", "Systems", "Innovation"]
    },
    {
      id: "nazareno-de-sousa-santos",
      name: "Nazareno de Sousa Santos",
      role: "Sócio fundador",
      roleEn: "Founding Partner",
      occupation: "Analista de Sistemas",
      occupationEn: "Systems Analyst",
      category: "fundadores",
      categoryLabel: "Sócios Fundadores",
      categoryLabelEn: "Founding Partners",
      department: "Fundação & Conselho Institucional",
      departmentEn: "Founding & Institutional Council",
      description: "Sócio fundador, contribuindo decisivamente com a visão de arquitetura de dados e digitalização do patrimônio de informações socioambientais.",
      descriptionEn: "Founding partner, contributing decisively to data architecture and digital transformation of environmental information.",
      imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
      badges: ["Sócio Fundador", "Analista de Sistemas", "Dados"],
      badgesEn: ["Founding Partner", "Systems Analyst", "Data"]
    },
    {
      id: "paula-valeria-barreto-moreira",
      name: "Paula Valéria Barreto Moreira",
      role: "Sócia fundadora",
      roleEn: "Founding Partner",
      occupation: "Geógrafa",
      occupationEn: "Geographer",
      category: "fundadores",
      categoryLabel: "Sócios Fundadores",
      categoryLabelEn: "Founding Partners",
      department: "Fundação & Conselho Institucional",
      departmentEn: "Founding & Institutional Council",
      description: "Sócia fundadora, geógrafa que consolidou a base cartográfica e a visão territorial que deram origem às maiores iniciativas de conservação da ONG.",
      descriptionEn: "Founding partner, geographer who established the cartographic baseline and spatial vision behind major conservation initiatives.",
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
      badges: ["Sócia Fundadora", "Geógrafa", "Cartografia"],
      badgesEn: ["Founding Partner", "Geographer", "Cartography"]
    },

    // 5. VOLUNTÁRIOS
    {
      id: "fred-willian-alves",
      name: "Fred Willian Alves",
      role: "Voluntário",
      roleEn: "Volunteer",
      occupation: "Engenheiro Agrônomo",
      occupationEn: "Agronomic Engineer",
      category: "voluntarios",
      categoryLabel: "Voluntários",
      categoryLabelEn: "Volunteers",
      department: "Corpo de Voluntários",
      departmentEn: "Volunteer Body",
      description: "Engenheiro agrônomo voluntário prestando assessoria técnica em recuperação de áreas degradadas, manejo de solos e apoio aos mutirões de plantio.",
      descriptionEn: "Volunteer agronomist providing technical advisory in soil recovery, land management, and supporting community planting workdays.",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      badges: ["Voluntário", "Engenharia Agronômica", "Mutirões"],
      badgesEn: ["Volunteer", "Agronomy", "Workdays"]
    },
    {
      id: "jurema-machado-soares",
      name: "Jurema Machado Soares",
      role: "Voluntária",
      roleEn: "Volunteer",
      occupation: "Filósofa",
      occupationEn: "Philosopher & Ethicist",
      category: "voluntarios",
      categoryLabel: "Voluntários",
      categoryLabelEn: "Volunteers",
      department: "Corpo de Voluntários",
      departmentEn: "Volunteer Body",
      description: "Filósofa voluntária atuando na reflexão ética socioambiental, oficinas humanísticas e no fortalecimento das relações entre a ONG e a sociedade.",
      descriptionEn: "Volunteer philosopher contributing to socio-environmental ethics, humanistic workshops, and community bonding.",
      imageUrl: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80",
      badges: ["Voluntária", "Filosofia", "Ética Socioambiental"],
      badgesEn: ["Volunteer", "Philosophy", "Ethics"]
    },
    {
      id: "tatiana-correa-de-moura-dourado",
      name: "Tatiana Corrêa de Moura Dourado",
      role: "Voluntária",
      roleEn: "Volunteer",
      occupation: "Bacharel em Direito",
      occupationEn: "Law Graduate / Legal Advisor",
      category: "voluntarios",
      categoryLabel: "Voluntários",
      categoryLabelEn: "Volunteers",
      department: "Corpo de Voluntários",
      departmentEn: "Volunteer Body",
      description: "Assessoria jurídica voluntária em conformidade normativa, direitos socioambientais e apoio documental para parcerias institucionais.",
      descriptionEn: "Volunteer legal advisor in regulatory compliance, environmental law, and legal documentation for partnerships.",
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      badges: ["Voluntária", "Direito Ambiental", "Conformidade"],
      badgesEn: ["Volunteer", "Environmental Law", "Compliance"]
    },
    {
      id: "silvone-de-oliveira-sousa",
      name: "Silvone de Oliveira Sousa",
      role: "Voluntário",
      roleEn: "Volunteer",
      occupation: "Professor de Educação Física",
      occupationEn: "Physical Education Teacher",
      category: "voluntarios",
      categoryLabel: "Voluntários",
      categoryLabelEn: "Volunteers",
      department: "Corpo de Voluntários",
      departmentEn: "Volunteer Body",
      description: "Dinamizador de vivências ecológicas, trilhas interpretativas e atividades de integração física e contato com a natureza para jovens e crianças.",
      descriptionEn: "Facilitator of outdoor eco-trails, educational nature walks, and health-focused youth engagement activities in nature.",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      badges: ["Voluntário", "Educação Física", "Trilhas Ecológicas"],
      badgesEn: ["Volunteer", "Physical Education", "Eco-trails"]
    },
    {
      id: "brenda-vilela-rezende",
      name: "Brenda Vilela Rezende",
      role: "Voluntária",
      roleEn: "Volunteer",
      occupation: "Engenheira Agrônoma",
      occupationEn: "Agronomic Engineer",
      category: "voluntarios",
      categoryLabel: "Voluntários",
      categoryLabelEn: "Volunteers",
      department: "Corpo de Voluntários",
      departmentEn: "Volunteer Body",
      description: "Engenheira agrônoma voluntária apoiando pesquisas de campo em sistemas agroecológicos e fomento a bancos comunitários de sementes.",
      descriptionEn: "Volunteer agronomist supporting field research in agroecological systems and promoting community native seed banks.",
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      badges: ["Voluntária", "Engenharia Agronômica", "Sistemas Sustentáveis"],
      badgesEn: ["Volunteer", "Agronomy", "Sustainable Systems"]
    },

    // 6. APOIO & OPERAÇÕES
    {
      id: "kallinnca-costa",
      name: "Kallinnca Costa",
      role: "Serviços Gerais",
      roleEn: "General Services & Operations",
      occupation: "Apoio Operacional & Logístico",
      occupationEn: "Operational & Facility Support",
      category: "apoio",
      categoryLabel: "Apoio & Operações",
      categoryLabelEn: "Support & Operations",
      department: "Apoio Operacional",
      departmentEn: "Operational Support",
      description: "Responsável essencial pela manutenção da infraestrutura física, zeladoria e suporte logístico diário a todas as equipes de escritório e campo.",
      descriptionEn: "Essential member responsible for facility upkeep, operational care, and daily logistical support for both office and field teams.",
      imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      badges: ["Serviços Gerais", "Apoio Operacional", "Zeladoria"],
      badgesEn: ["General Services", "Operational Support", "Facility Care"]
    }
  ], []);

  // Filtered members based on Category and Search
  const filteredMembers = useMemo(() => {
    return teamMembers.filter((m) => {
      const matchesCategory = selectedCategory === "all" || m.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesSearch = 
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.occupation.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.badges.some(b => b.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [teamMembers, selectedCategory, searchQuery]);

  const categories = [
    { id: "all", label: "Todos os Membros", labelEn: "All Members", count: teamMembers.length },
    { id: "diretoria", label: "Diretoria & Gestão", labelEn: "Board & Management", count: teamMembers.filter(m => m.category === "diretoria").length },
    { id: "tecnica", label: "Coordenação & SIG", labelEn: "Coordination & GIS", count: teamMembers.filter(m => m.category === "tecnica").length },
    { id: "viveiro", label: "Viveiro & Campo", labelEn: "Nursery & Field", count: teamMembers.filter(m => m.category === "viveiro").length },
    { id: "fundadores", label: "Sócios Fundadores", labelEn: "Founding Partners", count: teamMembers.filter(m => m.category === "fundadores").length },
    { id: "voluntarios", label: "Voluntários", labelEn: "Volunteers", count: teamMembers.filter(m => m.category === "voluntarios").length },
    { id: "apoio", label: "Apoio Operacional", labelEn: "Support & Operations", count: teamMembers.filter(m => m.category === "apoio").length },
  ];

  const handleCopyProfile = (member: TeamMember) => {
    const text = `${member.name} - ${member.role} (${member.occupation}) | Oréades - Centro de Geoprocessamento`;
    navigator.clipboard.writeText(text);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <div className="space-y-10 pb-20 animate-in fade-in duration-300">
      
      {/* 1. HERO HEADER */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-950 via-theme-forest to-emerald-900 text-white p-8 sm:p-12 lg:p-16 border border-emerald-800/60 shadow-2xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-theme-lime/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl space-y-5">
          <div className="inline-flex items-center space-x-2 bg-theme-lime/20 border border-theme-lime/40 px-3.5 py-1.5 rounded-full text-theme-lime text-xs font-mono font-extrabold uppercase tracking-wider">
            <Users className="w-4 h-4" />
            <span>{isEnglish ? "Our Multidisciplinary Team" : "Corpo Humano & Especialistas"}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-serif text-white tracking-tight leading-tight">
            {isEnglish ? "Meet the People Protecting the Cerrado" : "Nossa Equipe"}
          </h1>

          <p className="text-emerald-100/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-3xl font-sans">
            {isEnglish
              ? "A dedicated team of directors, engineers, biologists, geographers, nursery specialists, founding partners, and volunteers united for environmental conservation and sustainable development."
              : "Conheça o time multidisciplinar de diretores, engenheiros, biólogos, geógrafos, viveristas, sócios fundadores e voluntários que transformam ciência, técnica e dedicação em preservação ativa do Cerrado."}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/15">
            <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-3.5 border border-white/10">
              <div className="text-2xl sm:text-3xl font-extrabold text-theme-lime font-mono">30</div>
              <div className="text-xs text-emerald-100/70 font-sans mt-0.5">{isEnglish ? "Total Members" : "Membros Ativos"}</div>
            </div>
            <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-3.5 border border-white/10">
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">6</div>
              <div className="text-xs text-emerald-100/70 font-sans mt-0.5">{isEnglish ? "Founding Partners" : "Sócios Fundadores"}</div>
            </div>
            <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-3.5 border border-white/10">
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">6</div>
              <div className="text-xs text-emerald-100/70 font-sans mt-0.5">{isEnglish ? "Nursery Specialists" : "Viveristas de Campo"}</div>
            </div>
            <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-3.5 border border-white/10">
              <div className="text-2xl sm:text-3xl font-extrabold text-theme-lime font-mono">5</div>
              <div className="text-xs text-emerald-100/70 font-sans mt-0.5">{isEnglish ? "Volunteers" : "Voluntários"}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. DYNAMIC SEARCH & FILTER CONTROLS */}
      <div className="space-y-4 bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm">
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isEnglish 
                ? "Search by name, role (e.g. Presidente, Viverista), occupation, or specialty..." 
                : "Buscar por nome, cargo (ex: Presidente, Viverista, Voluntário), ocupação ou formação..."
            }
            className="w-full pl-12 pr-10 py-3.5 bg-zinc-50 hover:bg-zinc-100/80 focus:bg-white border border-zinc-200 rounded-2xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-theme-forest focus:border-transparent transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-600 rounded-full hover:bg-zinc-200 transition-colors"
              title="Limpar busca"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Categories Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center space-x-1.5 cursor-pointer shrink-0 ${
                  isSelected
                    ? "bg-theme-forest text-white shadow-md shadow-theme-forest/20"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold"
                }`}
              >
                <span>{isEnglish ? cat.labelEn : cat.label}</span>
                <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                  isSelected ? "bg-theme-lime text-black font-extrabold" : "bg-zinc-200/80 text-zinc-600"
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between pt-2 text-xs text-zinc-500 font-sans">
          <span>
            {isEnglish ? "Showing" : "Exibindo"}{" "}
            <strong className="text-zinc-900 font-bold">{filteredMembers.length}</strong>{" "}
            {isEnglish ? "team members" : "membros da equipe"}
          </span>
          {(searchQuery || selectedCategory !== "all") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="text-theme-forest hover:text-emerald-700 font-bold hover:underline cursor-pointer"
            >
              {isEnglish ? "Reset all filters" : "Limpar filtros"}
            </button>
          )}
        </div>
      </div>

      {/* 3. MEMBERS CARDS GRID */}
      {filteredMembers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredMembers.map((member) => (
            <motion.div
              layout
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className="bg-white border border-zinc-200/90 rounded-3xl overflow-hidden p-6 space-y-5 shadow-sm hover:shadow-xl hover:border-theme-forest/40 transition-all duration-300 flex flex-col justify-between group cursor-pointer relative"
            >
              {/* Category / Department Tag */}
              <div className="space-y-4">
                
                {/* Photo & Badge Container */}
                <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-gradient-to-tr from-zinc-900 to-zinc-700">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // Fallback image if unsplash link fails
                      (e.target as HTMLElement).style.display = "none";
                    }}
                  />
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* Top Badge: Department */}
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-emerald-100 text-[11px] font-bold px-3 py-1 rounded-full border border-white/20 flex items-center space-x-1.5">
                    <TreePine className="w-3 h-3 text-theme-lime" />
                    <span>{isEnglish ? member.departmentEn : member.department}</span>
                  </div>

                  {/* Bottom Role & Occupation Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 space-y-1">
                    <div className="inline-block bg-theme-lime text-black text-xs font-black font-mono px-2.5 py-0.5 rounded-md uppercase tracking-wider shadow-sm">
                      {isEnglish ? member.roleEn : member.role}
                    </div>
                    <div className="text-white text-xs font-semibold drop-shadow-md flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5 text-theme-lime shrink-0" />
                      <span className="truncate">{isEnglish ? member.occupationEn : member.occupation}</span>
                    </div>
                  </div>
                </div>

                {/* Member Text Info */}
                <div className="space-y-2">
                  <h3 className="font-extrabold text-xl sm:text-2xl text-zinc-900 font-serif group-hover:text-theme-forest transition-colors leading-tight">
                    {member.name}
                  </h3>

                  <div className="flex items-center space-x-1.5 text-xs text-zinc-600 font-medium">
                    <Briefcase className="w-3.5 h-3.5 text-theme-forest shrink-0" />
                    <span className="font-bold text-zinc-800">{isEnglish ? member.occupationEn : member.occupation}</span>
                  </div>

                  <p className="text-xs text-zinc-600 leading-relaxed font-sans line-clamp-3 pt-1">
                    {isEnglish ? member.descriptionEn : member.description}
                  </p>
                </div>
              </div>

              {/* Bottom Action Area */}
              <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {(isEnglish ? member.badgesEn : member.badges).slice(0, 2).map((badge, bIdx) => (
                    <span
                      key={bIdx}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-700"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-1 text-xs font-extrabold text-theme-forest group-hover:translate-x-1 transition-transform">
                  <span>{isEnglish ? "View Profile" : "Ver Perfil"}</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 bg-white rounded-3xl border border-zinc-200 p-8 space-y-4">
          <div className="w-16 h-16 bg-zinc-100 text-zinc-400 rounded-full flex items-center justify-center mx-auto">
            <Users className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold font-serif text-zinc-900">
            {isEnglish ? "No members found" : "Nenhum membro encontrado"}
          </h3>
          <p className="text-sm text-zinc-500 max-w-md mx-auto">
            {isEnglish
              ? "Try searching for another name, role, occupation, or resetting your category filter."
              : "Tente buscar por outro termo, ocupação, cargo ou redefina o filtro de categorias."}
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="px-5 py-2.5 bg-theme-forest text-white rounded-xl text-xs font-bold hover:bg-emerald-800 transition-all cursor-pointer"
          >
            {isEnglish ? "Clear Search" : "Limpar Busca"}
          </button>
        </div>
      )}

      {/* 4. MODERN MEMBER DETAIL MODAL */}
      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMember(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.35, bounce: 0.1 }}
              className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-zinc-200 z-10 my-8 max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Header with Background Gradient */}
              <div className="relative bg-gradient-to-r from-emerald-950 via-theme-forest to-emerald-900 text-white p-6 sm:p-8 shrink-0">
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedMember(null)}
                  className="absolute top-5 right-5 p-2 bg-black/40 hover:bg-black/80 text-white rounded-full transition-all border border-white/20 cursor-pointer"
                  title="Fechar (Esc)"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  
                  {/* Avatar / Photo */}
                  <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-zinc-800 border-2 border-white/30 shadow-xl shrink-0">
                    <img
                      src={selectedMember.imageUrl}
                      alt={selectedMember.name}
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Main Headings */}
                  <div className="space-y-2 text-center sm:text-left flex-1">
                    <div className="inline-flex items-center space-x-1.5 bg-theme-lime text-black text-xs font-black font-mono px-3 py-1 rounded-full uppercase tracking-wider">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{isEnglish ? selectedMember.roleEn : selectedMember.role}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-white tracking-tight">
                      {selectedMember.name}
                    </h2>

                    <div className="flex items-center justify-center sm:justify-start space-x-2 text-emerald-100 text-sm font-semibold">
                      <GraduationCap className="w-4 h-4 text-theme-lime shrink-0" />
                      <span>{isEnglish ? selectedMember.occupationEn : selectedMember.occupation}</span>
                    </div>

                    <div className="text-xs text-emerald-100/70 font-mono">
                      {isEnglish ? selectedMember.departmentEn : selectedMember.department} • Oréades OSCIP
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Body Content */}
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto font-sans flex-1">
                
                {/* Key Attributes Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-200/80">
                    <div className="text-xs font-mono font-bold text-zinc-500 uppercase flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-theme-forest" />
                      <span>{isEnglish ? "Role in Oréades" : "Função na Instituição"}</span>
                    </div>
                    <div className="text-sm font-extrabold text-zinc-900 mt-1">
                      {isEnglish ? selectedMember.roleEn : selectedMember.role}
                    </div>
                  </div>

                  <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-200/80">
                    <div className="text-xs font-mono font-bold text-zinc-500 uppercase flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-theme-forest" />
                      <span>{isEnglish ? "Occupation / Degree" : "Ocupação / Formação"}</span>
                    </div>
                    <div className="text-sm font-extrabold text-zinc-900 mt-1">
                      {isEnglish ? selectedMember.occupationEn : selectedMember.occupation}
                    </div>
                  </div>
                </div>

                {/* Full Description / Bio */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-extrabold uppercase text-zinc-400 tracking-wider">
                    {isEnglish ? "Profile & Contributions" : "Perfil & Contribuição Institucional"}
                  </h4>
                  <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-100 text-zinc-800 text-sm sm:text-base leading-relaxed">
                    {isEnglish ? selectedMember.descriptionEn : selectedMember.description}
                  </div>
                </div>

                {/* Specialties / Badges */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-extrabold uppercase text-zinc-400 tracking-wider">
                    {isEnglish ? "Areas of Expertise" : "Áreas de Atuação & Especialidades"}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(isEnglish ? selectedMember.badgesEn : selectedMember.badges).map((badge, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-xl bg-theme-forest/10 border border-theme-forest/20 text-theme-forest text-xs font-bold flex items-center space-x-1"
                      >
                        <Sparkles className="w-3 h-3 text-theme-forest" />
                        <span>{badge}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer Controls */}
              <div className="p-4 sm:p-6 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between shrink-0">
                <button
                  onClick={() => handleCopyProfile(selectedMember)}
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-white hover:bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-bold transition-all shadow-sm cursor-pointer"
                >
                  {copiedId ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-700 font-bold">{isEnglish ? "Copied!" : "Copiado!"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-zinc-500" />
                      <span>{isEnglish ? "Copy Profile Info" : "Copiar Dados"}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setSelectedMember(null)}
                  className="px-6 py-2.5 rounded-xl bg-theme-forest hover:bg-emerald-900 text-white text-xs font-bold transition-all shadow-md cursor-pointer"
                >
                  {isEnglish ? "Close Window" : "Fechar"}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}


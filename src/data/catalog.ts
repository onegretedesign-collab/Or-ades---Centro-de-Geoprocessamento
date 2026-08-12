export interface CatalogItem {
  id: string;
  code: string;
  title: string;
  titleEn: string;
  scientificName?: string;
  category: "mudas" | "geoprocessamento" | "publicacoes" | "sociobiodiversidade" | "albuns";
  categoryLabel: string;
  categoryLabelEn: string;
  description: string;
  descriptionEn: string;
  imageUrl: string;
  priceOrStatus: string;
  badge?: string;
  featured?: boolean;
  specs: {
    label: string;
    labelEn: string;
    value: string;
  }[];
  longDetails: string;
  longDetailsEn: string;
}

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "ipe-amarelo",
    code: "MUD-001",
    title: "Muda de Ipê-Amarelo-do-Cerrado",
    titleEn: "Yellow Ipê Seedling",
    scientificName: "Handroanthus albus",
    category: "mudas",
    categoryLabel: "Mudas & Sementes",
    categoryLabelEn: "Seedlings & Seeds",
    description: "Espécie nobre e ornamental de floração amarela marcante, essencial para atração de polinizadores e restauração de matas de galeria.",
    descriptionEn: "Noble ornamental species with vibrant yellow blossoms, essential for attracting pollinators and gallery forest restoration.",
    imageUrl: "https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&q=80&w=800",
    priceOrStatus: "R$ 12,00 / muda",
    badge: "Mais Pedido",
    featured: true,
    specs: [
      { label: "Altura da Muda", labelEn: "Seedling Height", value: "30 a 50 cm" },
      { label: "Porte Adulto", labelEn: "Adult Height", value: "8 a 15 metros" },
      { label: "Tempo de Germinação", labelEn: "Germination Time", value: "10 a 20 dias" },
      { label: "Ambiente Ideal", labelEn: "Ideal Environment", value: "Sol pleno / Solos bem drenados" },
    ],
    longDetails: "O Ipê-Amarelo é uma das árvores mais emblemáticas do bioma Cerrado. Suas raízes pivotantes profundas auxiliam na fixação do solo e recarga de aquíferos. Produzidas no viveiro da Oréades com sementes coletadas por famílias locais de Mineiros-GO, garantindo diversidade genética e alta taxa de sobrevivência em campo.",
    longDetailsEn: "The Yellow Ipê is one of the most iconic trees of the Cerrado biome. Its deep taproots assist in soil stabilization and aquifer recharge. Produced in Oréades' nursery with seeds harvested by local families in Mineiros-GO, ensuring high genetic diversity and field survival rates."
  },
  {
    id: "baru",
    code: "MUD-002",
    title: "Barueiro (Muda & Sementes)",
    titleEn: "Baru Tree (Seedling & Seeds)",
    scientificName: "Dipteryx alata",
    category: "mudas",
    categoryLabel: "Mudas & Sementes",
    categoryLabelEn: "Seedlings & Seeds",
    description: "Árvore de grande porte com frutos de elevadíssimo valor socioeconômico. A castanha de baru é fonte de renda para comunidades rurais.",
    descriptionEn: "Large canopy tree with high socioeconomic fruit value. The baru nut provides sustainable income for rural families.",
    imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800",
    priceOrStatus: "R$ 15,00 / muda",
    badge: "Sociobiodiversidade",
    featured: true,
    specs: [
      { label: "Altura da Muda", labelEn: "Seedling Height", value: "40 a 60 cm" },
      { label: "Porte Adulto", labelEn: "Adult Height", value: "15 a 25 metros" },
      { label: "Início da Frutificação", labelEn: "Fruiting Starts", value: "4 a 6 anos" },
      { label: "Uso Principal", labelEn: "Primary Use", value: "Sistemas Agroflorestais e Renda Rural" },
    ],
    longDetails: "O Barueiro é fundamental em projetos de reflorestamento produtivo. Suas folhas ricas em nitrogênio adubam o solo e sua copa fechada oferece sombra para o gado ou lavouras consorciadas. As mudas são aclimatadas e prontas para o plantio no período chuvoso.",
    longDetailsEn: "The Baru tree is essential for productive reforestation projects. Its nitrogen-rich leaves fertilize the soil and its dense canopy provides shade. Seedlings are acclimated and ready for planting during the rainy season."
  },
  {
    id: "pequizeiro",
    code: "MUD-003",
    title: "Pequizeiro do Cerrado",
    titleEn: "Pequi Tree",
    scientificName: "Caryocar brasiliense",
    category: "mudas",
    categoryLabel: "Mudas & Sementes",
    categoryLabelEn: "Seedlings & Seeds",
    description: "Símbolo da cultura do Centro-Oeste. Produz o fruto pequi, alimento nativo apreciado e valioso para a fauna silvestre.",
    descriptionEn: "Symbol of Central-West Brazilian culture. Produces the pequi fruit, cherished locally and invaluable for wildlife.",
    imageUrl: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=800",
    priceOrStatus: "R$ 18,00 / muda",
    badge: "Nativa do Cerrado",
    featured: true,
    specs: [
      { label: "Altura da Muda", labelEn: "Seedling Height", value: "25 a 45 cm" },
      { label: "Porte Adulto", labelEn: "Adult Height", value: "6 a 12 metros" },
      { label: "Tratamento de Semente", labelEn: "Seed Treatment", value: "Superação de dormência por escarificação" },
      { label: "Resistência à Seca", labelEn: "Drought Tolerance", value: "Altíssima" },
    ],
    longDetails: "O pequizeiro prospera em solos ácidos e de baixa fertilidade característicos do Cerrado sensu stricto. O processo de germinação é conduzido de forma sustentável com técnicas desenvolvidas nos laboratórios da Oréades.",
    longDetailsEn: "The Pequi tree thrives in acidic and low-fertility soils typical of the Cerrado sensu stricto. Germination is conducted using sustainable techniques developed in Oréades' laboratories."
  },
  {
    id: "jatoba",
    code: "MUD-004",
    title: "Jatobá-do-Cerrado",
    titleEn: "Jatobá Tree",
    scientificName: "Hymenaea stigonocarpa",
    category: "mudas",
    categoryLabel: "Mudas & Sementes",
    categoryLabelEn: "Seedlings & Seeds",
    description: "Árvore imponente de madeira resistente. Frutos ricos em farinha nutritiva consumida por macacos, antas e pela população local.",
    descriptionEn: "Imposing tree with durable wood. Produces fruits rich in nutritious flour eaten by monkeys, tapirs, and locals.",
    imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    priceOrStatus: "R$ 14,00 / muda",
    badge: "Mata Ciliar",
    featured: false,
    specs: [
      { label: "Altura da Muda", labelEn: "Seedling Height", value: "35 a 55 cm" },
      { label: "Porte Adulto", labelEn: "Adult Height", value: "10 a 20 metros" },
      { label: "Grupo Ecológico", labelEn: "Ecological Group", value: "Secundária tardia / Clímax" },
      { label: "Desenvolvimento", labelEn: "Development", value: "Médio a Lento" },
    ],
    longDetails: "Ideal para recomposição de Reserva Legal (RL) e Áreas de Preservação Permanente (APP). O Jatobá cria microclimas favoráveis ao surgimento de novas plântulas nativas.",
    longDetailsEn: "Ideal for Legal Reserve and Permanent Preservation Area restoration. Jatobá creates favorable microclimates for new native seedling emergence."
  },
  {
    id: "muvuca-sementes",
    code: "SEM-010",
    title: "Muvuca de Sementes Nativas (Semeadura Direta)",
    titleEn: "Native Seed Mix (Direct Seeding)",
    category: "mudas",
    categoryLabel: "Mudas & Sementes",
    categoryLabelEn: "Seedlings & Seeds",
    description: "Mistura balanceada com mais de 35 espécies nativas (pioneiras, secundárias e climácicas) e adubo verde para reflorestamento em larga escala.",
    descriptionEn: "Balanced mixture with over 35 native species and green manure for large-scale direct seed restoration.",
    imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800",
    priceOrStatus: "Orçamento por kg / hectare",
    badge: "Larga Escala",
    featured: true,
    specs: [
      { label: "Rendimento", labelEn: "Coverage", value: "40 a 60 kg por hectare" },
      { label: "Variedade", labelEn: "Diversity", value: "35+ espécies nativas brasileiras" },
      { label: "Método de Aplicação", labelEn: "Application Method", value: "Manual ou Mecanizado (Plantadeira)" },
      { label: "Taxa de Germinação", labelEn: "Germination Rate", value: "> 85%" },
    ],
    longDetails: "A técnica da 'muvuca' reduz o custo por hectare em até 60% comparado ao plantio convencional de mudas. As sementes são preparadas com inóculos e tratamentos para quebrar a dormência conforme o protocolo científico da Oréades.",
    longDetailsEn: "The direct seeding method reduces cost per hectare by up to 60% compared to traditional seedling planting. Seeds are inoculated and dormancy-treated following Oréades' scientific protocols."
  },
  {
    id: "car-geoprocessamento",
    code: "SIG-101",
    title: "Mapeamento e Regularização de CAR & PRAD",
    titleEn: "CAR & PRAD Environmental Mapping",
    category: "geoprocessamento",
    categoryLabel: "Serviços SIG",
    categoryLabelEn: "GIS Services",
    description: "Delimitação de precisão centimétrica de Reserva Legal, APPs, vegetação nativa e áreas consolidadas para conformidade com o Código Florestal.",
    descriptionEn: "Centimeter-precision mapping of Legal Reserves, APPs, native vegetation, and consolidated land for environmental compliance.",
    imageUrl: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800",
    priceOrStatus: "Serviço sob orçamento",
    badge: "Certificado SIG",
    featured: true,
    specs: [
      { label: "Tecnologia", labelEn: "Technology", value: "Sensoriamento Remoto & Drones GNSS RTK" },
      { label: "Entrega", labelEn: "Delivery Format", value: "Shapefile (.shp), GeoTIFF e Relatório Técnico" },
      { label: "Validade Legal", labelEn: "Legal Validity", value: "Assinado por Engenheiro Florestal / Cartógrafo" },
      { label: "Prazo Médio", labelEn: "Turnaround Time", value: "5 a 10 dias úteis" },
    ],
    longDetails: "Realizado pelo Centro de Geoprocessamento da Oréades em Mineiros-GO. Inclui análise temporal do uso do solo com imagens de satélite desde 2008 para garantir total segurança jurídica ao produtor rural.",
    longDetailsEn: "Conducted by Oréades' Geoprocessing Center in Mineiros-GO. Includes historical land use time-series analysis using satellite imagery since 2008 to ensure legal compliance."
  },
  {
    id: "drone-multiespectral",
    code: "SIG-102",
    title: "Levantamento Aerofotogramétrico com Drone",
    titleEn: "Drone Photogrammetry & NDVI Mapping",
    category: "geoprocessamento",
    categoryLabel: "Serviços SIG",
    categoryLabelEn: "GIS Services",
    description: "Mapeamento aéreo de alta resolução espacial (2 a 5 cm/pixel), geração de curvas de nível, MDT/MDS e índices de saúde da vegetação.",
    descriptionEn: "High spatial resolution aerial mapping (2-5cm/pixel), elevation contour generation, DTM/DSM, and vegetation health indices.",
    imageUrl: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800",
    priceOrStatus: "Serviço sob orçamento",
    badge: "Alta Precisão",
    featured: false,
    specs: [
      { label: "Resolução Espacial", labelEn: "Spatial Resolution", value: "GSD < 3 cm" },
      { label: "Produtos Gerados", labelEn: "Outputs", value: "Ortomosaico, Curvas de Nível (1m), Nuvem de Pontos" },
      { label: "Aplicações", labelEn: "Applications", value: "Planejamento de Plantio, Curvas de Nível, Microbacias" },
      { label: "Equipamentos", labelEn: "Equipment", value: "Drones RTK e Sensores Multiespectrais" },
    ],
    longDetails: "Essencial para projetos de engenharia ambiental, contorno de curvas de nível em lavouras e identificação prévia de processos erosivos (voçorocas e sulcos) antes que causem danos irreparáveis ao solo.",
    longDetailsEn: "Essential for environmental engineering projects, soil conservation contour lines, and early identification of erosion gullies before irreparable land damage occurs."
  },
  {
    id: "diagnostico-nascentes",
    code: "SIG-103",
    title: "Diagnóstico Hidrográfico e Mapeamento de Nascentes",
    titleEn: "Hydrographic Diagnosis & Spring Mapping",
    category: "geoprocessamento",
    categoryLabel: "Serviços SIG",
    categoryLabelEn: "GIS Services",
    description: "Levantamento em campo e modelagem espacial de sub-bacias hidrográficas, medindo a vazão, qualidade e nível de degradação de nascentes.",
    descriptionEn: "Field surveys and spatial modeling of river sub-basins, measuring water flow, quality, and degradation levels of springs.",
    imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800",
    priceOrStatus: "Serviço sob orçamento",
    badge: "Recursos Hídricos",
    featured: false,
    specs: [
      { label: "Escopo", labelEn: "Scope", value: "Mapeamento físico, químico e ambiental" },
      { label: "Metodologia", labelEn: "Methodology", value: "Protocolo de Avaliação Rápida de Rios (PAR)" },
      { label: "Relatório", labelEn: "Report", value: "Plano de Recuperação com croquis e lista de espécies" },
      { label: "Equipe", labelEn: "Team", value: "Biólogos, Hidrólogos e Analistas GIS" },
    ],
    longDetails: "Utilizado com sucesso no projeto Jacuba Vivo em Mineiros-GO, onde 32 nascentes foram mapeadas, cercadas e recuperadas, garantindo a segurança hídrica da população e das propriedades rurais.",
    longDetailsEn: "Successfully deployed in the Jacuba Vivo project in Mineiros-GO, mapping, fencing, and restoring 32 springs to ensure water security for urban and rural areas."
  },
  {
    id: "guia-sementes-livro",
    code: "PUB-201",
    title: "Guia Ilustrado de Identificação de Sementes e Frutos do Cerrado",
    titleEn: "Illustrated Guide to Seeds and Fruits of the Cerrado",
    category: "publicacoes",
    categoryLabel: "Guias & Livros",
    categoryLabelEn: "Guides & Books",
    description: "Livro impresso de alta qualidade com fotos em cores reais, período de coleta, quebra de dormência e manejo ecológico de 120 espécies.",
    descriptionEn: "High-quality printed guidebook featuring full-color photos, collection calendars, dormancy techniques, and ecological management for 120 species.",
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800",
    priceOrStatus: "R$ 45,00 (Impresso) / PDF Grátis",
    badge: "Publicação Oficial",
    featured: true,
    specs: [
      { label: "Páginas", labelEn: "Pages", value: "240 páginas ilustradas" },
      { label: "Formato", labelEn: "Format", value: "Brochura 16x23 cm / PDF Digital" },
      { label: "Autores", labelEn: "Authors", value: "Corpo Técnico e Científico Oréades" },
      { label: "ISBN", labelEn: "ISBN", value: "978-65-80123-04-1" },
    ],
    longDetails: "Um marco na literatura botânica do Centro-Oeste. O guia atende tanto estudantes e pesquisadores quanto produtores rurais e coletores comunitários de sementes.",
    longDetailsEn: "A milestone in Central-West botanical literature. Serves students, researchers, farmers, and community seed collectors alike."
  },
  {
    id: "manual-restauracao",
    code: "PUB-202",
    title: "Manual Prático de Restauração Ecológica em Propriedades Rurais",
    titleEn: "Practical Manual for Farm Ecological Restoration",
    category: "publicacoes",
    categoryLabel: "Guias & Livros",
    categoryLabelEn: "Guides & Books",
    description: "Passo a passo com desenhos técnicos e fotos mostrando como preparar o solo, combater formigas, controlar capim invasor e plantar mudas.",
    descriptionEn: "Step-by-step practical guide with technical diagrams showing soil preparation, ant control, invasive grass eradication, and tree planting.",
    imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
    priceOrStatus: "Download Gratuito (PDF)",
    badge: "Download Grátis",
    featured: false,
    specs: [
      { label: "Formato", labelEn: "Format", value: "PDF Interativo para Download" },
      { label: "Páginas", labelEn: "Pages", value: "88 páginas" },
      { label: "Licença", labelEn: "License", value: "Creative Commons (Uso livre sem fins lucrativos)" },
      { label: "Idioma", labelEn: "Language", value: "Português (Brasil)" },
    ],
    longDetails: "Elaborado a partir da experiência prática de 20 anos da Oréades recuperando áreas no bioma Cerrado. Contém tabelas de espaçamento de plantio e combinação de espécies pioneiras e secundárias.",
    longDetailsEn: "Developed from 20 years of hands-on experience restoring the Cerrado biome. Features spacing tables and species pioneer/secondary combination guides."
  },
  {
    id: "castanha-baru",
    code: "SOC-301",
    title: "Castanha de Baru Torrada Artesanal (Pacote 200g)",
    titleEn: "Artisanal Roasted Baru Nuts (200g)",
    category: "sociobiodiversidade",
    categoryLabel: "Sociobiodiversidade",
    categoryLabelEn: "Sociobiodiversity",
    description: "Castanha nativa do Cerrado, rica em proteínas, ferro e gorduras saudáveis. Coletada e torrada artesanalmente por famílias rurais.",
    descriptionEn: "Native Cerrado nut, rich in protein, iron, and healthy fats. Harvested and roasted sustainably by local rural families.",
    imageUrl: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=800",
    priceOrStatus: "R$ 28,00 / pacote",
    badge: "Comércio Justo",
    featured: true,
    specs: [
      { label: "Peso Líquido", labelEn: "Net Weight", value: "200 gramas" },
      { label: "Origem", labelEn: "Origin", value: "Rede de Coletores Mineiros-GO" },
      { label: "Processamento", labelEn: "Processing", value: "Torra suave sem adição de conservantes" },
      { label: "Certificação", labelEn: "Certification", value: "Produto de Manejo Sustentável do Cerrado" },
    ],
    longDetails: "Ao adquirir a castanha de baru, você fortalece diretamente a renda das famílias de pequenos agricultores e extrativistas que protegem a vegetação nativa em suas propriedades.",
    longDetailsEn: "By purchasing baru nuts, you directly support smallholder farming families and extractivists who protect standing native forests on their lands."
  },
  {
    id: "mel-cerrado",
    code: "SOC-302",
    title: "Mel Multifloral do Cerrado Nativo (Pote 500g)",
    titleEn: "Native Cerrado Wildflower Honey (500g)",
    category: "sociobiodiversidade",
    categoryLabel: "Sociobiodiversidade",
    categoryLabelEn: "Sociobiodiversity",
    description: "Mel puro colhido em caixas de apicultura sustentável instaladas em reservas preservadas do Cerrado perto do Parque Nacional das Emas.",
    descriptionEn: "Pure honey harvested from sustainable beehives located in preserved Cerrado reserves near Emas National Park.",
    imageUrl: "https://images.unsplash.com/photo-1587049352847-4a222e784d38?auto=format&fit=crop&q=80&w=800",
    priceOrStatus: "R$ 35,00 / pote",
    badge: "100% Puro",
    featured: false,
    specs: [
      { label: "Volume", labelEn: "Volume", value: "500 gramas em vidro" },
      { label: "Florada", labelEn: "Blossom Source", value: "Flores nativas do Cerrado (Pequi, Ipê, Barbatimão)" },
      { label: "Qualidade", labelEn: "Quality", value: "Não pasteurizado, sem aditivos químicos" },
      { label: "Inspecionado", labelEn: "Inspected", value: "S.I.F. / Registro Sanitário Oficial" },
    ],
    longDetails: "Um produto delicioso que incentiva os produtores a manterem a flora silvestre intacta para o pasto apícola, unindo conservação ambiental e desenvolvimento econômico sustentável.",
    longDetailsEn: "A delicious product encouraging landowners to preserve native vegetation for bee foraging, merging environmental conservation with sustainable economic growth."
  },
  {
    id: "album-dia-d-ambiente",
    code: "ALB-001",
    title: "Álbum Fotográfico: Dia D+ Ambiente",
    titleEn: "Photo Album: Dia D+ Ambiente Event",
    category: "albuns",
    categoryLabel: "Álbuns de Campo",
    categoryLabelEn: "Field Photo Albums",
    description: "Acervo de 186 fotografias de alta resolução documentando a mobilização socioambiental e reflorestamento comunitário.",
    descriptionEn: "Collection of 186 high-resolution field photos documenting community environmental mobilization and planting.",
    imageUrl: "https://lh3.googleusercontent.com/d/11OFSsEk6Oui6kZj_662eVPYzirnnQAQ6",
    priceOrStatus: "186 Fotos Registradas",
    badge: "Acervo Oficial",
    featured: true,
    specs: [
      { label: "Total de Imagens", labelEn: "Total Images", value: "186 Registros Fotográficos" },
      { label: "Localização", labelEn: "Location", value: "Sudoeste Goiano / Parque das Emas" },
      { label: "Acesso", labelEn: "Access", value: "Acesso Livre / Google Drive Integrado" },
      { label: "Licença", labelEn: "License", value: "Uso Institucional e Educacional" }
    ],
    longDetails: "Galeria e acervo fotográfico de campo cobrindo as ações do evento Dia D+ Ambiente promovido pela Oréades no Sudoeste de Goiás.",
    longDetailsEn: "Field photo album covering the activities of the Dia D+ Ambiente event held by Oréades in southwestern Goiás."
  },
  {
    id: "album-corredores-biodiversidade",
    code: "ALB-002",
    title: "Álbum Fotográfico: Corredores de Biodiversidade",
    titleEn: "Photo Album: Biodiversity Corridors",
    category: "albuns",
    categoryLabel: "Álbuns de Campo",
    categoryLabelEn: "Field Photo Albums",
    description: "Acervo de 54 fotos georreferenciadas do monitoramento de fauna, flora e conectividade florestal no Cerrado.",
    descriptionEn: "Collection of 54 georeferenced photos monitoring wildlife, flora, and forest connectivity in the Cerrado.",
    imageUrl: "https://lh3.googleusercontent.com/d/1ztVmgQx6LbgwjF9j-47sqU1qWviHRrHO",
    priceOrStatus: "54 Fotos Registradas",
    badge: "Georreferenciado",
    featured: true,
    specs: [
      { label: "Total de Imagens", labelEn: "Total Images", value: "54 Registros Georreferenciados" },
      { label: "Localização", labelEn: "Location", value: "Corredores Ecológicos / Mineiros-GO" },
      { label: "Acesso", labelEn: "Access", value: "Acesso Livre / Mapeamento SIG" },
      { label: "Licença", labelEn: "License", value: "Uso Científico e Ambiental" }
    ],
    longDetails: "Fotografias técnicas e científicas documentando o estado de conservação dos corredores biológicos entre fragmentos do Cerrado.",
    longDetailsEn: "Technical and scientific photos documenting the conservation status of ecological corridors connecting Cerrado fragments."
  }
];

import { Project, DocumentItem, NewsItem, TeamMember } from "./types";

export const IMAGES = {
  heroBg: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1920", // Nature/forest
  cerradoLandscape: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=1200", // Savannah landscape
  plantingSeed: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1200", // Plant seed and young seedling sprout in soil
  gisMapping: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200", // Geographic cartography & GIS topographic mapping
  educationClass: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1200", // Environmental education outdoors
  riverSpring: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1200", // Clean river spring with riparian forest
};

export const PROJECTS: Project[] = [
  {
    id: "semeando-cerrado",
    title: "Semeando o Cerrado",
    titleEn: "Seeding the Cerrado",
    category: "reforestation",
    description: "Fortalecimento da cadeia de sementes nativas por meio de capacitação de coletores tradicionais e fomento a viveiros comunitários.",
    descriptionEn: "Strengthening the native seed supply chain through training of traditional collectors and fostering community nurseries.",
    longDescription: "O projeto Semeando o Cerrado visa resgatar e valorizar o conhecimento tradicional sobre as espécies nativas do Cerrado. Através do engajamento de famílias rurais, assentados e comunidades locais em Mineiros e região, criamos uma rede estruturada de coletores de sementes nativas. O projeto oferece capacitação técnica para coleta sustentável, beneficiamento, armazenamento e comercialização de sementes, garantindo geração de renda aliada à conservação ambiental. Essas sementes alimentam viveiros que produzem mudas de alta qualidade para reflorestamento de áreas degradadas no entorno do Parque Nacional das Emas.",
    longDescriptionEn: "The Seeding the Cerrado project aims to recover and value traditional knowledge of native Cerrado species. Engaging rural families, settlers, and local communities in Mineiros and the surrounding region, we created a structured network of native seed collectors. The project provides technical training for sustainable harvesting, processing, storage, and commercialization of seeds, securing income generation coupled with environmental conservation. These seeds feed nurseries that produce high-quality seedlings for the reforestation of degraded areas surrounding the Emas National Park.",
    impact: "Mais de 12 toneladas de sementes nativas coletadas e 85 famílias rurais beneficiadas com renda direta.",
    impactEn: "Over 12 tons of native seeds collected and 85 rural families benefited with direct income.",
    status: "active",
    year: "Desde 2018",
    imageUrl: IMAGES.plantingSeed,
    stats: [
      { label: "Famílias Beneficiadas", value: "85+" },
      { label: "Sementes Coletadas", value: "12,4 Ton" },
      { label: "Espécies Mapeadas", value: "120+" },
      { label: "Mudas Produzidas", value: "350.000" }
    ]
  },
  {
    id: "corredor-emas-taquari",
    title: "Corredor Ecológico Emas-Taquari",
    titleEn: "Emas-Taquari Ecological Corridor",
    category: "gis",
    description: "Utilização de geoprocessamento e sensoriamento remoto de ponta para planejar e conectar fragmentos de Cerrado no sudoeste goiano.",
    descriptionEn: "Using state-of-the-art geoprocessing and remote sensing to plan and connect Cerrado forest fragments in southwestern Goiás.",
    longDescription: "A fragmentação de habitats é um dos maiores desafios para a fauna do Cerrado. Neste projeto, a equipe de geotecnologias da Oréades mapeou fragmentos de floresta e savana na bacia do rio Taquari, conectando-os ao Parque Nacional das Emas. Através do software de SIG (Sistemas de Informação Geográfica), identificamos rotas ideais de fluxo gênico de animais (como a onça-pintada e o lobo-guará) e as sobrepusemos com as propriedades rurais da região. Dessa forma, negociamos diretamente com os proprietários de terras para a restauração florestal em pontos críticos, transformando passivos ambientais em corredores de vida.",
    longDescriptionEn: "Habitat fragmentation is one of the greatest challenges for Cerrado wildlife. In this project, Oréades' geotechnology team mapped forest and savanna fragments in the Taquari river basin, connecting them to Emas National Park. Through GIS software, we identified ideal gene flow routes for animals (like the jaguar and maned wolf) and overlaid them with local private rural properties. We collaborate directly with landowners for forest restoration in critical areas, turning environmental liabilities into corridors of life.",
    impact: "Planejamento e conexão de 15.000 hectares de florestas, com dezenas de proprietários rurais engajados.",
    impactEn: "Planning and connection of 15,000 hectares of forests, with dozens of rural landowners engaged.",
    status: "active",
    year: "Desde 2012",
    imageUrl: IMAGES.gisMapping,
    stats: [
      { label: "Área Mapeada", value: "15.000 ha" },
      { label: "Propriedades Engajadas", value: "48" },
      { label: "Corredores Estabelecidos", value: "4" },
      { label: "Hectares em Restauração", value: "450" }
    ]
  },
  {
    id: "jacuba-vivo",
    title: "Jacuba Vivo",
    titleEn: "Jacuba River springs",
    category: "planning",
    description: "Recuperação ambiental das matas ciliares e nascentes do Córrego Jacuba, manancial de abastecimento de água do município de Mineiros.",
    descriptionEn: "Environmental recovery of riparian forests and springs of the Jacuba stream, the water supply source for the city of Mineiros.",
    longDescription: "O Córrego Jacuba é vital para a sobrevivência e desenvolvimento da cidade de Mineiros, Goiás, fornecendo 100% da água potável urbana. O avanço desordenado de pastagens e agricultura estava degradando suas cabeceiras. O projeto Jacuba Vivo faz o diagnóstico físico e social de todas as 42 nascentes da bacia, mapeando áreas de erosão e degradação. Com técnicas de cercamento de nascentes, instalação de fossas sépticas ecológicas em propriedades rurais vizinhas e plantio de mudas nativas nas áreas ciliares, protegemos a qualidade e a vazão da água para o presente e para as futuras gerações.",
    longDescriptionEn: "The Jacuba Stream is vital for the survival and development of Mineiros, Goiás, supplying 100% of the urban drinking water. Disorganized expansion of pastures and agriculture was degrading its headwaters. The Jacuba Vivo project conducts physical and social diagnoses of all 42 springs in the basin, mapping erosion and degradation. Utilizing techniques like spring fencing, installing ecological septic tanks in adjacent farms, and planting native trees along riparian buffers, we protect water quality and flow for present and future generations.",
    impact: "Proteção direta e cercamento de 32 nascentes, com plantio de 45.000 mudas ciliares.",
    impactEn: "Direct protection and fencing of 32 springs, with 45,000 riparian seedlings planted.",
    status: "active",
    year: "Desde 2020",
    imageUrl: IMAGES.riverSpring,
    stats: [
      { label: "Nascentes Protegidas", value: "32 de 42" },
      { label: "Mudas Ciliares", value: "45.000" },
      { label: "Área de Preservação", value: "120 ha" },
      { label: "Qualidade da Água", value: "+30% Melhor" }
    ]
  },
  {
    id: "cerrado-nas-escolas",
    title: "Cerrado nas Escolas",
    titleEn: "Cerrado in Schools",
    category: "education",
    description: "Formação de multiplicadores ambientais nas escolas públicas de Goiás, promovendo trilhas ecológicas, palestras e hortas didáticas.",
    descriptionEn: "Training environmental educators in public schools in Goiás, promoting ecological trails, lectures, and educational gardens.",
    longDescription: "A conservação de longo prazo só é possível se as novas gerações conhecerem a riqueza do bioma sob seus pés. O Cerrado nas Escolas leva técnicos e biólogos da Oréades para a sala de aula e, mais importante, leva os alunos para o campo! Promovemos trilhas ecológicas no Parque Nacional das Emas, oficinas práticas de plantio de árvores nativas, e ajudamos as escolas a implementar hortas escolares sustentáveis e viveiros pedagógicos de sementes do Cerrado. Estimulamos as crianças a valorizar o Cerrado como a 'caixa d'água do Brasil' e berço de biodiversidade única no planeta.",
    longDescriptionEn: "Long-term conservation is only possible if new generations understand the richness of the biome beneath their feet. Cerrado in Schools takes Oréades' technicians and biologists into classrooms, and more importantly, takes students into the field! We organize ecological trails in the Emas National Park, practical tree planting workshops, and help schools construct organic gardens and pedagogical nurseries of Cerrado seeds. We inspire children to appreciate the Cerrado as the 'water tower of Brazil' and home to unique biodiversity.",
    impact: "Mais de 12.000 alunos de escolas públicas engajados em atividades práticas de educação ambiental.",
    impactEn: "Over 12,000 public school students engaged in practical environmental education activities.",
    status: "active",
    year: "Desde 2005",
    imageUrl: IMAGES.educationClass,
    stats: [
      { label: "Alunos Atendidos", value: "12.500+" },
      { label: "Escolas Participantes", value: "34" },
      { label: "Professores Capacitados", value: "280" },
      { label: "Trilhas Guiadas", value: "150+" }
    ]
  }
];

export const DOCUMENTS: DocumentItem[] = [
  {
    id: "guia-sementes",
    title: "Guia Ilustrado de Identificação de Sementes e Frutos do Cerrado",
    titleEn: "Illustrated Guide to Seeds and Fruits of the Cerrado",
    category: "book",
    author: "Equipe Técnica Oréades",
    year: "2021",
    size: "18.4 MB",
    description: "Um guia prático com fotos em alta resolução, período de coleta, quebra de dormência e indicação ecológica de mais de 100 espécies arbóreas do Cerrado brasileiro.",
    descriptionEn: "A practical guide with high-resolution photos, harvest seasons, dormancy breaking techniques, and ecological indices for over 100 tree species native to the Cerrado.",
    downloadUrl: "#"
  },
  {
    id: "mapa-cobertura-2025",
    title: "Mapa de Uso e Ocupação do Solo do Sudoeste de Goiás - Edição 2025",
    titleEn: "Land Use and Soil Cover Map of Southwestern Goiás - 2025 Edition",
    category: "map",
    author: "Centro de Geoprocessamento Oréades",
    year: "2025",
    size: "45.1 MB (TIFF / SHP)",
    description: "Base cartográfica vetorial e raster de alta resolução espacial baseada em imagens Sentinel-2, mapeando florestas, savanas, pastagens e lavouras agrícolas com 95% de acurácia.",
    descriptionEn: "High-resolution vector and raster cartographic database compiled from Sentinel-2 imagery, mapping forests, savannas, pastures, and crops with 95% accuracy.",
    downloadUrl: "#"
  },
  {
    id: "relatorio-impacto",
    title: "Relatório de Atividades e Impacto Socioambiental - 20 Anos de Oréades",
    titleEn: "Activity and Socio-Environmental Impact Report - 20 Years of Oréades",
    category: "report",
    author: "Diretoria Executiva",
    year: "2022",
    size: "8.2 MB",
    description: "Documento oficial que consolida o histórico de reflorestamento, famílias beneficiadas, parcerias, e o balanço financeiro e de governança da instituição ao longo de duas décadas.",
    descriptionEn: "Official document consolidating the history of reforestation, families benefited, partnerships, and the financial and governance report of the institution over two decades.",
    downloadUrl: "#"
  },
  {
    id: "artigo-geo-nascentes",
    title: "Artigo: Modelagem Geoespacial para Priorização de Recuperação de Nascentes Degradadas",
    titleEn: "Paper: Geospatial Modeling for Prioritizing Recovery of Degraded Springs",
    category: "article",
    author: "Faria, R. & Santos, C. E.",
    year: "2023",
    size: "2.1 MB",
    description: "Estudo científico que demonstra o método multicritério desenvolvido na Oréades para mapear e classificar a vulnerabilidade ambiental das nascentes da bacia do rio Jacuba.",
    descriptionEn: "Scientific study demonstrating the multi-criteria methodology developed by Oréades to map and classify the environmental vulnerability of springs in the Jacuba River basin.",
    downloadUrl: "#"
  }
];

export const NEWS: NewsItem[] = [
  {
    id: "news-500k-arvores",
    title: "Oréades comemora marco de 500.000 árvores nativas plantadas no Cerrado",
    titleEn: "Oréades celebrates milestone of 500,000 native trees planted in the Cerrado",
    summary: "Através da articulação de parcerias com produtores locais e redes de coletores de sementes nativas, a ONG alcança marca histórica na restauração ecológica.",
    summaryEn: "Through partnerships with local farmers and networks of native seed collectors, the NGO reaches a historic milestone in ecological restoration.",
    content: "O Sudoeste de Goiás ganhou um reforço verde monumental. A ONG Oréades - Centro de Geoprocessamento, sediada em Mineiros-GO, atingiu o marco de 500 mil mudas de árvores do Cerrado plantadas. O esforço faz parte de uma série de projetos de compensação ambiental, conexão de corredores biológicos e recuperação de bacias hidrográficas. Entre as espécies mais plantadas estão o Ipê-amarelo, o Baru, o Jacarandá-do-Cerrado, e o Jatobá. A coordenadora de restauração, Fernanda Souza, ressalta que o sucesso deve-se ao envolvimento comunitário: 'Não plantamos apenas árvores, desenvolvemos relações sustentáveis com os produtores locais e geramos renda para famílias de coletores de sementes.'",
    contentEn: "Southwestern Goiás has received a monumental green boost. The NGO Oréades - Centro de Geoprocessamento, based in Mineiros-GO, reached the milestone of 500,000 native Cerrado trees planted. The initiative is part of environmental offsetting projects, wildlife corridor connections, and river basin restoration. Among the most planted species are Yellow Ipê, Baru, Jacarandá-do-Cerrado, and Jatobá. Restoration coordinator Fernanda Souza highlights that community involvement is key: 'We don't just plant trees; we build sustainable partnerships with local landowners and generate income for seed collectors.'",
    date: "12 de Junho, 2026",
    category: "Restauração",
    categoryEn: "Restoration",
    imageUrl: IMAGES.cerradoLandscape,
    readTime: "4 min de leitura"
  },
  {
    id: "news-plano-diretor",
    title: "Oréades apoia prefeitura de Mineiros na elaboração do novo Plano Diretor Ambiental",
    titleEn: "Oréades supports Mineiros government in creating the new Environmental Master Plan",
    summary: "Sistemas de Informação Geográfica (SIG) da Oréades são utilizados para mapear áreas de risco geológico e definir zonas de expansão urbana sustentável.",
    summaryEn: "Oréades' GIS technology is utilized to map geological risk areas and define sustainable urban expansion zones.",
    content: "A equipe técnica da Oréades entregou à Prefeitura Municipal de Mineiros-GO os mapas temáticos definitivos que servirão de base para a revisão do Plano Diretor. Usando imagens de satélite de altíssima resolução e levantamentos de campo com GPS de precisão centimétrica, o centro mapeou todas as Áreas de Preservação Permanente (APPs) urbanas, as zonas de recarga de aquíferos e as encostas com alta vulnerabilidade a deslizamentos e erosões. Com essa inteligência territorial, os tomadores de decisão municipais podem criar políticas públicas para garantir o crescimento ordenado e ecológico da cidade, evitando tragédias climáticas.",
    contentEn: "Oréades' technical team delivered to the Municipal Government of Mineiros-GO the cartographic thematic maps that will serve as the base for the Master Plan revision. Using ultra-high-resolution satellite imagery and field surveys with high-precision GPS, the center mapped all urban Permanent Preservation Areas (APPs), aquifer recharge zones, and steep slopes highly vulnerable to erosion. With this territorial intelligence, municipal planners can create policies to guide orderly and eco-friendly city growth.",
    date: "28 de Maio, 2026",
    category: "Geoprocessamento",
    categoryEn: "Geoprocessing",
    imageUrl: IMAGES.gisMapping,
    readTime: "3 min de leitura"
  },
  {
    id: "news-dia-cerrado",
    title: "Mutirão 'Semeando Futuro' mobiliza escolas locais para a proteção das águas",
    titleEn: "'Seeding Future' mobilization engages local schools to protect river waters",
    summary: "Estudantes mineirenses participaram da soltura de sementes e plantio direto de mudas em matas ciliares no entorno do rio Jacuba.",
    summaryEn: "Students from Mineiros participated in seed release and direct seedling planting along the riparian forests of the Jacuba river.",
    content: "Em celebração ao Dia Mundial da Água, a Oréades realizou o mutirão 'Semeando Futuro' que reuniu cerca de 450 crianças de escolas públicas municipais de Mineiros. As crianças foram guiadas por biólogos em uma caminhada pedagógica pelas margens do Córrego Jacuba, onde ajudaram a plantar mudas nativas e espalharam sementes pré-germinadas de espécies pioneiras. Além do contato direto com a terra, os alunos participaram de dinâmicas lúdicas para compreender o ciclo da água e a importância das raízes profundas do Cerrado na captação da chuva e manutenção dos rios brasileiros.",
    contentEn: "In celebration of World Water Day, Oréades held the 'Seeding Future' event, gathering around 450 public school children from Mineiros. Guided by biologists on an educational walk along the Jacuba Stream, they helped plant native seedlings and dispersed pre-germinated seeds of pioneer species. Besides playing in the soil, students joined educational games to understand the water cycle and how deep Cerrado roots act as natural sponges, feeding Brazilian aquifers.",
    date: "22 de Março, 2026",
    category: "Educação",
    categoryEn: "Education",
    imageUrl: IMAGES.educationClass,
    readTime: "5 min de leitura"
  }
];

export const TEAM: TeamMember[] = [
  {
    name: "Dr. Renato de Faria",
    role: "Diretor Presidente e Especialista em Geoprocessamento",
    roleEn: "Executive Director & Geoprocessing Specialist",
    bio: "Engenheiro Florestal e Doutor em Ciências Ambientais pela UFG. Há mais de 25 anos estuda o Cerrado goiano, pioneiro no uso de SIG aplicado à conservação biológica no sudoeste do estado.",
    bioEn: "Forestry Engineer and Ph.D. in Environmental Sciences from UFG. Over 25 years studying the Goiás Cerrado, pioneer in using GIS applied to biological conservation in the southwestern state.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    email: "renato@oreades.org.br"
  },
  {
    name: "Dra. Fernanda Souza",
    role: "Coordenadora de Restauração Ecológica",
    roleEn: "Ecological Restoration Coordinator",
    bio: "Bióloga com mestrado em Botânica Tropical. Responsável por coordenar o projeto 'Semeando o Cerrado', liderando o relacionamento técnico com os coletores tradicionais e os testes de quebra de dormência.",
    bioEn: "Biologist with a Master's in Tropical Botany. Co-coordinates the 'Seeding the Cerrado' project, overseeing community collection operations and seed germination protocols.",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    email: "fernanda.souza@oreades.org.br"
  },
  {
    name: "Carlos Eduardo Santos",
    role: "Analista de Sistemas de Informação Geográfica",
    roleEn: "GIS Analyst & Remote Sensing Expert",
    bio: "Geógrafo e especialista em Sensoriamento Remoto por radar e satélite. Desenvolve os mapas temáticos de monitoramento ambiental e o banco de dados espaciais da Oréades.",
    bioEn: "Geographer and specialist in Radar and Satellite Remote Sensing. Designs the environmental monitoring thematic maps and maintains Oréades' spatial database.",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    email: "carlos.gis@oreades.org.br"
  },
  {
    name: "Mariana Lima, M.Sc.",
    role: "Coordenadora de Educação e Mobilização Comunitária",
    roleEn: "Environmental Education Coordinator",
    bio: "Educadora e pedagoga com especialização em Educação do Campo. Responsável por articular o 'Cerrado nas Escolas' e os mutirões comunitários com produtores rurais.",
    bioEn: "Educator and pedagogue specialized in Rural Education. Manages the 'Cerrado in Schools' program and facilitates community engagement with local rural communities.",
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
    email: "mariana.lima@oreades.org.br"
  }
];

export const IMPACT_STATS = [
  { value: "500.000+", label: "Árvores Plantadas", labelEn: "Trees Planted" },
  { value: "15.000 ha", label: "Área de Corredores Mapeada", labelEn: "Corridor Area Mapped" },
  { value: "12.000+", label: "Estudantes Educados", labelEn: "Students Educated" },
  { value: "32 de 42", label: "Nascentes Recuperadas", labelEn: "Water Springs Restored" },
  { value: "85+", label: "Famílias Rurais Beneficiadas", labelEn: "Rural Families Supported" },
  { value: "12 Ton", label: "Sementes Nativas Coletadas", labelEn: "Native Seeds Harvested" }
];

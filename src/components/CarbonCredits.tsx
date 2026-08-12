import React, { useState } from "react";
import {
  FileText,
  Download,
  Eye,
  Handshake,
  Image as ImageIcon,
  X,
  ExternalLink,
  ShieldCheck,
  TreePine,
  Maximize2,
  FileDown,
  Info,
  CheckCircle2,
  Search,
  Filter,
  Sparkles,
  Layers,
  BookOpen,
  FolderKanban,
  ChevronLeft,
  ChevronRight,
  Grid
} from "lucide-react";

interface CarbonCreditsProps {
  isEnglish: boolean;
}

interface PartnerImage {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

interface PDFReport {
  id: string;
  title: string;
  category: string;
  date: string;
  size: string;
  pages: string;
  description: string;
  summary: string;
  keyPoints: string[];
  driveUrl: string;
  previewUrl: string;
  featured?: boolean;
}

interface AlbumImage {
  id: string;
  title: string;
  driveUrl: string;
  directUrl: string;
  caption: string;
}

interface ProjectAlbum {
  id: string;
  title: string;
  location: string;
  coverUrl: string;
  description: string;
  isLogoCover?: boolean;
  images: AlbumImage[];
}

export default function CarbonCredits({ isEnglish }: CarbonCreditsProps) {
  // Modal States
  const [selectedPartner, setSelectedPartner] = useState<PartnerImage | null>(null);
  const [selectedPdf, setSelectedPdf] = useState<PDFReport | null>(null);
  const [activeTabModal, setActiveTabModal] = useState<"summary" | "preview">("summary");

  // Album Modal States
  const [selectedAlbum, setSelectedAlbum] = useState<ProjectAlbum | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  // Search and Category filter for PDFs
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  // Cover Logo for Album "Corredores de Biodiversidade"
  const corridorCoverLogo = {
    title: "Corredores de Biodiversidade",
    driveUrl: "https://drive.google.com/file/d/1ztVmgQx6LbgwjF9j-47sqU1qWviHRrHO/view?usp=drive_link",
    directUrl: "https://lh3.googleusercontent.com/d/1ztVmgQx6LbgwjF9j-47sqU1qWviHRrHO",
  };

  // 12 Images for "Corredores de Biodiversidade" Album
  const corridorAlbumImages: AlbumImage[] = [
    {
      id: "corridor-01",
      title: "Corredores de Biodiversidade - Registro 01",
      driveUrl: "https://drive.google.com/file/d/14qAVIv-YOlek4OC8PqLiuQuZJIzJ2NcX/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/14qAVIv-YOlek4OC8PqLiuQuZJIzJ2NcX",
      caption: "Mapeamento e monitoramento contínuo dos corredores de biodiversidade no bioma Cerrado."
    },
    {
      id: "corridor-02",
      title: "Corredores de Biodiversidade - Registro 02",
      driveUrl: "https://drive.google.com/file/d/1FPy8Ld151LYtYCMsRY6gq8ACsB3aykdT/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1FPy8Ld151LYtYCMsRY6gq8ACsB3aykdT",
      caption: "Conectividade de fragmentos florestais nativos para fluxo gênico da fauna silvestre."
    },
    {
      id: "corridor-03",
      title: "Corredores de Biodiversidade - Registro 03",
      driveUrl: "https://drive.google.com/file/d/1446Z7VS6rDukakvJMnzfGlCg6Jbag_j6/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1446Z7VS6rDukakvJMnzfGlCg6Jbag_j6",
      caption: "Áreas de conservação e manejo sustentável no âmbito do projeto de créditos de carbono."
    },
    {
      id: "corridor-04",
      title: "Corredores de Biodiversidade - Registro 04",
      driveUrl: "https://drive.google.com/file/d/1pX-9OFa4uTRco3M8WiH98uLBzbj2mDu5/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1pX-9OFa4uTRco3M8WiH98uLBzbj2mDu5",
      caption: "Proteção de nascentes e matas de galeria ao longo do corredor biológico."
    },
    {
      id: "corridor-05",
      title: "Corredores de Biodiversidade - Registro 05",
      driveUrl: "https://drive.google.com/file/d/1u60oDz1JAZR-1M4tPspf1u0qJl-ASUkG/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1u60oDz1JAZR-1M4tPspf1u0qJl-ASUkG",
      caption: "Levantamento e inventário técnico de biodiversidade nas parcelas georreferenciadas."
    },
    {
      id: "corridor-06",
      title: "Corredores de Biodiversidade - Registro 06",
      driveUrl: "https://drive.google.com/file/d/1f5AQZuLGpIL74YwdAWjwmDfDqiqK2rRG/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1f5AQZuLGpIL74YwdAWjwmDfDqiqK2rRG",
      caption: "Restauração de áreas degradadas com espécies florestais nativas do Cerrado."
    },
    {
      id: "corridor-07",
      title: "Corredores de Biodiversidade - Registro 07",
      driveUrl: "https://drive.google.com/file/d/1a5i4hC6QP0uJss59O1BgJzCIkH-vk0fG/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1a5i4hC6QP0uJss59O1BgJzCIkH-vk0fG",
      caption: "Preservação da vegetação nativa e mitigação de impactos sobre a fauna local."
    },
    {
      id: "corridor-08",
      title: "Corredores de Biodiversidade - Registro 08",
      driveUrl: "https://drive.google.com/file/d/1ESgAu49HhGTKvM7xJj-PAmHMssJyzTDH/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1ESgAu49HhGTKvM7xJj-PAmHMssJyzTDH",
      caption: "Monitoramento por imagens de alta precisão e ações territoriais de REDD+."
    },
    {
      id: "corridor-09",
      title: "Corredores de Biodiversidade - Registro 09",
      driveUrl: "https://drive.google.com/file/d/1fEJhYgNBRveph9dzjORfh-9wJZIJRBO5/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1fEJhYgNBRveph9dzjORfh-9wJZIJRBO5",
      caption: "Integração socioambiental e conservação biológica contínua nas propriedades rurais."
    },
    {
      id: "corridor-10",
      title: "Corredores de Biodiversidade - Registro 10",
      driveUrl: "https://drive.google.com/file/d/1fyqaooUml3LhtG0MejydHbxZw6cdiVnn/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1fyqaooUml3LhtG0MejydHbxZw6cdiVnn",
      caption: "Registro de campo e acompanhamento ecológico de cobenefícios da biodiversidade."
    },
    {
      id: "corridor-11",
      title: "Corredores de Biodiversidade - Registro 11",
      driveUrl: "https://drive.google.com/file/d/12yIqp2NA82VWSEhXVSTgjCveLqG3MlCG/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/12yIqp2NA82VWSEhXVSTgjCveLqG3MlCG",
      caption: "Faixas de proteção e conservação permanente no Sudoeste Goiano."
    },
    {
      id: "corridor-12",
      title: "Corredores de Biodiversidade - Registro 12",
      driveUrl: "https://drive.google.com/file/d/1s9ZKIyUWHpUkoN4o-YrQB1loJsGrti-H/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1s9ZKIyUWHpUkoN4o-YrQB1loJsGrti-H",
      caption: "Documentação de campo integrada à governança do projeto de carbono."
    },
    {
      id: "corridor-13",
      title: "Corredores de Biodiversidade - Registro 13",
      driveUrl: "https://drive.google.com/file/d/19cCmIH-O5iduPwe-ficuCoC5V9NdY0pF/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/19cCmIH-O5iduPwe-ficuCoC5V9NdY0pF",
      caption: "Registro de campo e monitoramento contínuo do corredor ecológico."
    },
    {
      id: "corridor-14",
      title: "Corredores de Biodiversidade - Registro 14",
      driveUrl: "https://drive.google.com/file/d/1qoSS4d1eLt3_elgl2ueBY9G7uya9-POe/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1qoSS4d1eLt3_elgl2ueBY9G7uya9-POe",
      caption: "Acompanhamento da vegetação nativa e conectividade territorial."
    },
    {
      id: "corridor-15",
      title: "Corredores de Biodiversidade - Registro 15",
      driveUrl: "https://drive.google.com/file/d/1D0-p6TByHzxQ9VPK5q1DA0Im2t6wgnPl/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1D0-p6TByHzxQ9VPK5q1DA0Im2t6wgnPl",
      caption: "Mapeamento das faixas de preservação e fluxo gênico da fauna."
    },
    {
      id: "corridor-16",
      title: "Corredores de Biodiversidade - Registro 16",
      driveUrl: "https://drive.google.com/file/d/1WBqKy88OHR2HWK7FpqNqKKiwaNgFfmRL/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1WBqKy88OHR2HWK7FpqNqKKiwaNgFfmRL",
      caption: "Monitoramento de áreas de regeneração natural no bioma Cerrado."
    },
    {
      id: "corridor-17",
      title: "Corredores de Biodiversidade - Registro 17",
      driveUrl: "https://drive.google.com/file/d/1NLkChK6Q1ngomXqkUhh2RKiIHtg_3AX7/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1NLkChK6Q1ngomXqkUhh2RKiIHtg_3AX7",
      caption: "Inspeção técnica e documentação de cobenefícios da biodiversidade."
    },
    {
      id: "corridor-18",
      title: "Corredores de Biodiversidade - Registro 18",
      driveUrl: "https://drive.google.com/file/d/1v7h4IqOU_DHaBLuWl0q6rfJRVgQ3vjbC/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1v7h4IqOU_DHaBLuWl0q6rfJRVgQ3vjbC",
      caption: "Levantamento georreferenciado e integridade do habitat silvestre."
    },
    {
      id: "corridor-19",
      title: "Corredores de Biodiversidade - Registro 19",
      driveUrl: "https://drive.google.com/file/d/1eHWVnYNELTj1OgmI2hdi1spf3JdE9hNA/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1eHWVnYNELTj1OgmI2hdi1spf3JdE9hNA",
      caption: "Conservação permanente de áreas ripárias e matas de galeria."
    },
    {
      id: "corridor-20",
      title: "Corredores de Biodiversidade - Registro 20",
      driveUrl: "https://drive.google.com/file/d/1l_Q_Mk7OWUqNirxfTp99iFZr5ibPy2yM/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1l_Q_Mk7OWUqNirxfTp99iFZr5ibPy2yM",
      caption: "Monitoramento ambiental contínuo nas propriedades participantes."
    },
    {
      id: "corridor-21",
      title: "Corredores de Biodiversidade - Registro 21",
      driveUrl: "https://drive.google.com/file/d/1u0vriZKwcq9brh2tVCX_K_6cOg9USM_6/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1u0vriZKwcq9brh2tVCX_K_6cOg9USM_6",
      caption: "Documentação fotográfica das parcelas de amostragem de ecossistema."
    },
    {
      id: "corridor-22",
      title: "Corredores de Biodiversidade - Registro 22",
      driveUrl: "https://drive.google.com/file/d/1wptBr5aq1NjpNwKjRk4ACobI2__rQhDP/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1wptBr5aq1NjpNwKjRk4ACobI2__rQhDP",
      caption: "Acompanhamento da cobertura vegetal e biomassa no Cerrado."
    },
    {
      id: "corridor-23",
      title: "Corredores de Biodiversidade - Registro 23",
      driveUrl: "https://drive.google.com/file/d/1JQULvdxdvVE8YXg0q29eltc4Wg7HG5eK/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1JQULvdxdvVE8YXg0q29eltc4Wg7HG5eK",
      caption: "Preservação de corredores ecológicos estratégicos no Sudoeste Goiano."
    },
    {
      id: "corridor-24",
      title: "Corredores de Biodiversidade - Registro 24",
      driveUrl: "https://drive.google.com/file/d/1aDTYJfmBY5O59Lrp-1_KwLM5piQTwmCo/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1aDTYJfmBY5O59Lrp-1_KwLM5piQTwmCo",
      caption: "Mapeamento das faixas de proteção e corredores biológicos."
    },
    {
      id: "corridor-25",
      title: "Corredores de Biodiversidade - Registro 25",
      driveUrl: "https://drive.google.com/file/d/1TBd1jaMO633IvPT0IazphhbM8F3dOcvS/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1TBd1jaMO633IvPT0IazphhbM8F3dOcvS",
      caption: "Levantamento fotográfico das áreas protegidas do projeto de carbono."
    },
    {
      id: "corridor-26",
      title: "Corredores de Biodiversidade - Registro 26",
      driveUrl: "https://drive.google.com/file/d/1R787Yu90VQQf2zD88-epcFfvV44ZKpIS/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1R787Yu90VQQf2zD88-epcFfvV44ZKpIS",
      caption: "Registros de campo para validação e verificação de REDD+."
    },
    {
      id: "corridor-27",
      title: "Corredores de Biodiversidade - Registro 27",
      driveUrl: "https://drive.google.com/file/d/1cLry4xa1uPQqBEkkuhUdFVmYyXuEXoNC/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1cLry4xa1uPQqBEkkuhUdFVmYyXuEXoNC",
      caption: "Proteção de habitats e manutenção do fluxo gênico animal."
    },
    {
      id: "corridor-28",
      title: "Corredores de Biodiversidade - Registro 28",
      driveUrl: "https://drive.google.com/file/d/1AUcjjRTn0K7mBOFPEpnMqDNWOsnwA--9/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1AUcjjRTn0K7mBOFPEpnMqDNWOsnwA--9",
      caption: "Verificação da estrutura da vegetação nativa em área preservada."
    },
    {
      id: "corridor-29",
      title: "Corredores de Biodiversidade - Registro 29",
      driveUrl: "https://drive.google.com/file/d/1yXXHuAIOTE2y-ywMatlLPK7zeCa8vwpy/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1yXXHuAIOTE2y-ywMatlLPK7zeCa8vwpy",
      caption: "Acompanhamento da biodiversidade e cobenefícios ambientais."
    },
    {
      id: "corridor-30",
      title: "Corredores de Biodiversidade - Registro 30",
      driveUrl: "https://drive.google.com/file/d/1a4JgR5jM_A9bnGhCCB8OYgQrz8f6Z9-5/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1a4JgR5jM_A9bnGhCCB8OYgQrz8f6Z9-5",
      caption: "Monitoramento contínuo das APPs e Reservas Legais conectadas."
    },
    {
      id: "corridor-31",
      title: "Corredores de Biodiversidade - Registro 31",
      driveUrl: "https://drive.google.com/file/d/1gCOrFrHrET_a5VURoInhVgjEFbg8hJKA/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1gCOrFrHrET_a5VURoInhVgjEFbg8hJKA",
      caption: "Mapeamento fotográfico das parcelas do corredor de biodiversidade."
    },
    {
      id: "corridor-32",
      title: "Corredores de Biodiversidade - Registro 32",
      driveUrl: "https://drive.google.com/file/d/1CKniezSzuupsD-E7SVJrMLdGR8HQrdHV/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1CKniezSzuupsD-E7SVJrMLdGR8HQrdHV",
      caption: "Levantamento de fauna e flora nos corredores ecológicos."
    },
    {
      id: "corridor-33",
      title: "Corredores de Biodiversidade - Registro 33",
      driveUrl: "https://drive.google.com/file/d/1mTffwMHeCJkRcht1TdqggPUJmOGNGZaa/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1mTffwMHeCJkRcht1TdqggPUJmOGNGZaa",
      caption: "Inspeção territorial e prevenção contra queimadas e degradação."
    },
    {
      id: "corridor-34",
      title: "Corredores de Biodiversidade - Registro 34",
      driveUrl: "https://drive.google.com/file/d/1RXBTyVsgVGebUnpXTRJ1LfuMPZJILqXO/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1RXBTyVsgVGebUnpXTRJ1LfuMPZJILqXO",
      caption: "Preservação da vegetação nativa do bioma Cerrado."
    },
    {
      id: "corridor-35",
      title: "Corredores de Biodiversidade - Registro 35",
      driveUrl: "https://drive.google.com/file/d/1NPiaOj2rwKfUjGt1VmEJdJpuJ6xC_LOo/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1NPiaOj2rwKfUjGt1VmEJdJpuJ6xC_LOo",
      caption: "Documentação em campo da conectividade dos fragmentos florestais."
    },
    {
      id: "corridor-36",
      title: "Corredores de Biodiversidade - Registro 36",
      driveUrl: "https://drive.google.com/file/d/1aMVRjGuoFGYHRkl3Rl1eDaF40-NIWeFj/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1aMVRjGuoFGYHRkl3Rl1eDaF40-NIWeFj",
      caption: "Monitoramento das áreas de mitigação ambiental do projeto."
    },
    {
      id: "corridor-37",
      title: "Corredores de Biodiversidade - Registro 37",
      driveUrl: "https://drive.google.com/file/d/1cyTDjq04o6AKmyfEcRIHaUPMOs8brX9B/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1cyTDjq04o6AKmyfEcRIHaUPMOs8brX9B",
      caption: "Mapeamento das zonas de amaciamento e corredores ecológicos."
    },
    {
      id: "corridor-38",
      title: "Corredores de Biodiversidade - Registro 38",
      driveUrl: "https://drive.google.com/file/d/1atFhZEAh53I1sMKk0heAe2wO6UnF_ZP6/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1atFhZEAh53I1sMKk0heAe2wO6UnF_ZP6",
      caption: "Registros de campo para inventário e integridade do solo."
    },
    {
      id: "corridor-39",
      title: "Corredores de Biodiversidade - Registro 39",
      driveUrl: "https://drive.google.com/file/d/1Ae8lOFiQbTJr3VrqxOPeTzvctOMjV_FU/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1Ae8lOFiQbTJr3VrqxOPeTzvctOMjV_FU",
      caption: "Proteção das matas ciliares e corpos d'água adjacentes."
    },
    {
      id: "corridor-40",
      title: "Corredores de Biodiversidade - Registro 40",
      driveUrl: "https://drive.google.com/file/d/1JxvhTuCabDR1ydiXiWfTPSrFE5d46Qw1/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1JxvhTuCabDR1ydiXiWfTPSrFE5d46Qw1",
      caption: "Acompanhamento ecológico permanente nas propriedades rurais."
    },
    {
      id: "corridor-41",
      title: "Corredores de Biodiversidade - Registro 41",
      driveUrl: "https://drive.google.com/file/d/18hlA6ko1dWzDBwykzZBHMl707OabtFJ5/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/18hlA6ko1dWzDBwykzZBHMl707OabtFJ5",
      caption: "Documentação fotográfica georreferenciada de biodiversidade."
    },
    {
      id: "corridor-42",
      title: "Corredores de Biodiversidade - Registro 42",
      driveUrl: "https://drive.google.com/file/d/18nEMO_HWyBAWrFBpAEKyJhy65eQkN-ob/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/18nEMO_HWyBAWrFBpAEKyJhy65eQkN-ob",
      caption: "Avaliação da saúde da vegetação em faixas de transição."
    },
    {
      id: "corridor-43",
      title: "Corredores de Biodiversidade - Registro 43",
      driveUrl: "https://drive.google.com/file/d/1Gv5VMYUCrjcf6bfm3ZwMbpiNo1a8HoYM/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1Gv5VMYUCrjcf6bfm3ZwMbpiNo1a8HoYM",
      caption: "Conservação sustentável das áreas florestais nativas."
    },
    {
      id: "corridor-44",
      title: "Corredores de Biodiversidade - Registro 44",
      driveUrl: "https://drive.google.com/file/d/1vV9xk2qDhrYAN-Zj33S0EoEH6ybdnVjE/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1vV9xk2qDhrYAN-Zj33S0EoEH6ybdnVjE",
      caption: "Mapeamento técnico e auditoria ambiental de campo."
    },
    {
      id: "corridor-45",
      title: "Corredores de Biodiversidade - Registro 45",
      driveUrl: "https://drive.google.com/file/d/1mzA5xy5vLzhcCIad5UjXIe2XHZBBgqj6/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1mzA5xy5vLzhcCIad5UjXIe2XHZBBgqj6",
      caption: "Registros da diversidade biológica no corredor florestal."
    },
    {
      id: "corridor-46",
      title: "Corredores de Biodiversidade - Registro 46",
      driveUrl: "https://drive.google.com/file/d/17O267Tq3LaULrYQpP4_WWCMg7qpLcMQQ/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/17O267Tq3LaULrYQpP4_WWCMg7qpLcMQQ",
      caption: "Acompanhamento da cobertura vegetal e regeneração natural."
    },
    {
      id: "corridor-47",
      title: "Corredores de Biodiversidade - Registro 47",
      driveUrl: "https://drive.google.com/file/d/1VNlJxFsh3jSmZe-sIUKgYTnmDsTr5xW_/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1VNlJxFsh3jSmZe-sIUKgYTnmDsTr5xW_",
      caption: "Preservação da vegetação de Cerrado sensu stricto."
    },
    {
      id: "corridor-48",
      title: "Corredores de Biodiversidade - Registro 48",
      driveUrl: "https://drive.google.com/file/d/1AzLH2nsVkcXKDDKRjlTFX8EhlGR3KRgV/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1AzLH2nsVkcXKDDKRjlTFX8EhlGR3KRgV",
      caption: "Monitoramento de indicadores de qualidade do ecossistema."
    },
    {
      id: "corridor-49",
      title: "Corredores de Biodiversidade - Registro 49",
      driveUrl: "https://drive.google.com/file/d/1TwHUbji21j1q1PbkI_auLStNF2coMbF2/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1TwHUbji21j1q1PbkI_auLStNF2coMbF2",
      caption: "Inspeção das parcelas demarcadas para conservação de carbono."
    },
    {
      id: "corridor-50",
      title: "Corredores de Biodiversidade - Registro 50",
      driveUrl: "https://drive.google.com/file/d/1jqjAFdiA9qhbZ3PwiQpA2iOsc6HlahQ_/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1jqjAFdiA9qhbZ3PwiQpA2iOsc6HlahQ_",
      caption: "Documentação fotográfica do ecossistema e fauna associada."
    },
    {
      id: "corridor-51",
      title: "Corredores de Biodiversidade - Registro 51",
      driveUrl: "https://drive.google.com/file/d/1MxvB0nuVoZ9hB0z9B0sb9Xv8PVdlYJ89/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1MxvB0nuVoZ9hB0z9B0sb9Xv8PVdlYJ89",
      caption: "Mapeamento fotográfico de campo e conservação ecológica."
    },
    {
      id: "corridor-52",
      title: "Corredores de Biodiversidade - Registro 52",
      driveUrl: "https://drive.google.com/file/d/16OfSGf244zTYiOovUueesrFfjffjwMvZ/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/16OfSGf244zTYiOovUueesrFfjffjwMvZ",
      caption: "Acompanhamento técnico da conectividade de habitats."
    },
    {
      id: "corridor-53",
      title: "Corredores de Biodiversidade - Registro 53",
      driveUrl: "https://drive.google.com/file/d/1SpK9CvWpFnGsQ_5bwkFfRXzLkarT2yc6/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1SpK9CvWpFnGsQ_5bwkFfRXzLkarT2yc6",
      caption: "Proteção das faixas de reserva e fauna silvestre no Cerrado."
    },
    {
      id: "corridor-54",
      title: "Corredores de Biodiversidade - Registro 54",
      driveUrl: "https://drive.google.com/file/d/1eJ1uvIXpyAxt_x2u6fnXyKHOyG6yLadF/view?usp=drive_link",
      directUrl: "https://lh3.googleusercontent.com/d/1eJ1uvIXpyAxt_x2u6fnXyKHOyG6yLadF",
      caption: "Registro final do acervo georreferenciado de corredores biológicos."
    }
  ];

  const diaDPlusIds = [
    "11OFSsEk6Oui6kZj_662eVPYzirnnQAQ6", "1OkovatSAoVlegm8j24MAvN8HBM3JE9lL", "1yj4a1N_xfMx1NdSAthyvgp_HS8VZNwPC", "1IPG13Z3KeFbrSf6sWd4vjx2BbfQTiyEv",
    "1oNiVCuLMFfpQH82V0N8xb3oxb4TqhpQt", "1T7xVc5yWUNS7G4nl6AeeUzTlyfjrPsHA", "1-y5RTcL_lUYXCSV9NDdPVuITzUWY9kqe", "1KgkamuB4Po25wBSquKrMykk4scF_vaTE",
    "1oJXdxtU8FSBeKAGjrz_H1lLMDpxDSVxQ", "1T3suhJigSa6ukmnW0hMP8NoTmjpqMi9d", "1Eul52KpN7Wy4TtvdYV1z9e0PquEBZmdo", "1hA8XVXvU94U0eVPtGrIwyYMmutVzRH2n",
    "1gw5rJ_OOTqHBLSOTNChqLSO4wp-5QkdH", "154zTKykVOTFgN_zjso-hiFgl_TBkzz7_", "17I72j7IND6DpMCgXfOvcaIPZ6nkz6F3i", "1sozCTGJtv-Z8uwkEyObO_2Ec8qrSJ3HU",
    "16BCGtBlMTuSeffWHRVvmZr3UxquAN68e", "1N0mamvjO_oPAJHVLL1D8Rn5DRBo2iK4o", "1MHQ2j4Oih0PjHgAvpbsF9kdigablGQY6", "1eMInUstIWp1MMLF5yHtoxWn_gg74U2H_",
    "1RtZbRU2JmdJX_mVcv7PfHXvjnXk9-iAV", "1puLmoazNGxv5ncS_qEM1ZtGEN8-oFQRE", "1geiYSQNIZbpO-e6UHQ4gzF6mfNGxiE1c", "1-G9VRGBu1-W3fGWI55SV16NpvBDHtmSI",
    "1mLVa7bXLtg5d4_N2JZjnDrAPsWRJ5mKu", "1qOSwAvyHBJhfv4FY_cenGdORrnnFzSFi", "1jKoPtJFgj-RL89_iy2ona6V9XO23o9bQ", "1AZFGSryrt2LdCvtiTWoN1PF639NonzVp",
    "1F0LTSgHrNcpq3MenFJZmtttwoLjf1Nq9", "1ndSscxRMAetBKcKeGrVnx35y7pP5peKf", "1HxsXSzJ2XTUdu3wC9a_h5XXsqfF6fbsw", "1QfzkZBG7UbMeUXNWXaqEE-e6nrzi1iX-",
    "1dc8gszuvf-C89gqTxsaBybypxwKFiDVk", "11_HygzbFV7coDHVGkjl33Q-DYWiyNZr0", "1XJYqF3xInLvgYY-0JqLfD2p1myH8QeJE", "1P01ZbhI38GUHISdaKY7x8mkPLDjDRVPz",
    "1biZaiKWPb_iKy2wo2qKwnya4tYYOSlT1", "1HqtKtXRiHilUUOHg802sK4xvQMvmUVGf", "1BJoUdYsEufLvaWLhq_0MFvN73W2trf1R", "1JBqAB1DZzSftxhPnEMYtp9Fq5e1JBOD6",
    "1wnwZ2Q0iHYACtMOGnthdw4ko9RlXiXR0", "1gWAxlvL21oY9Z4xnLl8o8U5k56cQby_o", "1PPBpaef8uA1q5iadRa1TviLRjIhwyWV5", "1YJbKEBBPSnjg9rnasH76rFZsI7lN7YTj",
    "1aNzOYqTxf95YwJghC5tcQ8supbJmZy96", "1RefodqsA08Y45xx4cITaKP9qRLs_TQkD", "15jYclvlHU8ESaRdyPqRUvXjNp9pQDDMY", "1Tm8Rrum7rS-CmhNtI0ierHNvOxjNwSUy",
    "1n4QkC7qTTni1MYWgQDrFUTjLsXKknRRi", "1izkpcmPRKkh028ogDZ02HLX86F9yPOrb", "1UCuz3sUEVZsYAOmBX_UIE9oa_mJkhwwZ", "1pUURLoWwXwDkHMVpyxhNytLdotLqnrbs",
    "1q7mLTh6SCNwCS-wrkVNawAfiyt0oZhJ1", "19tjxZtfsW3fAv5YNIJ6KH91-iTjFLEz8", "1pTr3bagiHI3LRf7qOzlK_rAUhFnF8PFi", "1RstetvGNOI_x64J9JjyAr7muRAiMFuL8",
    "1mFs4qmuf-v2DUgIUTHSu87UrLvV4jB3s", "1YLgvJx2Z7mL09zk4JSlgMqComZy1xEup", "1Fx8KQgRB7C94-tU-CdlJJ3RWHKQpf0mt", "1120maHxWIeHngNyfPXlJj3hC_QCljOkX",
    "1eKUK0HZg90cjCh2uqCd6xCX5U2uFTxXb", "1_55QbcNqBGvQ1wmv92mw_oyE3PAtaTAt", "1R1urzyNvBifFYqTdTcKGBpmNo_qhDC0J", "191K-7dA1xeRrmxXWshj1SyAMV23mmx84",
    "1NxvmNWcEti9Pu0q3EYCSQlz1Ymf00Z_w", "1Hioeshvj_aInjPQy70CCRVL1CJK_bKKP", "1QbRM-S9kn_CaFF0Pbvyit4Qj-4ei9hX_", "1GnnFiHC12s9ETUST7msU3wjbQSIM4Sj1",
    "1CQe5llnhyfIdqugION47p0_d8pKpK1tw", "1DE-mzD8xcOIDJtCX6HBGglB6FtpTTXX4", "1lIHyEi8DcIVhR6-iCfKirfD05FvcZK1-", "1OvRt2Qz_R3pqkufMdg8C_Tokt0AbC5oa",
    "162FbF1iYUnng7ex7P5qhYeUNBs1ym6bz", "1qr8NjRs4k8O5dxYzcHMoCyZPIsdt7LkJ", "1K_jbrd-mLIG_m2f6di_7IXkPl5YzfeHZ", "1lqnm29K3VS0aUYdYe5m5oqKjwC1zIZrd",
    "1gig9GpvY-8u3XcpkxP4YSMHnu0jyd_GW", "1T5bAeSzfd8u21gKW4hb65f50N1LKwWvS", "1600TKWCTa3leIWaXg-tqvrtxFT0xqIMA", "1n38uUP6TZ4nCBG3kgkMfSxOL-dwYTU5i",
    "1Ni5mduoRx5vjiC14VUrE8tXBBxnrXyLA", "1FrdSwHRZBcGOBlq3qUgryXzmp0l6422n", "10YRXKaxG-j8XRKFgSH5bCTTllWqN8chy", "1KkHc7tVu-W7Gkl3TSXcweUEARdg4R40M",
    "1q6fRtHap6GvKuGtnDh6L0T-rDPsMikCc", "1WD-ymZr86kpbHvL3ePfCf6-NBDzXekjC", "1Pnq4FqT6olYDeAxFfnbDB1zAauv2tQfc", "1oQznHB1hTbNAmWEp9WOEHp05msUyx-rX",
    "1eVQo3R5ogXqktJpNirLc2JapTAAnnKQv", "1KNywWx_Y1zLtCq6gfD8ipfSLSzimYLlG", "1elFtvXji_YhjbKp8krsfIs56s-3lhOhy", "1SD4scmqGfYYS7e1jnMEbeiy2ZtlTwH7M",
    "1jjsS4Zuw5ESsgzViaLCptuQS09mBMFdI", "1_6jf5jv1xljTNTqqeBvOMM3lmzoUOHfw", "1VDH0yNbkK786qm0dVHdLQ04yR1LtMK82", "1y1XzxkP00U7l4Za8BHL79kRiDLaNP_aW",
    "1BFYAotnhQI0E1E5cjEGI-wBht1R6Dcor", "1QdyUj5syYQYDemA-ISqc7KFHvEaV4jSj", "15C7CGqlTssHw9aMT_YcUfbPZXzCUyyc7", "1gvdpvIz3VGcMxgXXmbXF8-VRbU1hj589",
    "1oQhm5lqr36JKWjPVTFOUkncwT766ylj4", "1BMt_STcu2YYajUqEmIWDBZW6FBoZl-My", "10uTEY7f3YT76udclUAtN8lDXQW9SuIpa", "1Y0ibzXoCBX2xE2kMDK0-uQLUMSJOeqY7",
    "17vT_iEzIElLtaoBMm0rH-OVwDk4d1zq4", "1OUephgY1_CzkccYjIQNDg4f7kw3kMzCt", "14UZHsCpQmdkn4v1pTrojCxaBSg3NVmk-", "1pA-OL7sxAnGSIcXkvnCoShbJFGb9TBKc",
    "1iHwdGt0FtBNWg-1_69mdR0AAskwee8pR", "1jdebc27dKJ47OHBTqohXjGIQWPRzFKey", "141_q0SLb4qyatiKn7vhMd8qGilPsc84Y", "1z_FDhrzzj5AGetYfBaVsrpcNvZ6vQH2r",
    "1tN4D-Pc8DIaex3qiMrNw3zX37xcqyG3s", "1WbPm3jW1ZRtWBWapOv2vwtvGSkyvGmDm", "1L8Rw3AMB_Glc-oPNWle9dwdb7F8CCecx", "1ygPX7Q46TdIL-hKYnT3DCRJmtqpM-km-",
    "1IIxsooyWQSFkKFivkN9WPSd_WeSBGq0R", "1eqSoNWm8hVE-YhHuOpnrQwu4y9swL9ym", "1_gYZf94ZOUliCTxrLxf0j3Yhw-Wj2L-K", "1mRQ1fyOUwhVkzV-dOd78qS3vsh9kXqqK",
    "1OgFev9V96jjOZ_k2qmFm8nFR05WEiWEF", "1ViAoNkBooplSJExXoTegvSC5KlE6pSx1", "1HlE0bULvLTF5EKVw0tB7fYmywVQH8Fea", "17OuK7nMsIqFgLP5RgGoJSTg_zMAydms-",
    "1ONpVLGp5qczArVfdW0yEin8wr7vuisJr", "1MhBzLghfWrA3Scfu1Fn5ePbPBbNLGIed", "1I_Subl0rS1n_T1rAHwh7UqVAywSkICPR", "15APr9FGmxxecsNVS7dKCZYyQBn6Ki_4G",
    "1BurwT0V9t8IPshT_Yf-Pi6Z8XqayLGcC", "1kyfxzZ4mHvpxztqtqhhQt_azFMo9Kggp", "10uutmDRa7bmqaigtLeUXnfsVNXcfXntv", "1rNZYPz8qAd7iNiVNQymp9bV9FTNGKd8z",
    "1BYrmrozUPl8VgAAt6d8e_sjzkEOjfSQd", "1p2v1cS9o-WKJXCBo1-KN3cjf15TEwJCm", "1LQJv9RlEivrbALlka6s9fPYNSltlJex8", "1hJjW-gAMKu_Zgq_zrMZUQ27-Iv_xkOy8",
    "1qPHBgT5hUh3XRHBiZO2ZSWN_v5z1upEv", "1ezFMi0NeXL1Yblo0zkSu25bBiXWM6JDv", "1BE69mwFeb2iukmkUcrweqEwLJqkrb5Pd", "1Sp4UyaZwvMtxr99KY4PHVkux_0wT3D9I",
    "1sbqAz_1HhnHVjRwSGxCwOAknqD6mgZWL", "1CvRrcmMc6jSAYX_kyVSVcD8TxNJbBDx3", "1G05oegbHBxQTeZb_joZQtzFlrDFwvTCu", "1oVgOdlEmRGWr5LjfF6LrXStWZcktFBAe",
    "1B3d9AkesI4bOzdC00QfFS3Gz0C3YiimO", "1yJVbwew23jbhKEwF_7j_JMinoV6JxAbY", "1hTOD7rkIuEM1M-xz_IovrUJrMahn2Odx", "1XYYM033CSDEWvDI7bWvGjSek3jX1MUEi",
    "15tIWtDTI-icHxhUaZ2-CTx_4-5uROlbk", "13ZP6wN7m8DN5s9Z_X9aivS265FavyJW7", "120gXhg589fTedOeRy-Wv7OQhwd-slw1j", "1NarAuNpArMm7bfv7L1Qj1ZcmAZSmvWdL",
    "1lMr9s2cgKM-luM_xGpuOCn5t76oZ9ZLM", "15H5bf2Hi17369uHHEdwEueUvxNerzV9H", "1bMswbE7qn880KAsobnjxetDekjZPaY2i", "1lepwqmdSgPZIhcvYYIZjhtQ6QXyMiD5d",
    "1FBejWUqTKJypwVN4o5mnjzoy6r5sp85I", "1DyhE2Sqcxrr2apoL4KkIY8MIXNTfEiWZ", "1As75VFsMRrpCoi1Ky28LwoDV8UXjpv17", "1fGqsQTJUWo3HTCVfh8Lpha3ALJeDsVzJ",
    "1CpCwwfwe4QZ39HrahzMYuHodyPqi-xka", "1YYXyU0eWPjBhweGh1Lwar9COhgOOobQA", "1AEGORvh5OejM2p3WLPPPDHYi_oi6cAgb", "1tZ09srFX6cdH7yg2BiQ7Ttsb_mBFwz0R",
    "1f0ozVqAwpiMwZka7ZHZjGqU817eu5LBm", "1o1Mlas5Fw2vp7Fk9PrVIagFurNthn9Qo", "1yjo4wyx1g8KD6qkkPM9CPagXeALXizBN", "14Aj6ZuDtruQnwLt9kHlB3kIINw-UryZm",
    "1Tr-oBE8qmrbh5iqG7GKDOaJ4Jb_Cx0F9", "1juyjxTAzjQjvwh5mi3TGKbwzNhNYyPMC", "1jXeEvuge8L3xVzZOEqyXYdgkeO_jBX29", "1iwcbqM7jGZ6zwoKOngYHYUPleVEVMGBB",
    "1QzXnEpQ5fAO_qPjPBPi82S3lnPnf3IkV", "1U1hC9AKSUpuOmxt0OeM7IxDsOhYG_hhM", "1c5oANrmIitcgRqDO-R6IcF7E150YulFP",
    "17kRO0Hg0W8hYDI-4CmkzFv-vC42NVlrw", "1WWUYulqmaPY2bDUkPiNT8_tffrvrSvju", "1a8-pVAuxUmDysnqSFzGzcKMTTlV9dr-r", "18K7fJDbN0GAhSwAf-bJOH14W_ldhKlEV",
    "1VKfx6tvJbzwLZXSobF8rTx7oVimOMaDn", "1KE81tbKkPH1eK8DB5s1FZHcbQSWQgY5Z", "1bXP0PlenyA1sVfq8iC2Aq1uVakvlcXGl", "12ZCUzu7QOPz7ZvSRTxYV7u9rI-jz1RUA",
    "187r_c2jtDF_bOfvEIv8rPXikFnnMtjmA", "1_oD8u-bWI_j4v5uZu4B7evhBeijLndjK", "15KEJzHBpMyY5lizxDBdhjNcBzTIwYNgC", "1m5mfi-4D-RQdICa8SY5hSP8Ggiwhk1fd",
    "1mojKNGW3Q_vZaHEcH6AoRmWmkZgRo4IB", "1P57XRv7i3P31fN9UkMr_5e4f8Hj4BSGU", "1XdBfjW1TlPR5qMBYo4m1tzQ6v25n1gOu", "1-9NyLKDJ9u2U5sMNkiQpspl5JWgLf5z7",
    "1SxaxXdSvomsyq7wurtZOOaR84Y0CR5sa"
  ];

  const diaDPlusAlbumImages: AlbumImage[] = diaDPlusIds.map((id, index) => ({
    id: `dia-d-${index + 1}`,
    title: `Dia D+ Ambiente - Registro ${index + 1}`,
    driveUrl: `https://drive.google.com/file/d/${id}/view?usp=drive_link`,
    directUrl: `https://lh3.googleusercontent.com/d/${id}`,
    caption: `Ações ambientais, engajamento comunitário e sustentabilidade no projeto (${index + 1}/${diaDPlusIds.length}).`
  }));

  // Albums list matching user's requested cards format
  const projectAlbums: ProjectAlbum[] = [
    {
      id: "corredores-biodiversidade",
      title: "Corredores de Biodiversidade",
      location: "Sudoeste Goiano",
      coverUrl: "https://lh3.googleusercontent.com/d/1ztVmgQx6LbgwjF9j-47sqU1qWviHRrHO",
      isLogoCover: true,
      description: "Mapeamento e monitoramento contínuo dos corredores ecológicos no Cerrado com 54 registros fotográficos.",
      images: corridorAlbumImages
    },
    {
      id: "dia-d-ambiente",
      title: "Dia D+ Ambiente",
      location: "Sudoeste Goiano",
      coverUrl: "https://lh3.googleusercontent.com/d/11OFSsEk6Oui6kZj_662eVPYzirnnQAQ6",
      isLogoCover: false,
      description: `Registro fotográfico completo do evento Dia D+ Ambiente (${diaDPlusAlbumImages.length} fotos). Ações socioambientais e preservação.`,
      images: diaDPlusAlbumImages
    },
    {
      id: "inventario-biomassa",
      title: "Inventário de Biomassa em Campo",
      location: "Mineiros, GO",
      coverUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000",
      description: "Medição de diâmetro e altura das árvores nativas para cálculo de carbono estocado.",
      images: [
        {
          id: "inv-01",
          title: "Inventário de Biomassa - Medição de Campo",
          driveUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000",
          directUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000",
          caption: "Medição de diâmetro à altura do peito (DAP) e amostragem de biomassa."
        },
        {
          id: "inv-02",
          title: "Levantamento Florestal de Espécies",
          driveUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1000",
          directUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1000",
          caption: "Mapeamento e inventário taxonômico de parcelas permanentes."
        }
      ]
    },
    {
      id: "plantio-mudas",
      title: "Plantio de Mudas Nativas para Restauração",
      location: "Bacia do Rio Formoso",
      coverUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000",
      description: "Mudas de Baru, Jatobá e Ipê destinadas ao reflorestamento de áreas degradadas.",
      images: [
        {
          id: "plant-01",
          title: "Viveiro e Prepara de Mudas",
          driveUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000",
          directUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000",
          caption: "Mudas de espécies nativas do Cerrado selecionadas para reflorestamento e recomposição de APPs."
        }
      ]
    },
    {
      id: "corredores-agua",
      title: "Monitoramento de Corredores de Água",
      location: "Sudoeste Goiano",
      coverUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1000",
      description: "Florestas de galeria e APPs protegidas sob o programa de conservação e REDD+.",
      images: [
        {
          id: "agua-01",
          title: "Proteção de Nascentes e Matas Ciliares",
          driveUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1000",
          directUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1000",
          caption: "Preservação contínua de recursos hídricos e vegetação ripária protegida."
        }
      ]
    }
  ];

  // Partner Images from user prompt
  const partnerImages: PartnerImage[] = [
    {
      id: 1,
      title: "Parceiro do Projeto de Carbono 01",
      category: "Apoio Institucional",
      imageUrl: "https://i.postimg.cc/75ZZ3WXd/0fd354e8dc.gif",
      description: "Entidade parceira na validação de inventário florestal e créditos de carbono no Cerrado."
    },
    {
      id: 2,
      title: "Parceiro do Projeto de Carbono 02",
      category: "Fomento Socioambiental",
      imageUrl: "https://i.postimg.cc/LJ88tbNd/62ae1f52df.gif",
      description: "Cooperação financeira e técnica para restauração de nascentes e bacias hídricas."
    },
    {
      id: 3,
      title: "Parceiro do Projeto de Carbono 03",
      category: "Conservação & Sustentabilidade",
      imageUrl: "https://i.postimg.cc/sMggYNKk/62c7d9d493.gif",
      description: "Incentivo à proteção do bioma Cerrado e geração de renda comunitária."
    },
    {
      id: 4,
      title: "Parceiro do Projeto de Carbono 04",
      category: "Pesquisa & Monitoramento",
      imageUrl: "https://i.postimg.cc/nXhh4P0f/75a37d6985.gif",
      description: "Apoio ao monitoramento por satélite e geoprocessamento do estoque de biomassa."
    },
    {
      id: 5,
      title: "Reserva Conservada & Unidade de Proteção",
      category: "Área de Preservação",
      imageUrl: "https://i.postimg.cc/QFddQySv/7b8ef7a26b.jpg",
      description: "Área de conservação monitorada para projetos REDD+ e restauração florestal."
    },
    {
      id: 6,
      title: "Área de Manejo e Reflorestamento Nativo",
      category: "Corredor Ecológico",
      imageUrl: "https://i.postimg.cc/0zyyYBcq/87637ed7fb.jpg",
      description: "Talhões georreferenciados para retenção e sequestro contínuo de CO₂e no solo e biomassa."
    },
    {
      id: 7,
      title: "Parque Nacional das Emas - Reserva de Carbono",
      category: "Unidade de Conservação Federal",
      imageUrl: "https://i.postimg.cc/qNvvs5jr/parque-das-emas15772a2ac7.jpg",
      description: "Área de influência do projeto de conservação de biodiversidade e créditos socioambientais."
    }
  ];

  // Helper to extract File ID from Google Drive URL
  const getDriveEmbedUrl = (url: string) => {
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://drive.google.com/file/d/${match[1]}/preview`;
    }
    return url;
  };

  // 21 PDF Reports list with full Google Drive links
  const pdfReports: PDFReport[] = [
    {
      id: "pdf-01",
      title: "Relatório Técnico 01 - Documento de Concepção do Projeto (PDD) REDD+",
      category: "PDD & Concepção do Projeto",
      date: "2025 / 2026",
      size: "14.2 MB",
      pages: "68 págs",
      featured: true,
      description: "Documento oficial de concepção do projeto REDD+ nas bacias do Sudoeste Goiano. Apresenta o diagnóstico da linha de base e estimativa de emissões evitadas.",
      summary: "Este documento técnico define a concepção estrutural do projeto de conservação florestal REDD+. Estabelece a linha de base do desmatamento evitado, inventário inicial e matriz de governança ambiental para proteção do bioma Cerrado.",
      keyPoints: [
        "Metodologia validada para estimativa de biomassa e retenção de carbono",
        "Mapeamento detalhado de 15.700 hectares sob proteção",
        "Plano de integridade e cobenefícios socioambientais"
      ],
      driveUrl: "https://drive.google.com/file/d/1PFG7OsLjnGn1KFLvqNHSMDEU8q0SmmBO/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1PFG7OsLjnGn1KFLvqNHSMDEU8q0SmmBO/view?usp=drive_link")
    },
    {
      id: "pdf-02",
      title: "Relatório Técnico 02 - Inventário de Biomassa e Carbono Florestal",
      category: "Inventário Florestal & Biomassa",
      date: "2025",
      size: "8.5 MB",
      pages: "42 págs",
      featured: true,
      description: "Metodologia detalhada de amostragem em campo para medição de DAP, altura e volume de madeira em áreas de Cerrado e matas de galeria.",
      summary: "Relatório com dados de amostragem direta em parcelas permanentes no Cerrado. Apresenta cálculos quantitativos de biomassa acima do solo, raízes e estoque orgânico por hectare.",
      keyPoints: [
        "Amostragem em campo com alta precisão geoestatística",
        "Medição de biomassa em árvores nativas e serapilheira",
        "Cálculos auditáveis para validação técnica"
      ],
      driveUrl: "https://drive.google.com/file/d/15gl_04BDWZEdRurWuRRwIibEKmsLJouE/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/15gl_04BDWZEdRurWuRRwIibEKmsLJouE/view?usp=drive_link")
    },
    {
      id: "pdf-03",
      title: "Relatório Técnico 03 - Mapeamento de Uso do Solo e SIG Multitemporal",
      category: "SIG & Geoprocessamento",
      date: "2025",
      size: "11.8 MB",
      pages: "36 págs",
      description: "Análise multitemporal baseada em imagens de satélite Sentinel-2 e Landsat, mapeando as dinâmicas de cobertura vegetal e uso do solo.",
      summary: "Estudo cartográfico detalhado que analisa as mudanças no uso da terra ao longo de dez anos. Utiliza imagens de satélite para comprovar a manutenção da cobertura florestal e ausência de desmatamento.",
      keyPoints: [
        "Série histórica de imagens Sentinel-2 e Landsat",
        "Classificação supervisionada com validação de campo",
        "Geração de mapas de alta resolução para auditoria"
      ],
      driveUrl: "https://drive.google.com/file/d/1AC-YRubMCs7rt435XaFtodG3Wbdt3_VR/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1AC-YRubMCs7rt435XaFtodG3Wbdt3_VR/view?usp=drive_link")
    },
    {
      id: "pdf-04",
      title: "Relatório Técnico 04 - Avaliação de Impacto na Biodiversidade",
      category: "Impacto Socioambiental",
      date: "2024 / 2025",
      size: "6.1 MB",
      pages: "30 págs",
      description: "Mapeamento da fauna e flora local com identificação de espécies ameaçadas e avaliação dos cobenefícios ecológicos da conservação.",
      summary: "Diagnóstico da biodiversidade presente na reserva. Relata o registro de espécies ameaçadas de extinção (como o tamanduá-bandeira e lobo-guará) e comprova a eficácia dos corredores ecológicos.",
      keyPoints: [
        "Monitoramento por armadilhas fotográficas e avistamentos",
        "Catalogação de flora nativa de alto valor ecológico",
        "Cobrança e validação de cobenefícios da biodiversidade"
      ],
      driveUrl: "https://drive.google.com/file/d/1M2tUsiqLdUr1LEmicyVZkNIe7vws2vPx/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1M2tUsiqLdUr1LEmicyVZkNIe7vws2vPx/view?usp=drive_link")
    },
    {
      id: "pdf-05",
      title: "Relatório Técnico 05 - Plano de Manejo e Prevenção de Incêndios",
      category: "Monitoramento & Proteção",
      date: "2025",
      size: "9.3 MB",
      pages: "28 págs",
      description: "Protocolo operacional de aceiros, monitoramento de focos de calor via geotecnologia e integração com brigadas comunitárias.",
      summary: "Plano estratégico focado na prevenção e combate a incêndios florestais. Apresenta o mapeamento de riscos, cronograma de manutenção de aceiros e alertas automatizados por satélite.",
      keyPoints: [
        "Sistema de alerta precoce de queimadas via satélite",
        "Ações preventivas e treinamento de brigadas locais",
        "Redução comprovada de focos de calor na região"
      ],
      driveUrl: "https://drive.google.com/file/d/1oofPN2wQ454UJlh3gpQSw4IyA8mLp1Px/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1oofPN2wQ454UJlh3gpQSw4IyA8mLp1Px/view?usp=drive_link")
    },
    {
      id: "pdf-06",
      title: "Relatório Técnico 06 - Demonstração de Adicionalidade e Permanência",
      category: "Validação & Certificação",
      date: "2025",
      size: "7.8 MB",
      pages: "25 págs",
      description: "Análise técnica demonstrando a adicionalidade financeira e ambiental das ações de conservação frente ao cenário tendencial.",
      summary: "Relatório rigoroso sobre a adicionalidade do projeto. Demonstra que a proteção das florestas só é viável graças aos incentivos dos créditos de carbono, garantindo a permanência dos estoques por longo prazo.",
      keyPoints: [
        "Demonstração clara de adicionalidade financeira e ecológica",
        "Mecanismos de mitigação de risco de reversão",
        "Reserva de proteção para garantia de permanência"
      ],
      driveUrl: "https://drive.google.com/file/d/1rBMrhPvX3yCE2vcYL8oVNqTSL8sIhGcm/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1rBMrhPvX3yCE2vcYL8oVNqTSL8sIhGcm/view?usp=drive_link")
    },
    {
      id: "pdf-07",
      title: "Relatório Técnico 07 - Diagnóstico Hídrico e Proteção de Nascentes",
      category: "Recursos Hídricos",
      date: "2025",
      size: "10.4 MB",
      pages: "32 págs",
      description: "Monitoramento da vazão e qualidade de água em nascentes recuperadas e áreas de preservação permanente protegidas.",
      summary: "Estudo limnológico e hidrológico das bacias inseridas no projeto. Comprova a melhoria na qualidade da água e a vazão sustentada em nascentes e rios protegidos.",
      keyPoints: [
        "Análise físico-química e biológica de corpos d'água",
        "Mapeamento georreferenciado de olhos d'água protegidos",
        "Recuperação da capacidade de recarga dos aquíferos"
      ],
      driveUrl: "https://drive.google.com/file/d/1WFZfg5ZmmWyGZY0leWb7Zzgx5trWiiGs/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1WFZfg5ZmmWyGZY0leWb7Zzgx5trWiiGs/view?usp=drive_link")
    },
    {
      id: "pdf-08",
      title: "Relatório Técnico 08 - Envolvimento Comunitário e Salvaguardas Sociais",
      category: "Impacto Socioambiental",
      date: "2024 / 2025",
      size: "5.7 MB",
      pages: "22 págs",
      description: "Resultados do processo de consulta prévia, livre e informada com famílias agricultoras e comunidades rurais locais.",
      summary: "Relatório focado no pilar social do projeto. Detalha as oficinas participativas, treinamento de comunidades locais e a justa repartição de benefícios gerados pelos créditos de carbono.",
      keyPoints: [
        "Cumprimento integral de salvaguardas sociais e ambientais",
        "Consulta Prévia, Livre e Informada realizada na região",
        "Inclusão de pequenos produtores e coletores rurais"
      ],
      driveUrl: "https://drive.google.com/file/d/1JYMl0_Fm5zJU6-UYMcASl0nViDiljW-M/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1JYMl0_Fm5zJU6-UYMcASl0nViDiljW-M/view?usp=drive_link")
    },
    {
      id: "pdf-09",
      title: "Relatório Técnico 09 - Projeto ARR Reflorestamento com Mudas Nativas",
      category: "PDD & Concepção do Projeto",
      date: "2025 / 2026",
      size: "12.1 MB",
      pages: "40 págs",
      description: "Diretrizes técnicas para restauração florestal em APPs através do plantio direto de espécies nativas do Cerrado.",
      summary: "Documento orientador do programa de reflorestamento e restauração. Estabelece o mix de espécies nativas (Baru, Jatobá, Pequi, Ipê), espaçamento de plantio e manutenção preventiva.",
      keyPoints: [
        "Plantio de mais de 1,2 milhão de mudas nativas",
        "Seleção de espécies com alta capacidade de remoção de CO₂",
        "Protocolo de monitoramento do crescimento das mudas"
      ],
      driveUrl: "https://drive.google.com/file/d/1wmIc5oB5pJVanysM1uuL8NfZaSkj32Xi/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1wmIc5oB5pJVanysM1uuL8NfZaSkj32Xi/view?usp=drive_link")
    },
    {
      id: "pdf-10",
      title: "Relatório Técnico 10 - Escaneamento Laser e Validação por LiDAR",
      category: "Inventário Florestal & Biomassa",
      date: "2025",
      size: "15.0 MB",
      pages: "48 págs",
      description: "Uso de dados de varredura laser aerotransportada (LiDAR) para estimativa volumétrica de alta precisão do dossel florestal.",
      summary: "Relatório de aplicação de tecnologia de ponta no inventário florestal. Mostra o uso do sensoriamento LiDAR para criar modelos digitais de copa e calcular o volume exato de biomassa.",
      keyPoints: [
        "Mapeamento tridimensional de estrutura de copa e altura",
        "Redução drástica da margem de erro na medição de carbono",
        "Tecnologia de ponta alinhada às melhores práticas internacionais"
      ],
      driveUrl: "https://drive.google.com/file/d/123h9C8qoQTzEPJ5oHN9k-Wmc57K_f2ra/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/123h9C8qoQTzEPJ5oHN9k-Wmc57K_f2ra/view?usp=drive_link")
    },
    {
      id: "pdf-11",
      title: "Relatório Técnico 11 - Monitoramento de Regeneração Natural Assistida",
      category: "Monitoramento & Proteção",
      date: "2025",
      size: "6.9 MB",
      pages: "26 págs",
      description: "Acompanhamento do desenvolvimento vegetativo em áreas cercadas para regeneração natural assistida (RNA).",
      summary: "Estudo sobre a eficiência do cercamento e manejo de áreas degradadas para recuperação espontânea. Demonstra alto índice de regeneração nativa com custo-benefício otimizado.",
      keyPoints: [
        "Técnicas de isolamento e combate a espécies invasoras",
        "Acompanhamento da densidade de plântulas por m²",
        "Restauração econômica e acelerada de ecossistemas"
      ],
      driveUrl: "https://drive.google.com/file/d/1ZY_0XG1nYhRwURBBnss4ilg0W_V2O6lQ/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1ZY_0XG1nYhRwURBBnss4ilg0W_V2O6lQ/view?usp=drive_link")
    },
    {
      id: "pdf-12",
      title: "Relatório Técnico 12 - Rede de Coleta e Rastreabilidade de Sementes",
      category: "Impacto Socioambiental",
      date: "2025",
      size: "8.1 MB",
      pages: "34 págs",
      description: "Capacitação de coletores locais, rastreabilidade de lotes de sementes e geração de renda sustentável.",
      summary: "Documento que apresenta a articulação da rede de coletores comunitários do Cerrado. Mostra como o projeto gera renda direta para famílias rurais através do fornecimento de sementes nativas.",
      keyPoints: [
        "Rastreabilidade de geolocalização de árvores matrizes",
        "Capacitação técnica em beneficiamento e armazenamento",
        "Geração direta de renda e bioeconomia para famílias locais"
      ],
      driveUrl: "https://drive.google.com/file/d/1hVgLa9sOVphHH9Ce3skOr6PBcCSwe6Dr/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1hVgLa9sOVphHH9Ce3skOr6PBcCSwe6Dr/view?usp=drive_link")
    },
    {
      id: "pdf-13",
      title: "Relatório Técnico 13 - Parecer Independente de Auditoria e Verificação",
      category: "Validação & Certificação",
      date: "2025",
      size: "5.4 MB",
      pages: "20 págs",
      description: "Parecer independente de auditoria confirmando o cumprimento dos padrões internacionais de integridade de carbono.",
      summary: "Relatório emitido por entidade auditora terceira. Valida a conformidade de todos os procedimentos metodológicos, quantificação de créditos e salvaguardas sociais executadas.",
      keyPoints: [
        "Auditoria de conformidade por entidade independente",
        "Aprovação sem ressalvas das metodologias aplicadas",
        "Garantia de integridade para compradores de créditos"
      ],
      driveUrl: "https://drive.google.com/file/d/1rzvF5XwUyKgyB89sWyERZ0VGLI6ZYdt9/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1rzvF5XwUyKgyB89sWyERZ0VGLI6ZYdt9/view?usp=drive_link")
    },
    {
      id: "pdf-14",
      title: "Relatório Técnico 14 - Modelagem de Riscos Climáticos Regionais",
      category: "SIG & Geoprocessamento",
      date: "2025",
      size: "11.2 MB",
      pages: "38 págs",
      description: "Análise de vulnerabilidade climática regional, projeções de seca e plano de contingência para áreas de conservação.",
      summary: "Estudo de cenários climáticos futuros no Sudoeste Goiano. Avalia o impacto do aumento de temperatura e variações na precipitação, propondo medidas de resiliência e conservação da água.",
      keyPoints: [
        "Modelagem de cenários de seca e estresse hídrico",
        "Estratégias adaptativas de restauração e conservação",
        "Fortalecimento da resiliência climática das propriedades"
      ],
      driveUrl: "https://drive.google.com/file/d/1c-FESzsuaLa9pSmoL1SF8VIH8364tGB1/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1c-FESzsuaLa9pSmoL1SF8VIH8364tGB1/view?usp=drive_link")
    },
    {
      id: "pdf-15",
      title: "Relatório Técnico 15 - Levantamento de Mastofauna e Armadilhas Fotográficas",
      category: "Impacto Socioambiental",
      date: "2025",
      size: "9.7 MB",
      pages: "32 págs",
      description: "Amotragem fotográfica para comprovação do retorno de grandes mamíferos e predadores de topo nos corredores florestais.",
      summary: "Relatório ilustrado com imagens registradas por câmeras de trilha. Comprova a presença constante de onças-pardas, antas, tamanduás e cervos nas áreas conservadas do projeto.",
      keyPoints: [
        "Registros confirmados de espécies topo de cadeia alimentar",
        "Comprovação de funcionalidade dos corredores ecológicos",
        "Banco de dados contínuo de fauna nativa do Cerrado"
      ],
      driveUrl: "https://drive.google.com/file/d/1X0-VuMCq08BQCMRfuwNh05kyoQ9COjGI/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1X0-VuMCq08BQCMRfuwNh05kyoQ9COjGI/view?usp=drive_link")
    },
    {
      id: "pdf-16",
      title: "Relatório Técnico 16 - Análise Pedológica e Solos do Cerrado",
      category: "SIG & Geoprocessamento",
      date: "2025",
      size: "7.4 MB",
      pages: "28 págs",
      description: "Estudo dos solos das bacias hidrográficas monitoradas, correlacionando capacidade de retenção de água e matéria orgânica.",
      summary: "Caracterização física e química dos solos das áreas de restauração. Analisa os teores de matéria orgânica no solo (SOC) e a capacidade de retenção de água em Latossolos e Neossolos.",
      keyPoints: [
        "Amostragem profunda de carbono no solo até 1 metro",
        "Relação entre conservação da vegetação e qualidade do solo",
        "Insumo técnico para expansão de projetos de restauração"
      ],
      driveUrl: "https://drive.google.com/file/d/1ommalQoKkxp1nTVy-U_ROVvfhRr6eCp2/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1ommalQoKkxp1nTVy-U_ROVvfhRr6eCp2/view?usp=drive_link")
    },
    {
      id: "pdf-17",
      title: "Relatório Técnico 17 - Plano de Integração com Parque Nacional das Emas",
      category: "Monitoramento & Proteção",
      date: "2025",
      size: "13.6 MB",
      pages: "44 págs",
      description: "Estratégias conjuntas de proteção na zona de amortecimento do Parque Nacional das Emas com apoio comunitário.",
      summary: "Plano de articulação territorial conectando propriedades privadas ao Parque Nacional das Emas. Cria zonas de amortecimento efetivas e reduz a pressão nas bordas da unidade de conservação.",
      keyPoints: [
        "Conectividade de habitats no entorno da Unidade de Conservação",
        "Apoio a patrulhamentos e brigadas comunitárias",
        "Proteção de um dos ecossistemas mais biodiversos do Brasil"
      ],
      driveUrl: "https://drive.google.com/file/d/12ObnTGF2E3fVJ2ZRV8_2gEQLMk66H1uJ/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/12ObnTGF2E3fVJ2ZRV8_2gEQLMk66H1uJ/view?usp=drive_link")
    },
    {
      id: "pdf-18",
      title: "Relatório Técnico 18 - Prestação de Contas do Fundo Socioambiental",
      category: "Impacto Socioambiental",
      date: "2025",
      size: "4.8 MB",
      pages: "18 págs",
      description: "Transparência total na destinação dos recursos financeiros dos créditos de carbono para projetos comunitários.",
      summary: "Relatório financeiro e de impacto social que apresenta os repasses para o Fundo Socioambiental Oréades, detalhando as benfeitorias realizadas em escolas rurais e comunidades vizinhas.",
      keyPoints: [
        "Prestação de contas 100% transparente e auditável",
        "Investimento direto em educação ambiental e infraestrutura local",
        "Fortalecimento da governança comunitária regional"
      ],
      driveUrl: "https://drive.google.com/file/d/1P3sgvsyPwLn2YziqjwWbVlIQrSmhhJ9Y/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1P3sgvsyPwLn2YziqjwWbVlIQrSmhhJ9Y/view?usp=drive_link")
    },
    {
      id: "pdf-19",
      title: "Relatório Técnico 19 - Matriz de Governança, Rastreabilidade e Registro",
      category: "Validação & Certificação",
      date: "2025",
      size: "6.3 MB",
      pages: "24 págs",
      description: "Estrutura institucional de tomadas de decisão, controle de registros e procedimentos de transparência.",
      summary: "Documento que estabelece a arquitetura de rastreabilidade do projeto. Evita dupla contagem, define o livro de registro público e normatiza a custódia das unidades de carbono emitidas.",
      keyPoints: [
        "Mecanismos rigorosos contra dupla contagem de créditos",
        "Registro público e transparente das transações",
        "Protocolos de governança corporativa e socioambiental"
      ],
      driveUrl: "https://drive.google.com/file/d/1KTxAql7ruTDB7JvQF2Qr3voMw3q2MHSH/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1KTxAql7ruTDB7JvQF2Qr3voMw3q2MHSH/view?usp=drive_link")
    },
    {
      id: "pdf-20",
      title: "Relatório Técnico 20 - Cartografia Digital e Base Cadastral SIG",
      category: "SIG & Geoprocessamento",
      date: "2025",
      size: "16.8 MB",
      pages: "52 págs",
      description: "Camadas vetoriais georreferenciadas dos limites territoriais, Reserva Legal, APPs e polígonos de restauração.",
      summary: "Atlas cartográfico consolidado do projeto. Reúne todos os polígonos georreferenciados em SIRGAS 2000, limites de propriedades e áreas de preservação cadastradas no CAR.",
      keyPoints: [
        "Bases cartográficas padronizadas em datum SIRGAS 2000",
        "Cruzamento automatizado com a base do Cadastro Ambiental Rural (CAR)",
        "Arquivos vetoriais disponíveis para verificação técnica"
      ],
      driveUrl: "https://drive.google.com/file/d/18Uzpz5fXcUI7idoIT_st1uZVn9F7awuF/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/18Uzpz5fXcUI7idoIT_st1uZVn9F7awuF/view?usp=drive_link")
    },
    {
      id: "pdf-21",
      title: "Relatório Técnico 21 - Sumário Executivo de Impacto Consolidado",
      category: "PDD & Concepção do Projeto",
      date: "2025 / 2026",
      size: "8.9 MB",
      pages: "30 págs",
      featured: true,
      description: "Resumo executivo abrangendo metas atingidas, total de carbono retido, reflorestamento e projeções de expansão.",
      summary: "Síntese executiva do projeto de carbono da Oréades no Cerrado. Resume de forma acessível os principais indicadores de desempenho ambiental, social e de preservação territorial.",
      keyPoints: [
        "Consolidação de todos os dados do projeto em um formato objetivo",
        "Apresentação dos principais marcos de impacto ambiental",
        "Visão estratégica para expansão e novos investimentos sustentáveis"
      ],
      driveUrl: "https://drive.google.com/file/d/1ejHsWx_L9C4L_d-wskyiFMPLfH1AB2Sg/view?usp=drive_link",
      previewUrl: getDriveEmbedUrl("https://drive.google.com/file/d/1ejHsWx_L9C4L_d-wskyiFMPLfH1AB2Sg/view?usp=drive_link")
    }
  ];

  // Unique categories for filtering
  const categories = ["Todos", ...Array.from(new Set(pdfReports.map((p) => p.category)))];

  // Filtered PDFs based on search & category
  const filteredPdfs = pdfReports.filter((pdf) => {
    const matchesSearch =
      pdf.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pdf.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pdf.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Todos" || pdf.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Sample project photos
  const projectPhotos = [
    {
      title: "Inventário de Biomassa em Campo",
      location: "Mineiros, GO",
      url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000",
      caption: "Medição de diâmetro e altura das árvores nativas para cálculo de carbono estocado."
    },
    {
      title: "Plantio de Mudas Nativas para Restauração",
      location: "Bacia do Rio Formoso",
      url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000",
      caption: "Mudas de Baru, Jatobá e Ipê destinadas ao reflorestamento de áreas degradadas."
    },
    {
      title: "Monitoramento de Corredores de Água",
      location: "Sudoeste Goiano",
      url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1000",
      caption: "Florestas de galeria e APPs protegidas sob o programa de conservação e REDD+."
    }
  ];

  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-300">
      
      {/* 1. Header Banner */}
      <div className="bg-theme-dark text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-emerald-900/40 shadow-xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-theme-lime/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-theme-lime/20 border border-theme-lime/30 px-3.5 py-1.5 rounded-full text-theme-lime text-xs font-mono font-bold uppercase tracking-wider">
            <TreePine className="w-4 h-4" />
            <span>{isEnglish ? "Carbon Project Showcase" : "Projeto de Créditos de Carbono"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white tracking-tight">
            {isEnglish ? "Carbon Reports & Project Partners" : "Relatórios, Parceiros e Registros do Projeto"}
          </h1>
          <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed font-sans">
            Acesse a coleção completa dos 21 relatórios técnicos e documentos do projeto em PDF, a galeria de campo e a rede de parceiros institucionais comprometidos com a integridade do carbono no Cerrado.
          </p>
        </div>
      </div>

      {/* Quick Summary Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Relatórios do Projeto", value: "21 Documentos PDF", sub: "Disponíveis para download" },
          { label: "Parceiros Institucionais", value: "7 Entidades", sub: "Imagens ampliáveis" },
          { label: "Área de Atuação", value: "15.700 ha", sub: "Monitoramento SIG & LiDAR" },
          { label: "Integridade Florestal", value: "100% Auditada", sub: "Documentação verificada" },
        ].map((m, idx) => (
          <div key={idx} className="bg-white border border-emerald-100 rounded-2xl p-5 space-y-1 shadow-sm">
            <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider block">{m.label}</span>
            <span className="text-xl sm:text-2xl font-extrabold font-serif text-theme-forest block">{m.value}</span>
            <span className="text-[11px] text-emerald-800 font-medium block">{m.sub}</span>
          </div>
        ))}
      </div>

      {/* 2. SECTION: Relatórios em PDF para Downloads (21 documentos) */}
      <div className="space-y-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-100 pb-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-emerald-50 text-theme-forest border border-emerald-200 px-3 py-1 rounded-full text-xs font-mono font-bold mb-2">
              <FileText className="w-4 h-4 text-theme-lime" />
              <span>Acervo Documental do Projeto</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-zinc-900">
              Relatórios em PDF do Projeto
            </h2>
          </div>
          <span className="text-xs font-mono font-bold text-theme-forest bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 self-start sm:self-auto flex items-center space-x-1.5">
            <BookOpen className="w-4 h-4 text-theme-lime" />
            <span>21 Documentos com Links no Google Drive</span>
          </span>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white border border-emerald-100 rounded-2xl p-4 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Pesquisar relatório ou assunto..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-theme-forest focus:bg-white transition-all"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
              <span className="text-[11px] font-mono text-zinc-400 uppercase font-bold shrink-0 flex items-center gap-1">
                <Filter className="w-3 h-3" /> Categoria:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-sans font-medium whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-theme-forest text-white font-bold shadow-sm"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Reports Grid (21 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPdfs.map((pdf) => (
            <div
              key={pdf.id}
              className={`bg-white border rounded-3xl p-6 transition-all duration-300 hover:shadow-lg flex flex-col justify-between space-y-4 relative group ${
                pdf.featured ? "border-emerald-300 ring-1 ring-emerald-200/80" : "border-emerald-100 hover:border-emerald-300"
              }`}
            >
              {pdf.featured && (
                <span className="absolute -top-3 left-6 bg-theme-forest text-white text-[10px] font-mono font-bold uppercase px-3 py-0.5 rounded-full shadow-sm flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-theme-lime" />
                  <span>Destaque</span>
                </span>
              )}

              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span className="bg-emerald-50 text-theme-forest font-bold px-2.5 py-0.5 rounded-md border border-emerald-200 text-[11px]">
                    {pdf.category}
                  </span>
                  <span className="text-[11px] text-zinc-400">{pdf.date}</span>
                </div>

                <h3 className="text-base font-bold font-serif text-zinc-900 leading-snug group-hover:text-theme-forest transition-colors line-clamp-2">
                  {pdf.title}
                </h3>

                <p className="text-xs text-zinc-600 leading-relaxed font-sans line-clamp-3">
                  {pdf.description}
                </p>

                <div className="flex items-center space-x-3 text-[11px] font-mono text-zinc-400 pt-2 border-t border-zinc-100">
                  <span>Tamanho: <strong className="text-zinc-700">{pdf.size}</strong></span>
                  <span>•</span>
                  <span>Páginas: <strong className="text-zinc-700">{pdf.pages}</strong></span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 pt-2">
                <button
                  onClick={() => {
                    setSelectedPdf(pdf);
                    setActiveTabModal("summary");
                  }}
                  className="flex-1 py-2.5 px-3 bg-emerald-50 hover:bg-emerald-100 text-theme-forest font-bold text-xs rounded-xl border border-emerald-200 transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                  title="Ler Resumo e Explicativo do Projeto"
                >
                  <Eye className="w-4 h-4 text-theme-lime" />
                  <span>Ler Projeto</span>
                </button>

                <a
                  href={pdf.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 bg-theme-forest hover:bg-theme-dark text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center space-x-1.5 cursor-pointer shrink-0"
                  title="Baixar ou Abrir PDF no Google Drive"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredPdfs.length === 0 && (
          <div className="bg-white border border-zinc-200 rounded-3xl p-12 text-center space-y-3">
            <FileText className="w-10 h-10 text-zinc-300 mx-auto" />
            <h3 className="font-bold text-zinc-700 text-base">Nenhum relatório encontrado</h3>
            <p className="text-xs text-zinc-500 max-w-sm mx-auto">
              Tente alterar os termos da busca ou selecionar outra categoria nos filtros acima.
            </p>
          </div>
        )}
      </div>

      {/* 3. SECTION: Imagens do Projeto de Carbono (Álbuns de Fotos) */}
      <div className="space-y-6 pt-6 border-t border-emerald-100">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 bg-emerald-50 text-theme-forest border border-emerald-200 px-3 py-1 rounded-full text-xs font-mono font-bold">
            <ImageIcon className="w-4 h-4 text-theme-lime" />
            <span>Álbuns Fotográficos de Campo</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-zinc-900">
            Imagens do Projeto de Carbono
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 max-w-2xl">
            Acompanhamento fotográfico das atividades de restauração florestal, inventário florestal e proteção dos ecossistemas do Cerrado. Clique no álbum para abrir e visualizar todas as fotos.
          </p>
        </div>

        {/* Album Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {projectAlbums.map((album) => (
            <div
              key={album.id}
              onClick={() => setSelectedAlbum(album)}
              className="bg-white border border-emerald-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:border-emerald-300 transition-all duration-300 group cursor-pointer flex flex-col justify-between"
            >
              <div className="h-52 overflow-hidden relative bg-zinc-50 flex items-center justify-center p-2">
                <img
                  src={album.coverUrl}
                  alt={album.title}
                  className={`w-full h-full ${
                    album.isLogoCover ? "object-contain p-4 group-hover:scale-105 transition-transform duration-500" : "object-cover group-hover:scale-105 transition-transform duration-500"
                  }`}
                  onError={(e) => {
                    if (album.isLogoCover) {
                      (e.target as HTMLElement).setAttribute("src", "https://i.postimg.cc/QFddQySv/7b8ef7a26b.jpg");
                    } else {
                      (e.target as HTMLElement).setAttribute("src", "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800");
                    }
                  }}
                />
                
                {/* Location Badge on Image */}
                <span className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-md">
                  {album.location}
                </span>

                {/* Photo Count Badge on Top Right */}
                <span className="absolute top-3 right-3 bg-theme-forest/90 backdrop-blur-md text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border border-emerald-400/30 flex items-center space-x-1">
                  <FolderKanban className="w-3 h-3 text-theme-lime" />
                  <span>{album.images.length} {album.images.length === 1 ? "Foto" : "Fotos"}</span>
                </span>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h3 className="font-bold text-sm sm:text-base text-zinc-900 font-serif group-hover:text-theme-forest transition-colors leading-snug">
                    {album.title}
                  </h3>
                  <p className="text-xs text-zinc-600 leading-relaxed font-sans line-clamp-2">
                    {album.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs font-mono font-bold text-theme-forest group-hover:text-theme-dark transition-colors">
                  <span>Abrir Álbum</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. SECTION: Parceiros do Projeto (Com Modal de fundo branco) */}
      <div className="space-y-6 pt-6 border-t border-emerald-100">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 bg-emerald-50 text-theme-forest border border-emerald-200 px-3 py-1 rounded-full text-xs font-mono font-bold">
            <Handshake className="w-4 h-4 text-theme-lime" />
            <span>Alianças Estratégicas</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-zinc-900">
            Parceiros do Projeto
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 max-w-2xl">
            Clique em cada imagem de parceiro para abrir no modal interativo com fundo branco ampliado.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {partnerImages.map((partner) => (
            <div
              key={partner.id}
              onClick={() => setSelectedPartner(partner)}
              className="bg-white border border-emerald-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all duration-300 flex flex-col items-center justify-between space-y-4 group cursor-pointer text-center"
            >
              <div className="w-full h-36 bg-white rounded-xl p-3 border border-zinc-100 flex items-center justify-center overflow-hidden relative">
                <img
                  src={partner.imageUrl}
                  alt={partner.title}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-theme-forest/0 group-hover:bg-theme-forest/5 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 bg-white/90 text-zinc-800 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md transition-opacity flex items-center space-x-1">
                    <Maximize2 className="w-3 h-3 text-theme-forest" />
                    <span>Ampliar</span>
                  </span>
                </div>
              </div>

              <div className="space-y-1 w-full">
                <span className="text-[10px] font-mono font-bold text-theme-forest uppercase block">
                  {partner.category}
                </span>
                <h4 className="text-xs font-bold text-zinc-800 font-sans group-hover:text-theme-forest transition-colors line-clamp-2">
                  {partner.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. MODAL DE PARCEIRO (AMPLIAÇÃO COM FUNDO BRANCO REQUISITADO) */}
      {selectedPartner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="absolute inset-0" onClick={() => setSelectedPartner(null)} />

          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative z-10 border border-emerald-100 space-y-6 text-center animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
              <div className="flex items-center space-x-2 text-left">
                <Handshake className="w-5 h-5 text-theme-forest" />
                <div>
                  <span className="text-[10px] font-mono text-zinc-400 uppercase font-bold block">
                    {selectedPartner.category}
                  </span>
                  <h3 className="text-base font-bold font-serif text-zinc-900">
                    {selectedPartner.title}
                  </h3>
                </div>
              </div>

              <button
                onClick={() => setSelectedPartner(null)}
                className="p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 transition-colors cursor-pointer"
                title="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-white border-2 border-dashed border-emerald-200 rounded-2xl p-6 flex items-center justify-center min-h-[220px] max-h-[380px] overflow-hidden shadow-inner">
              <img
                src={selectedPartner.imageUrl}
                alt={selectedPartner.title}
                className="max-h-72 max-w-full object-contain rounded-lg"
              />
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed text-left bg-emerald-50/60 p-4 rounded-xl border border-emerald-100">
              {selectedPartner.description}
            </p>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <a
                href={selectedPartner.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Abrir Imagem em Nova Aba</span>
              </a>
              <button
                onClick={() => setSelectedPartner(null)}
                className="px-5 py-2 bg-theme-forest hover:bg-theme-dark text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. MODAL MODERNO LEITOR DO PROJETO / EXPLICATIVO PDF */}
      {selectedPdf && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
          <div className="absolute inset-0" onClick={() => setSelectedPdf(null)} />

          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-3xl w-full shadow-2xl relative z-10 border border-emerald-100 space-y-6 text-left max-h-[90vh] flex flex-col justify-between overflow-hidden animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="space-y-3 shrink-0 border-b border-zinc-100 pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="bg-emerald-100 text-theme-forest font-bold px-3 py-1 rounded-full text-xs font-mono border border-emerald-200">
                    {selectedPdf.category}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">{selectedPdf.date}</span>
                </div>

                <button
                  onClick={() => setSelectedPdf(null)}
                  className="p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 transition-colors cursor-pointer"
                  title="Fechar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-serif text-zinc-900 leading-snug">
                {selectedPdf.title}
              </h3>

              {/* Modal View Selector Tabs */}
              <div className="flex items-center space-x-2 pt-1">
                <button
                  onClick={() => setActiveTabModal("summary")}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                    activeTabModal === "summary"
                      ? "bg-theme-forest text-white shadow-sm"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                  }`}
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>Resumo do Projeto</span>
                </button>

                <button
                  onClick={() => setActiveTabModal("preview")}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                    activeTabModal === "preview"
                      ? "bg-theme-forest text-white shadow-sm"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Visualizador PDF (Google Drive)</span>
                </button>
              </div>
            </div>

            {/* Modal Body: Scrollable */}
            <div className="overflow-y-auto space-y-6 pr-1 custom-scrollbar flex-1 py-1">
              {activeTabModal === "summary" ? (
                <div className="space-y-6">
                  
                  {/* Summary Box */}
                  <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-5 space-y-2">
                    <h4 className="text-xs font-mono font-bold uppercase text-theme-forest tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-theme-lime" />
                      Visão Geral & Explicativo do Documento:
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-sans">
                      {selectedPdf.summary}
                    </p>
                  </div>

                  {/* Highlights / Key Points */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold uppercase text-zinc-800 tracking-wider">
                      Pontos-Chave e Destaques Técnicos:
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      {selectedPdf.keyPoints.map((kp, kIdx) => (
                        <div key={kIdx} className="bg-zinc-50 border border-zinc-200 rounded-xl p-3 flex items-start space-x-2.5">
                          <CheckCircle2 className="w-4 h-4 text-theme-forest shrink-0 mt-0.5" />
                          <span className="text-xs text-zinc-700 font-sans leading-snug">{kp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Document Metadata Badges */}
                  <div className="grid grid-cols-3 gap-3 text-xs font-mono bg-zinc-50 p-4 rounded-xl border border-zinc-200">
                    <div>
                      <span className="text-zinc-400 text-[10px] block uppercase">Tamanho</span>
                      <strong className="text-zinc-800 text-sm font-bold">{selectedPdf.size}</strong>
                    </div>
                    <div>
                      <span className="text-zinc-400 text-[10px] block uppercase">Páginas</span>
                      <strong className="text-zinc-800 text-sm font-bold">{selectedPdf.pages}</strong>
                    </div>
                    <div>
                      <span className="text-zinc-400 text-[10px] block uppercase">Formato</span>
                      <strong className="text-theme-forest text-sm font-bold">PDF Oficial</strong>
                    </div>
                  </div>

                </div>
              ) : (
                /* Embedded Google Drive iFrame Viewer */
                <div className="space-y-3">
                  <div className="w-full h-[380px] bg-zinc-100 rounded-2xl border border-zinc-200 overflow-hidden relative">
                    <iframe
                      src={selectedPdf.previewUrl}
                      title={selectedPdf.title}
                      className="w-full h-full border-0"
                      allow="autoplay"
                    />
                  </div>
                  <p className="text-[11px] text-zinc-500 font-mono text-center">
                    Se o leitor integrado do Google Drive demorar a carregar, use o botão "Abrir no Google Drive" abaixo.
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer / Actions */}
            <div className="pt-4 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <button
                onClick={() => setSelectedPdf(null)}
                className="w-full sm:w-auto px-5 py-2.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
              >
                Fechar
              </button>

              <div className="flex items-center space-x-2.5 w-full sm:w-auto">
                <a
                  href={selectedPdf.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none px-4 py-2.5 bg-zinc-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-theme-lime" />
                  <span>Abrir no Google Drive</span>
                </a>

                <a
                  href={selectedPdf.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none px-5 py-2.5 bg-theme-forest hover:bg-theme-dark text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 7. MODAL DO ÁLBUM DE FOTOS (Exibe a grade de fotos do álbum selecionado) */}
      {selectedAlbum && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="absolute inset-0" onClick={() => { setSelectedAlbum(null); setActivePhotoIndex(null); }} />

          <div className="bg-white rounded-3xl p-5 sm:p-7 max-w-5xl w-full shadow-2xl relative z-10 border border-emerald-100 space-y-6 text-left max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-zinc-100 pb-4 shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 p-2 flex items-center justify-center shrink-0">
                  <img
                    src={selectedAlbum.coverUrl}
                    alt={selectedAlbum.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="bg-theme-forest text-white text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full">
                      Álbum do Projeto
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-800">
                      {selectedAlbum.images.length} {selectedAlbum.images.length === 1 ? "Imagem" : "Imagens"}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-zinc-900 leading-tight">
                    {selectedAlbum.title}
                  </h3>
                </div>
              </div>

              <button
                onClick={() => { setSelectedAlbum(null); setActivePhotoIndex(null); }}
                className="p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 transition-colors cursor-pointer"
                title="Fechar Álbum"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Photos Grid inside Modal */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-4">
              <p className="text-xs sm:text-sm text-zinc-600 font-sans">
                {selectedAlbum.description} Clique em qualquer foto abaixo para expandir e visualizar em tela cheia.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {selectedAlbum.images.map((img, idx) => (
                  <div
                    key={img.id}
                    onClick={() => setActivePhotoIndex(idx)}
                    className="bg-white border border-emerald-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                  >
                    <div className="h-44 bg-zinc-100 overflow-hidden relative flex items-center justify-center">
                      <img
                        src={img.directUrl}
                        alt={img.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLElement).setAttribute("src", "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800");
                        }}
                      />
                      <span className="absolute top-2 left-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
                        {idx + 1} / {selectedAlbum.images.length}
                      </span>
                      <div className="absolute inset-0 bg-theme-forest/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="bg-white/95 text-zinc-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center space-x-1.5">
                          <Maximize2 className="w-3.5 h-3.5 text-theme-forest" />
                          <span>Expandir</span>
                        </span>
                      </div>
                    </div>

                    <div className="p-3 space-y-1">
                      <h4 className="font-bold text-xs text-zinc-900 font-serif line-clamp-1 group-hover:text-theme-forest transition-colors">
                        {img.title}
                      </h4>
                      <p className="text-[11px] text-zinc-500 line-clamp-2 leading-tight">
                        {img.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-3 border-t border-zinc-100 flex items-center justify-between shrink-0">
              <span className="text-xs text-zinc-500 font-mono">
                {selectedAlbum.location} • {selectedAlbum.images.length} Fotos Registradas
              </span>
              <button
                onClick={() => { setSelectedAlbum(null); setActivePhotoIndex(null); }}
                className="px-5 py-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
              >
                Fechar
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 8. MODAL LIGHTBOX EM TELA CHEIA (Para a foto selecionada no álbum) */}
      {selectedAlbum && activePhotoIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="absolute inset-0" onClick={() => setActivePhotoIndex(null)} />

          <div className="bg-white rounded-3xl p-5 sm:p-7 max-w-4xl w-full shadow-2xl relative z-10 border border-emerald-100 space-y-4 text-left max-h-[92vh] flex flex-col justify-between overflow-hidden animate-in zoom-in-95 duration-200">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3 shrink-0">
              <div className="flex items-center space-x-2">
                <span className="bg-theme-forest text-white text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full">
                  {selectedAlbum.title}
                </span>
                <span className="text-xs font-mono font-bold text-emerald-800">
                  Foto {activePhotoIndex + 1} de {selectedAlbum.images.length}
                </span>
              </div>

              <button
                onClick={() => setActivePhotoIndex(null)}
                className="p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 transition-colors cursor-pointer"
                title="Voltar para a lista do álbum"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Image Stage */}
            <div className="relative flex-1 bg-zinc-900 rounded-2xl overflow-hidden flex items-center justify-center min-h-[300px] sm:min-h-[420px] shadow-inner">
              <img
                src={selectedAlbum.images[activePhotoIndex].directUrl}
                alt={selectedAlbum.images[activePhotoIndex].title}
                className="max-h-[55vh] max-w-full object-contain transition-all duration-300"
                onError={(e) => {
                  (e.target as HTMLElement).setAttribute("src", "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200");
                }}
              />

              {/* Prev Button */}
              {selectedAlbum.images.length > 1 && (
                <button
                  onClick={() =>
                    setActivePhotoIndex((prev) =>
                      prev !== null ? (prev === 0 ? selectedAlbum.images.length - 1 : prev - 1) : 0
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md transition-all shadow-lg cursor-pointer hover:scale-110"
                  title="Foto Anterior"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              {/* Next Button */}
              {selectedAlbum.images.length > 1 && (
                <button
                  onClick={() =>
                    setActivePhotoIndex((prev) =>
                      prev !== null ? (prev === selectedAlbum.images.length - 1 ? 0 : prev + 1) : 0
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md transition-all shadow-lg cursor-pointer hover:scale-110"
                  title="Próxima Foto"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>

            {/* Caption Box */}
            <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-4 space-y-1 shrink-0">
              <h4 className="text-xs font-mono font-bold uppercase text-theme-forest flex items-center gap-1">
                <ImageIcon className="w-3.5 h-3.5 text-theme-lime" />
                {selectedAlbum.images[activePhotoIndex].title}
              </h4>
              <p className="text-xs sm:text-sm text-zinc-700 font-sans leading-relaxed">
                {selectedAlbum.images[activePhotoIndex].caption}
              </p>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-zinc-100 shrink-0">
              <div className="flex items-center space-x-2">
                {selectedAlbum.images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setActivePhotoIndex((prev) =>
                          prev !== null ? (prev === 0 ? selectedAlbum.images.length - 1 : prev - 1) : 0
                        )
                      }
                      className="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-bold rounded-xl transition-all flex items-center space-x-1 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span className="hidden sm:inline">Anterior</span>
                    </button>

                    <button
                      onClick={() =>
                        setActivePhotoIndex((prev) =>
                          prev !== null ? (prev === selectedAlbum.images.length - 1 ? 0 : prev + 1) : 0
                        )
                      }
                      className="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-bold rounded-xl transition-all flex items-center space-x-1 cursor-pointer"
                    >
                      <span className="hidden sm:inline">Próxima</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex items-center space-x-2">
                {selectedAlbum.images[activePhotoIndex].driveUrl !== "#" && (
                  <a
                    href={selectedAlbum.images[activePhotoIndex].driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-theme-forest hover:bg-theme-dark text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center space-x-1.5 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-theme-lime" />
                    <span>Ver no Google Drive</span>
                  </a>
                )}

                <button
                  onClick={() => setActivePhotoIndex(null)}
                  className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
                >
                  Voltar ao Álbum
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

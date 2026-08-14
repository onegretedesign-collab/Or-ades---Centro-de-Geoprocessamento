import React, { useState, useEffect } from "react";
import { Camera, Image as ImageIcon, Maximize2, X, MapPin, ChevronLeft, ChevronRight, Grid, FolderKanban } from "lucide-react";

interface PhotoGalleryProps {
  isEnglish: boolean;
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
  isLogoCover?: boolean;
  description: string;
  images: AlbumImage[];
}

interface PhotoItem {
  id: string;
  title: string;
  category: "planting" | "fauna" | "gis" | "education";
  categoryLabel: string;
  location: string;
  date: string;
  imageUrl: string;
  description: string;
}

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

const galleryAlbums: ProjectAlbum[] = [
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
    id: "corredores-biodiversidade",
    title: "Corredores de Biodiversidade",
    location: "Sudoeste Goiano",
    coverUrl: "https://lh3.googleusercontent.com/d/1ztVmgQx6LbgwjF9j-47sqU1qWviHRrHO",
    isLogoCover: true,
    description: "Mapeamento e monitoramento contínuo dos corredores ecológicos no Cerrado com registros fotográficos georreferenciados.",
    images: [
      {
        id: "corridor-01",
        title: "Corredores de Biodiversidade - Registro 01",
        driveUrl: "https://lh3.googleusercontent.com/d/1ztVmgQx6LbgwjF9j-47sqU1qWviHRrHO",
        directUrl: "https://lh3.googleusercontent.com/d/1ztVmgQx6LbgwjF9j-47sqU1qWviHRrHO",
        caption: "Acompanhamento da cobertura vegetal nativa e conectividade de ecossistemas no Cerrado."
      },
      {
        id: "corridor-02",
        title: "Monitoramento de Fauna e Flora",
        driveUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000",
        directUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000",
        caption: "Levantamento biológico em campo e geoprocessamento da vegetação nativa."
      }
    ]
  }
];

export default function PhotoGallery({ isEnglish }: PhotoGalleryProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [activePhoto, setActivePhoto] = useState<PhotoItem | null>(null);
  const [selectedAlbum, setSelectedAlbum] = useState<ProjectAlbum | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  // Keyboard controls for album photo viewing
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedAlbum || activePhotoIndex === null) return;
      if (e.key === "ArrowLeft") {
        setActivePhotoIndex((prev) =>
          prev !== null ? (prev === 0 ? selectedAlbum.images.length - 1 : prev - 1) : 0
        );
      } else if (e.key === "ArrowRight") {
        setActivePhotoIndex((prev) =>
          prev !== null ? (prev === selectedAlbum.images.length - 1 ? 0 : prev + 1) : 0
        );
      } else if (e.key === "Escape") {
        setActivePhotoIndex(null);
        setSelectedAlbum(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedAlbum, activePhotoIndex]);

  const photos: PhotoItem[] = [
    {
      id: "p1",
      title: "Mutirão de Plantio no Rio Formoso",
      category: "planting",
      categoryLabel: "Plantio & Restauração",
      location: "Mineiros - GO",
      date: "Janeiro 2025",
      imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
      description: "Voluntários e técnicos da Oréades realizando o plantio de 1.200 mudas nativas do Cerrado em área de preservação permanente."
    },
    {
      id: "p2",
      title: "Monitoramento com Drones Geoespaciais",
      category: "gis",
      categoryLabel: "Geoprocessamento",
      location: "Bacia do Rio Araguaia",
      date: "Dezembro 2024",
      imageUrl: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80",
      description: "Mapeamento em alta precisão para identificação de áreas degradadas e cálculo de biomassa florestal."
    },
    {
      id: "p3",
      title: "Fauna do Cerrado - Tamanduá-Bandeira",
      category: "fauna",
      categoryLabel: "Fauna & Flora",
      location: "Parque Nacional das Emas",
      date: "Novembro 2024",
      imageUrl: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1200&q=80",
      description: "Registro feito por câmeras de monitoramento fauna durante a auditoria dos corredores ecológicos mantidos pela Oréades."
    },
    {
      id: "p4",
      title: "Oficina de Sementes na Escola Rural",
      category: "education",
      categoryLabel: "Educação Ambiental",
      location: "Comunidade Cedro",
      date: "Outubro 2024",
      imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
      description: "Estudantes aprendendo técnicas de identificação, limpeza e quebra de dormência de sementes de baru e ipê."
    },
    {
      id: "p5",
      title: "Recuperação de Nascente Protegida",
      category: "planting",
      categoryLabel: "Plantio & Restauração",
      location: "Nascente Verissimo",
      date: "Setembro 2024",
      imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
      description: "Nascente totalmente cercada e regenerada com mata ciliar recuperada após 3 anos de intervenção ecológica."
    },
    {
      id: "p6",
      title: "Coleta de Dados em Campo com GPS",
      category: "gis",
      categoryLabel: "Geoprocessamento",
      location: "Serra do Salto",
      date: "Agosto 2024",
      imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
      description: "Equipe de geoprocessamento validando pontos de nascentes e limites de propriedades rurais sustentáveis."
    }
  ];

  const filteredPhotos = selectedFilter === "all"
    ? photos
    : photos.filter((p) => p.category === selectedFilter);

  return (
    <div className="space-y-10 pb-16 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-theme-dark text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-emerald-900/40 shadow-xl">
        <div className="absolute left-1/2 top-0 w-96 h-96 bg-theme-lime/10 rounded-full blur-3xl pointer-events-none -translate-x-1/2" />
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-theme-lime/20 border border-theme-lime/30 px-3.5 py-1.5 rounded-full text-theme-lime text-xs font-mono font-bold uppercase tracking-wider">
            <Camera className="w-4 h-4" />
            <span>{isEnglish ? "Field Records & Visuals" : "Registros de Campo"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-white tracking-tight">
            {isEnglish ? "Photo Gallery" : "Galeria de Fotos"}
          </h1>
          <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed">
            {isEnglish
              ? "Explore visual records of our reforestation expeditions, fauna monitoring, GIS field validation, educational workshops, and special events in the Cerrado."
              : "Acompanhe de perto as imagens das nossas ações de restauração florestal, monitoramento de fauna, geoprocessamento em campo e eventos socioambientais."}
          </p>
        </div>
      </div>

      {/* ÁLBUNS FOTOGRÁFICOS EM DESTAQUE */}
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <FolderKanban className="w-6 h-6 text-theme-forest" />
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-zinc-900">
              {isEnglish ? "Featured Photo Albums" : "Álbuns Fotográficos"}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 font-sans">
              {isEnglish 
                ? "Click any album below to open and browse the full collection of high-resolution field photos." 
                : "Clique em qualquer álbum abaixo para visualizar o acervo fotográfico completo em tamanho expandido."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleryAlbums.map((album) => (
            <div
              key={album.id}
              onClick={() => {
                setSelectedAlbum(album);
                setActivePhotoIndex(0);
              }}
              className="bg-white border border-emerald-100 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:border-emerald-300 transition-all duration-300 group cursor-pointer flex flex-col justify-between"
            >
              {/* Imagem do Álbum em Tamanho Normal / Expandido */}
              <div className="h-72 sm:h-80 md:h-[400px] lg:h-[440px] w-full overflow-hidden relative bg-zinc-950 flex items-center justify-center">
                <img
                  src={album.coverUrl}
                  alt={album.title}
                  className={`w-full h-full group-hover:scale-105 transition-transform duration-700 ${
                    album.isLogoCover ? "object-contain p-6 bg-gradient-to-br from-emerald-950 via-zinc-900 to-emerald-900" : "object-cover"
                  }`}
                  onError={(e) => {
                    (e.target as HTMLElement).setAttribute("src", "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200");
                  }}
                />
                
                {/* Gradiente sutil inferior */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                <span className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md text-white text-xs font-mono font-bold px-3 py-1.5 rounded-lg border border-white/20 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-theme-lime" />
                  <span>{album.location}</span>
                </span>
                
                <span className="absolute top-4 right-4 bg-theme-forest/95 backdrop-blur-md text-white text-xs font-mono font-bold px-3.5 py-1.5 rounded-full border border-emerald-400/40 flex items-center space-x-1.5 shadow-lg">
                  <FolderKanban className="w-3.5 h-3.5 text-theme-lime" />
                  <span>{album.images.length} {album.images.length === 1 ? "Foto" : "Fotos"}</span>
                </span>

                <div className="absolute top-4 left-4 bg-theme-lime text-black p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl scale-90 group-hover:scale-100">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-xl sm:text-2xl text-zinc-900 font-serif group-hover:text-theme-forest transition-colors">
                    {album.title}
                  </h3>
                  <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    {album.images.length} fotos
                  </span>
                </div>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {album.description}
                </p>
                <div className="pt-2 flex items-center justify-between text-sm font-bold text-theme-forest group-hover:text-emerald-700">
                  <span className="flex items-center gap-1">
                    <span>Abrir Álbum Completo</span>
                    <span className="text-xs font-mono text-zinc-500 font-normal">({album.images.length} Registros)</span>
                  </span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FILTER TABS FOR FIELD RECORDS */}
      <div className="space-y-4 pt-6 border-t border-emerald-100">
        <div className="flex items-center space-x-2">
          <ImageIcon className="w-5 h-5 text-theme-forest" />
          <h2 className="text-xl sm:text-2xl font-bold font-serif text-zinc-900">
            {isEnglish ? "Field Records & Actions" : "Registros Individuais de Campo"}
          </h2>
        </div>

        <div className="flex items-center flex-wrap gap-2 bg-white p-3.5 rounded-2xl border border-emerald-100 shadow-sm">
          {[
            { id: "all", label: "Todas as Fotos" },
            { id: "planting", label: "Plantio & Restauração" },
            { id: "gis", label: "Geoprocessamento" },
            { id: "fauna", label: "Fauna & Flora" },
            { id: "education", label: "Educação Ambiental" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedFilter === tab.id
                  ? "bg-theme-lime text-black shadow-sm font-extrabold"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid of Individual Photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setActivePhoto(photo)}
              className="group bg-white border border-emerald-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col transform hover:-translate-y-1"
            >
              <div className="relative h-72 sm:h-80 overflow-hidden bg-zinc-900">
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-theme-lime border border-white/20 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase">
                  {photo.categoryLabel}
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white space-y-1">
                  <h3 className="font-bold text-base sm:text-lg font-serif leading-tight text-white drop-shadow">
                    {photo.title}
                  </h3>
                  <div className="flex items-center space-x-2 text-[11px] text-emerald-200 font-mono">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-theme-lime" /> {photo.location}</span>
                    <span>•</span>
                    <span>{photo.date}</span>
                  </div>
                </div>

                <div className="absolute top-3 right-3 bg-theme-lime text-black p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX FOR INDIVIDUAL FIELD PHOTOS */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-zinc-900 border border-zinc-800 text-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative">
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-rose-600 text-white p-2.5 rounded-full transition-all border border-white/20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative max-h-[60vh] bg-black flex items-center justify-center overflow-hidden">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                className="max-h-[60vh] w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 space-y-3 bg-zinc-900">
              <div className="flex items-center justify-between">
                <span className="bg-theme-lime/20 text-theme-lime border border-theme-lime/30 text-xs font-mono font-bold px-3 py-0.5 rounded-full uppercase">
                  {activePhoto.categoryLabel}
                </span>
                <span className="text-xs text-zinc-400 font-mono flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-theme-lime" /> {activePhoto.location} • {activePhoto.date}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-serif text-white">
                {activePhoto.title}
              </h3>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                {activePhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DO ÁLBUM DE FOTOS - VISUALIZADOR MINIMALISTA SEM MOLDURA E SEM DESCRIÇÃO */}
      {selectedAlbum && (
        <>
          {/* A) MODO FOTO EM TELA CHEIA (MINIMALISTA) */}
          {activePhotoIndex !== null ? (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md select-none animate-in fade-in duration-200">
              
              {/* Clique no fundo para fechar */}
              <div 
                className="absolute inset-0 cursor-pointer" 
                onClick={() => { setSelectedAlbum(null); setActivePhotoIndex(null); }} 
              />

              {/* Barra Superior Flutuante Minimalista */}
              <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
                {/* Título e Contador de Fotos */}
                <div className="pointer-events-auto flex items-center space-x-2.5 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-white shadow-2xl">
                  <span className="font-bold text-xs sm:text-sm font-serif tracking-wide text-zinc-200 line-clamp-1 max-w-[200px] sm:max-w-xs">
                    {selectedAlbum.title}
                  </span>
                  <span className="text-white/30">•</span>
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    {activePhotoIndex + 1} / {selectedAlbum.images.length}
                  </span>
                </div>

                {/* Botões de Ação: Grade de Fotos & Fechar */}
                <div className="pointer-events-auto flex items-center space-x-2">
                  <button
                    onClick={() => setActivePhotoIndex(null)}
                    className="px-3.5 py-2 rounded-full bg-black/60 hover:bg-white/20 text-white text-xs font-bold backdrop-blur-md border border-white/15 transition-all flex items-center space-x-1.5 cursor-pointer hover:scale-105 active:scale-95 shadow-xl"
                    title="Ver todas as fotos em grade"
                  >
                    <Grid className="w-4 h-4 text-emerald-400" />
                    <span className="hidden sm:inline">Grade</span>
                  </button>

                  <button
                    onClick={() => { setSelectedAlbum(null); setActivePhotoIndex(null); }}
                    className="p-2 sm:p-2.5 rounded-full bg-black/60 hover:bg-white/20 text-white backdrop-blur-md border border-white/15 transition-all cursor-pointer hover:scale-105 active:scale-95 shadow-xl"
                    title="Fechar (Esc)"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* IMAGEM CENTRAL MINIMALISTA (SEM MOLDURA, SEM QUADRO BRANCO, SEM DESCRIÇÃO) */}
              <div className="relative z-10 max-w-[94vw] max-h-[92vh] flex items-center justify-center pointer-events-auto p-2">
                <img
                  key={selectedAlbum.images[activePhotoIndex].id}
                  src={selectedAlbum.images[activePhotoIndex].directUrl}
                  alt={selectedAlbum.images[activePhotoIndex].title}
                  className="max-h-[90vh] max-w-[94vw] w-auto h-auto object-contain select-none shadow-2xl transition-all duration-300"
                  onError={(e) => {
                    (e.target as HTMLElement).setAttribute(
                      "src",
                      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200"
                    );
                  }}
                />
              </div>

              {/* PASSADORES DOS LADOS (Side Navigation Arrows) */}
              {selectedAlbum.images.length > 1 && (
                <>
                  {/* Passador Esquerdo */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePhotoIndex((prev) =>
                        prev !== null ? (prev === 0 ? selectedAlbum.images.length - 1 : prev - 1) : 0
                      );
                    }}
                    className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-30 p-3 sm:p-4 rounded-full bg-black/50 hover:bg-white/25 text-white/90 hover:text-white backdrop-blur-md border border-white/20 transition-all shadow-2xl cursor-pointer hover:scale-110 active:scale-95 group"
                    title="Foto Anterior (Seta Esquerda)"
                  >
                    <ChevronLeft className="w-7 h-7 sm:w-10 sm:h-10 group-hover:-translate-x-0.5 transition-transform" />
                  </button>

                  {/* Passador Direito */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePhotoIndex((prev) =>
                        prev !== null ? (prev === selectedAlbum.images.length - 1 ? 0 : prev + 1) : 0
                      );
                    }}
                    className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-30 p-3 sm:p-4 rounded-full bg-black/50 hover:bg-white/25 text-white/90 hover:text-white backdrop-blur-md border border-white/20 transition-all shadow-2xl cursor-pointer hover:scale-110 active:scale-95 group"
                    title="Próxima Foto (Seta Direita)"
                  >
                    <ChevronRight className="w-7 h-7 sm:w-10 sm:h-10 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </>
              )}

            </div>
          ) : (
            /* B) MODO GRADE DO ÁLBUM (ACERVO COMPLETO) */
            <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
              <div className="absolute inset-0 cursor-pointer" onClick={() => { setSelectedAlbum(null); setActivePhotoIndex(null); }} />

              <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-5 sm:p-7 max-w-5xl w-full shadow-2xl relative z-10 text-white text-left max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
                
                {/* Header do Acervo */}
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4 shrink-0">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 p-2 flex items-center justify-center shrink-0">
                      <img
                        src={selectedAlbum.coverUrl}
                        alt={selectedAlbum.title}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold font-serif text-white leading-tight">
                        {selectedAlbum.title}
                      </h3>
                      <p className="text-xs text-zinc-400 font-mono">
                        {selectedAlbum.location} • {selectedAlbum.images.length} Fotos Registradas
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => { setSelectedAlbum(null); setActivePhotoIndex(null); }}
                    className="p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors cursor-pointer border border-zinc-700"
                    title="Fechar Álbum"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Grade de Fotos */}
                <div className="flex-1 overflow-y-auto pr-1 py-4 space-y-4">
                  <p className="text-xs text-zinc-400 font-sans">
                    Clique em qualquer miniatura abaixo para abrir a foto em modo minimalista tela cheia.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {selectedAlbum.images.map((img, idx) => (
                      <div
                        key={img.id}
                        onClick={() => setActivePhotoIndex(idx)}
                        className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-emerald-400/70 transition-all duration-300 relative group cursor-pointer aspect-[4/3] flex items-center justify-center shadow-md"
                      >
                        <img
                          src={img.directUrl}
                          alt={img.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            (e.target as HTMLElement).setAttribute("src", "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800");
                          }}
                        />
                        <span className="absolute bottom-2 left-2 bg-black/75 backdrop-blur-md text-white text-xs font-mono font-bold px-2 py-0.5 rounded-md border border-white/10">
                          {idx + 1}
                        </span>
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="bg-theme-lime text-black text-xs font-bold font-mono px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span>Ver Foto</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer da Grade */}
                <div className="pt-3 border-t border-zinc-800 flex items-center justify-between shrink-0">
                  <span className="text-xs text-zinc-500 font-mono">
                    Navegação por setas ativada no teclado (← →)
                  </span>
                  <button
                    onClick={() => { setSelectedAlbum(null); setActivePhotoIndex(null); }}
                    className="px-5 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer border border-zinc-700"
                  >
                    Fechar
                  </button>
                </div>

              </div>
            </div>
          )}
        </>
      )}

    </div>
  );
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  color: string;
  pillBg: string;
  pillText: string;
  rotation: number;
  labelPosition: "top" | "bottom";
  iconName:
    | "globe"
    | "palette"
    | "database"
    | "smartphone"
    | "radio"
    | "box"
    | "shield"
    | "clapperboard";
}

export interface MarqueeTech {
  code: string;
  name: string;
}

export interface SkillGroup {
  windowTitle: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  windowTitle: string;
  filename: string;
  title: string;
  techStack: string;
  previewColor: string;
  description: string;
  role: string;
  highlights: string[];
  screenshotSrc?: string;
}

export interface ExperienceItem {
  title: string;
  subtitle: string;
  period?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  year: string;
  caption: string;
  accentColor: string;
  imageSrc?: string;
}

export interface ContactLink {
  id: string;
  label: string;
  href: string;
  icon: "mail" | "whatsapp" | "linkedin" | "github";
  external?: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Tentang", href: "#tentang" },
  { label: "Skill", href: "#skill" },
  { label: "Proyek", href: "#proyek" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Sertifikat", href: "#sertifikat" },
  // { label: "Galeri", href: "#galeri" },
  { label: "Kontak", href: "#kontak" },
];

export const HERO_DATA = {
  windowTitle: "halo.txt",
  greeting: "Halo, saya",
  name: "Wais Alqurni",
  role: "Fullstack Web Developer & UI/UX Designer",
  campusLabel: "D3 Teknik Informatika",
  campusTitle: "Politeknik Negeri Semarang",
  projectBubbleText: "Lihat proyek saya",
  cvLabel: "Download CV",
};

export const ABOUT_DATA = {
  highlights: {
    name: "Wais Alqurni",
    fullstack: "web fullstack",
    uiux: "UI/UX",
    company: "PT Kubota Indonesia",
  },
  paragraph:
    "Saya Wais Alqurni, mahasiswa tahun ketiga D3 Teknik Informatika di Politeknik Negeri Semarang dengan latar belakang pendidikan Rekayasa Perangkat Lunak. Saya memiliki ketertarikan pada pengembangan aplikasi web fullstack dan perancangan UI/UX. Saya senang mengubah ide menjadi aplikasi yang fungsional, mudah digunakan, dan memberikan solusi bagi penggunanya. Saat ini, saya sedang mencari kesempatan magang untuk mengembangkan kemampuan teknis, belajar langsung dari lingkungan profesional, dan berkontribusi dalam pengembangan produk digital.",
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "web",
    title: "Web Development",
    color: "#0A84FF",
    pillBg: "#0A6CDC",
    pillText: "#FFFFFF",
    rotation: -9,
    labelPosition: "top",
    iconName: "globe",
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    color: "#FF375F",
    pillBg: "#C8143C",
    pillText: "#FFFFFF",
    rotation: -6,
    labelPosition: "bottom",
    iconName: "palette",
  },
  {
    id: "db",
    title: "Database",
    color: "#FF9F0A",
    pillBg: "#FF9F0A",
    pillText: "#111111",
    rotation: -3,
    labelPosition: "top",
    iconName: "database",
  },
  {
    id: "mobile",
    title: "Mobile Development",
    color: "#5E5CE6",
    pillBg: "#5E5CE6",
    pillText: "#FFFFFF",
    rotation: 0,
    labelPosition: "bottom",
    iconName: "smartphone",
  },
  {
    id: "iot",
    title: "IoT & Infrastructure",
    color: "#30B350",
    pillBg: "#30B350",
    pillText: "#111111",
    rotation: 3,
    labelPosition: "top",
    iconName: "radio",
  },
  {
    id: "cyber",
    title: "Cybersecurity",
    color: "#3A3A3C",
    pillBg: "#3A3A3C",
    pillText: "#FFFFFF",
    rotation: 6,
    labelPosition: "bottom",
    iconName: "shield",
  },
  {
    id: "content",
    title: "Content Creation",
    color: "#A945DD",
    pillBg: "#A945DD",
    pillText: "#FFFFFF",
    rotation: 9,
    labelPosition: "top",
    iconName: "clapperboard",
  },
];

export const MARQUEE_TECHS: MarqueeTech[] = [
  { code: "Re", name: "React" },
  { code: "Ne", name: "Next.js" },
  { code: "La", name: "Laravel" },
  { code: "Ta", name: "Tailwind CSS" },
  { code: "Po", name: "PostgreSQL" },
  { code: "My", name: "MySQL" },
  { code: "Pr", name: "Prisma" },
  { code: "Do", name: "Docker" },
  { code: "Ku", name: "Kubernetes" },
  { code: "Ja", name: "JavaScript" },
  { code: "PH", name: "PHP" },
  { code: "Fi", name: "Firebase" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    windowTitle: "Web Development",
    skills: [
      "Next.js",
      "React",
      "Laravel",
      "PHP",
      "JavaScript",
      "HTML/CSS",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    windowTitle: "Mobile & Design",
    skills: ["Flutter", "UI/UX Design"],
  },
  {
    windowTitle: "Database & Backend",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MariaDB",
      "Prisma ORM",
      "Firebase",
      "HeidiSQL",
    ],
  },
  {
    windowTitle: "Infrastructure & IoT",
    skills: [
      "Docker",
      "Kubernetes",
      "Virtual Machine",
      "ESP32",
      "MQTT",
      "EMQX",
    ],
  },
  {
    windowTitle: "Networking & Security",
    skills: [
      "Cisco Networking",
      "Routing & Switching",
      "Dasar Keamanan Siber",
      "Dasar Analisis Big Data",
    ],
  },
  {
    windowTitle: "Soft Skills",
    skills: [
      "Komunikasi",
      "Presentasi",
      "Kerja Sama Tim",
      "Kreativitas",
      "Problem Solving",
      "Manajemen Waktu",
      "Adaptabilitas",
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "sigap-polines",
    windowTitle: "SIGAP POLINES",
    filename: "sigap.jpeg",
    screenshotSrc: "/images/proyek/sigap.jpeg",
    title: "Sistem Informasi Gelar Akademik Polines",
    techStack: "Next.js · React · Prisma ORM · PostgreSQL · Tailwind CSS",
    previewColor: "#2F54EB",
    role: "Fullstack Developer",
    description:
      "Portal web terintegrasi yang membantu dosen mengelola administrasi studi lanjut, memantau progres akademik, serta mengajukan bantuan studi secara lebih mudah dan terstruktur.",
    highlights: [
      "Dashboard dosen",
      "Pengajuan studi lanjut secara online",
      "Monitoring status pengajuan",
      "Pelaporan KHS",
      "Pengajuan bantuan studi",
      "Manajemen pengguna",
      "Log aktivitas",
    ],
  },
  {
    id: "k3dentalcare",
    windowTitle: "K3DentalCare",
    filename: "k3.jpeg",
    screenshotSrc: "/images/proyek/k3.jpeg",
    title: "Aplikasi Manajemen Klinik Gigi Berbasis Digital",
    techStack: "Laravel · Flutter",
    previewColor: "#0D9488",
    role: "Fullstack Web Admin & UI/UX Designer",
    description:
      "Platform digital yang dirancang untuk mempermudah pengelolaan layanan klinik gigi, mulai dari reservasi pasien, penjadwalan dokter, hingga pemantauan proses perawatan.",
    highlights: [
      "Dashboard admin",
      "Reservasi perawatan gigi secara online",
      "Penjadwalan dokter",
      "Pengelolaan janji temu",
      "Riwayat pemeriksaan",
      "Layanan home care",
      "Pemantauan status pemeriksaan",
    ],
  },
  {
    id: "penetas-iot",
    windowTitle: "PLC ESP32 IoT",
    filename: "PLC.jpeg",
    screenshotSrc: "/images/proyek/PLC.jpeg",
    title: "Sistem Kendali & Monitoring Penetas Telur",
    techStack: "ESP32 · MQTT · Web Application",
    previewColor: "#D97706",
    role: "Proyek Tugas Akhir",
    description:
      "Sistem otomasi berbasis ESP32 yang dirancang untuk mengendalikan dan memantau kondisi mesin penetas telur ayam secara realtime melalui integrasi perangkat keras dan aplikasi web.",
    highlights: [
      "Monitoring kondisi mesin secara realtime",
      "Komunikasi perangkat menggunakan MQTT",
      "Integrasi ESP32 dengan aplikasi web",
      "Sistem kendali dan pemantauan jarak jauh",
    ],
  },
];

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    title: "D3 Teknik Informatika, Politeknik Negeri Semarang",
    subtitle:
      "Mempelajari pengembangan perangkat lunak, basis data, jaringan, dan berbagai teknologi digital. IPK 3,68/4,00.",
    period: "2024 sampai Sekarang",
  },
  {
    title: "Pemateri GTP UKM PCC",
    subtitle:
      "Berbagi pengetahuan tentang pembuatan website profil menggunakan Tailwind CSS kepada siswa SMA Negeri 9 Semarang.",
    period: "2025",
  },
  {
    title: "Pengurus OSIS SMK Negeri 3 Kendal",
    subtitle:
      "Mengembangkan kemampuan komunikasi, kepemimpinan, dan kerja sama tim melalui kegiatan organisasi.",
    period: "2021 sampai 2023",
  },
  {
    title: "Rekayasa Perangkat Lunak, SMK Negeri 3 Kendal",
    subtitle: "Membangun dasar kemampuan pemrograman dan pengembangan aplikasi.",
    period: "2021 sampai 2024",
  },
  {
    title: "Kreator Konten Edukasi Digital",
    subtitle:
      "Berbagi pengetahuan seputar bahasa Inggris, teknologi, AI, dan pemrograman melalui TikTok @itsmeaisal.",
    period: "Content Creator",
  },
];

export const CERTIFICATES_DATA: ExperienceItem[] = [
  {
    title: "Industrial Cybersecurity Essentials",
    subtitle: "Cisco Networking Academy · Mei 2026",
  },
  {
    title: "Certified Associate: Big Data Analyst",
    subtitle: "SOLUSI247 / DataLearns247 · Januari 2026",
  },
  {
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    subtitle: "Cisco Networking Academy · November 2025",
  },
  {
    title: "KKNI Level II Rekayasa Perangkat Lunak",
    subtitle: "BNSP · November 2023",
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    id: "email",
    label: "waisofficial60@gmail.com",
    href: "mailto:waisofficial60@gmail.com",
    icon: "mail",
  },
  {
    id: "whatsapp",
    label: "Chat WhatsApp",
    href: "https://wa.me/6283842566225",
    icon: "whatsapp",
    external: true,
  },
  {
    id: "linkedin",
    label: "linkedin.com/in/waisalqurni",
    href: "https://linkedin.com/in/waisalqurni",
    icon: "linkedin",
    external: true,
  },
  {
    id: "github",
    label: "github.com/aisalbefore",
    href: "https://github.com/aisalbefore",
    icon: "github",
    external: true,
  },
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gtp-pcc",
    title: "Pemateri GTP UKM PCC 2025",
    category: "Acara Kampus",
    year: "2025",
    caption:
      "Berbagi pengetahuan dan membimbing praktik pembuatan website profil menggunakan Tailwind CSS di SMA Negeri 9 Semarang.",
    accentColor: "#0A6CDC",
  },
  {
    id: "kubota-intern",
    title: "Magang di PT Kubota Indonesia",
    category: "Magang Industri",
    year: "2023",
    caption:
      "Pengalaman belajar dan bekerja di lingkungan industri pada bidang IT dan pengembangan perangkat lunak.",
    accentColor: "#1D4ED8",
  },
  {
    id: "osis-smkn3",
    title: "Kegiatan OSIS SMK Negeri 3 Kendal",
    category: "Organisasi",
    year: "2023",
    caption:
      "Dokumentasi pengalaman organisasi, program kerja sekolah, dan menjadi MC pembukaan MPLS 2023.",
    accentColor: "#D97706",
  },
  {
    id: "sigap-polines-dev",
    title: "Pengembangan Portal SIGAP POLINES",
    category: "Fullstack Web",
    year: "2025",
    caption:
      "Membangun One-Stop Portal administrasi studi lanjut dosen menggunakan Next.js, Prisma ORM, dan PostgreSQL.",
    accentColor: "#0D9488",
  },
  {
    id: "k3dental-ui",
    title: "Perancangan K3DentalCare",
    category: "UI/UX & Web Admin",
    year: "2025",
    caption:
      "Merancang antarmuka reservasi klinik gigi serta portal admin berbasis Laravel dan Flutter.",
    accentColor: "#5E5CE6",
  },
  {
    id: "iot-esp32",
    title: "Prototipe Kendali PLC ESP32",
    category: "Proyek Tugas Akhir",
    year: "2025",
    caption:
      "Menguji sistem otomasi dan pemantauan mesin penetas telur berbasis ESP32 dan protokol MQTT.",
    accentColor: "#2BB3CF",
  },
  {
    id: "tiktok-content",
    title: "Kreator Konten Edukasi @itsmeaisal",
    category: "Konten Digital",
    year: "2025",
    caption:
      "Menyusun konsep, skrip, dan penyuntingan video edukasi bahasa Inggris, teknologi, AI, serta pemrograman.",
    accentColor: "#A945DD",
  },
];

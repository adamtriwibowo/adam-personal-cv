import { config } from "dotenv"
import { PrismaClient } from "../lib/generated/prisma/client"
import { PrismaNeon } from "@prisma/adapter-neon"
import bcrypt from "bcryptjs"

config({ path: ".env.local" })
config({ path: ".env" })

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL })
const db = new PrismaClient({ adapter })

async function main() {
  // Admin user
  const passwordHash = await bcrypt.hash("admin123", 12)
  await db.user.upsert({
    where: { email: "adam.bowo@gmail.com" },
    update: {},
    create: {
      email: "adam.bowo@gmail.com",
      password: passwordHash,
      name: "Adam Tri Wibowo",
    },
  })

  // Profile
  await db.profile.deleteMany()
  await db.profile.create({
    data: {
      name: "Adam Tri Wibowo",
      title: "Pranata Komputer Ahli Pertama & Technopreneur",
      subtitle: "Tersedia untuk proyek digitalisasi",
      description:
        "Membangun produk digital yang scalable, aksesibel, dan berfokus pada pengalaman pengguna terbaik.",
      location: "Banda Aceh, Indonesia",
      available: true,
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      instagram: "https://instagram.com",
      email: "adam.bowo@gmail.com",
      footerNote:
        'Dirancang dengan <span class="text-primary">Next.js</span> & <span class="text-primary">Tailwind CSS</span>. Diketik dengan rapi di Visual Studio Code, dideploy melalui Vercel. Semua tipografi menggunakan Inter dan JetBrains Mono.',
    },
  })

  // Tentang
  await db.tentang.deleteMany()
  await db.tentang.create({
    data: {
      content: JSON.stringify([
        'Saya seorang <span class="font-medium text-foreground">Software Engineer</span> dan <span class="font-medium text-foreground">Tech Lead</span> yang berfokus membangun produk digital modern dengan perpaduan desain yang matang dan teknik rekayasa yang kokoh. Bagi saya, antarmuka yang baik bukan sekadar tampilan—ia adalah jembatan antara teknologi dan manusia.',
        'Saat ini saya bekerja sebagai <span class="font-medium text-foreground">Pranata Komputer Ahli Pertama</span>, memimpin tim yang berdedikasi pada <span class="font-medium text-foreground">design systems</span>, <span class="font-medium text-foreground">aksesibilitas</span>, dan <span class="font-medium text-foreground">platform engineering</span>.',
        "Sebelumnya saya pernah membangun perangkat lunak lintas industri—mulai dari startup fintech, agensi digital, hingga produk SaaS skala internasional. Di waktu luang, saya menulis artikel teknis, mentoring developer junior, dan eksplorasi side project yang menyenangkan.",
      ]),
    },
  })

  // Biodata
  await db.biodata.deleteMany()
  const biodataItems = [
    { label: "Nama Lengkap", value: "Adam Tri Wibowo", icon: "User", order: 0 },
    { label: "Agama", value: "Islam", icon: "Calendar", order: 1 },
    { label: "Domisili", value: "Banda Aceh, Indonesia", icon: "MapPin", order: 2 },
    { label: "Profesi", value: "Pranata Komputer & Technopreneur", icon: "Briefcase", order: 3 },
    { label: "Pendidikan", value: "S1 Teknik Informatika", icon: "GraduationCap", order: 4 },
    { label: "Bahasa", value: "Indonesia, Inggris", icon: "Languages", order: 5 },
    { label: "Email", value: "adam.bowo@gmail.com", icon: "Mail", order: 6 },
    { label: "Telepon", value: "+62 852 7748 4818", icon: "Phone", order: 7 },
  ]
  await db.biodata.createMany({ data: biodataItems })

  // Skills
  await db.skill.deleteMany()
  await db.skillGroup.deleteMany()
  const skillGroupsData = [
    { label: "Frontend", order: 0, items: ["JavaScript", "React", "Next.js", "Tailwind CSS", "Typescript"] },
    { label: "Backend", order: 1, items: ["Node.js", "PostgreSQL", "Prisma", "tRPC", "GraphQL"] },
    { label: "Tooling & Cloud", order: 2, items: ["Docker", "AWS", "Vercel", "GitHub Actions", "Turborepo"] },
    { label: "Design & UX", order: 3, items: ["Figma", "Design Systems", "Accessibility", "Prototyping"] },
  ]
  for (const group of skillGroupsData) {
    await db.skillGroup.create({
      data: {
        label: group.label,
        order: group.order,
        items: {
          create: group.items.map((name, i) => ({ name, order: i })),
        },
      },
    })
  }

  // Projects
  await db.project.deleteMany()
  const projectsData = [
    { id: "tlk-001", company: "Dinas Komunikasi Informatika dan Persandian Aceh", packageName: "Pengembangan Portal Internal SDM", value: 1850000000, description: "Membangun portal manajemen SDM terintegrasi untuk 12.000+ karyawan dengan modul absensi, payroll, dan KPI. Stack: Next.js, NestJS, PostgreSQL.", status: "Selesai", year: "2024", role: "Tech Lead", image: "/projects/tlk-001.jpg", order: 0 },
    { id: "tlk-002", company: "Dinas Komunikasi Informatika dan Persandian Aceh", packageName: "Migrasi Microservices Legacy ke Cloud", value: 3200000000, description: "Memimpin migrasi 18 service monolitik ke arsitektur microservices berbasis Kubernetes pada GCP, dengan zero downtime deployment.", status: "Berjalan", year: "2025", role: "Solution Architect", image: "/projects/tlk-002.jpg", order: 1 },
    { id: "bca-001", company: "PT Bank Central Asia Tbk", packageName: "Revamp Dashboard Internet Banking", value: 2450000000, description: "Redesign & implementasi UI dashboard internet banking dengan fokus aksesibilitas WCAG 2.1 AA dan peningkatan performa Core Web Vitals 40%.", status: "Selesai", year: "2024", role: "Frontend Lead", image: "/projects/bca-001.jpg", order: 2 },
    { id: "bca-002", company: "PT Bank Central Asia Tbk", packageName: "Open API Gateway untuk Mitra Fintech", value: 4100000000, description: "Pengembangan API gateway dengan OAuth2, rate limiting, dan audit log untuk integrasi 30+ mitra fintech. Throughput 5.000 RPS.", status: "Berjalan", year: "2025", role: "Backend Engineer", image: "/projects/bca-002.jpg", order: 3 },
    { id: "tkp-001", company: "Tokopedia", packageName: "Optimasi Sistem Rekomendasi Produk", value: 1650000000, description: "Implementasi sistem rekomendasi berbasis vector search untuk halaman home, meningkatkan CTR sebesar 23% pada A/B test.", status: "Selesai", year: "2023", role: "Senior Engineer", image: "/projects/tkp-001.jpg", order: 4 },
    { id: "tkp-002", company: "Tokopedia", packageName: "Seller Center Mobile App", value: 980000000, description: "Pengembangan aplikasi mobile seller center berbasis React Native dengan dukungan offline-first dan sinkronisasi background.", status: "Selesai", year: "2023", role: "Mobile Engineer", image: "/projects/tkp-002.jpg", order: 5 },
    { id: "gov-001", company: "Kementerian Komunikasi & Digital", packageName: "Platform Satu Data Nasional", value: 5750000000, description: "Konsultan teknis untuk platform integrasi data antar K/L. Mendesain skema data, ETL pipeline, dan dashboard analitik berskala nasional.", status: "Berjalan", year: "2025", role: "Technical Consultant", image: "/projects/gov-001.jpg", order: 6 },
    { id: "gov-002", company: "Kementerian Komunikasi & Digital", packageName: "Sistem Monitoring Infrastruktur Digital", value: 2100000000, description: "Membangun sistem observability terpusat untuk infrastruktur digital pemerintah dengan Grafana, Prometheus, dan Loki.", status: "Tahap Perencanaan", year: "2026", role: "Lead Engineer", image: "/projects/gov-002.jpg", order: 7 },
    { id: "gjk-001", company: "Gojek", packageName: "Internal Developer Platform", value: 1300000000, description: "Membangun internal developer platform berbasis Backstage untuk standardisasi service catalog, CI/CD, dan template proyek.", status: "Selesai", year: "2022", role: "Platform Engineer", image: "/projects/gjk-001.jpg", order: 8 },
  ]
  await db.project.createMany({ data: projectsData })

  // Portfolio
  await db.portfolio.deleteMany()
  const portfolioData = [
    { id: "g1", image: "/portfolio/keynote-jcc.jpg", title: "Keynote Speaker — TechFest Nusantara", description: "Membawakan keynote 'Scaling Frontend di Era AI' di hadapan 2.500+ peserta dari berbagai industri.", year: "2024", location: "Jakarta Convention Center", category: "Konferensi", order: 0 },
    { id: "g2", image: "/portfolio/workshop-bandung.jpg", title: "Workshop Next.js & Server Components", description: "Memfasilitasi workshop intensif 2 hari untuk 30 frontend engineer dari startup lokal Bandung.", year: "2024", location: "Bandung Digital Valley", category: "Workshop", order: 1 },
    { id: "g3", image: "/portfolio/devfest-singapore.jpg", title: "GDG DevFest Asia", description: "Sesi technical talk tentang edge computing dan praktik developer experience di booth Indonesia.", year: "2023", location: "Marina Bay Sands, Singapura", category: "Konferensi", order: 2 },
    { id: "g4", image: "/portfolio/award-jakarta.jpg", title: "Indonesia Developer Awards", description: "Menerima penghargaan kategori 'Tech Lead of the Year' atas kontribusi pada modernisasi sistem perbankan.", year: "2024", location: "Hotel Mulia, Jakarta", category: "Penghargaan", order: 3 },
    { id: "g5", image: "/portfolio/meetup-surabaya.jpg", title: "JavaScript Surabaya Meetup", description: "Berbagi pengalaman migrasi monolith ke microservices bersama komunitas developer Surabaya.", year: "2023", location: "Spazio Tower, Surabaya", category: "Komunitas", order: 4 },
    { id: "g6", image: "/portfolio/hackathon-yogya.jpg", title: "Juri Hackathon Garuda Hacks", description: "Menjadi juri teknis pada hackathon 48 jam dengan 120+ peserta dari kampus se-Indonesia.", year: "2024", location: "UGM, Yogyakarta", category: "Mentoring", order: 5 },
    { id: "g7", image: "/portfolio/podcast-jakarta.jpg", title: "Podcast Ngoding Sambil Ngopi", description: "Episode tentang karier engineer Indonesia di perusahaan multinasional & strategi growth path.", year: "2025", location: "Studio Kemang, Jakarta", category: "Podcast", order: 6 },
    { id: "g8", image: "/portfolio/mentor-bali.jpg", title: "Mentor Bootcamp Hacktiv8", description: "Mendampingi 18 peserta bootcamp full-stack selama 12 minggu hingga tahap demo day final project.", year: "2023", location: "Canggu, Bali", category: "Mentoring", order: 7 },
    { id: "g9", image: "/portfolio/panel-jakarta.jpg", title: "Panel Diskusi Future of Web", description: "Diskusi panel bersama CTO startup tentang adopsi AI tooling dan dampaknya pada DX.", year: "2025", location: "Sudirman, Jakarta", category: "Konferensi", order: 8 },
    { id: "g10", image: "/portfolio/community-bandung.jpg", title: "ReactJS Bandung Anniversary", description: "Co-organizer acara perayaan 5 tahun komunitas ReactJS Bandung dengan 200+ partisipan.", year: "2022", location: "Telkom University, Bandung", category: "Komunitas", order: 9 },
    { id: "g11", image: "/portfolio/keynote-kuala.jpg", title: "Asia Pacific Tech Summit", description: "Keynote internasional tentang arsitektur sistem yang resilient pada skala enterprise.", year: "2025", location: "KLCC, Kuala Lumpur", category: "Konferensi", order: 10 },
    { id: "g12", image: "/portfolio/award-malang.jpg", title: "Pemenang Hackathon Telkom", description: "Tim 'Sinergi Code' meraih juara 1 dengan solusi automasi monitoring infrastruktur.", year: "2022", location: "Malang, Jawa Timur", category: "Penghargaan", order: 11 },
  ]
  await db.portfolio.createMany({ data: portfolioData })

  // Timeline — Pendidikan & Pengalaman
  await db.timeline.deleteMany()
  const timelineData = [
    { category: "pendidikan", period: "2024 — Sekarang", title: "Senior Software Engineer", org: "Tech Company · Jakarta", description: "Memimpin pengembangan design system internal dan inisiatif aksesibilitas. Bekerja lintas tim dengan product manager, designer, dan engineer.", tags: JSON.stringify(["TypeScript", "Next.js", "Design Systems"]), order: 0 },
    { category: "pendidikan", period: "2021 — 2024", title: "Full Stack Engineer", org: "Startup SaaS · Remote", description: "Membangun platform analytics dari nol hingga 50K+ pengguna aktif. Bertanggung jawab atas infrastruktur frontend, API, dan deployment.", tags: JSON.stringify(["React", "Node.js", "PostgreSQL", "AWS"]), order: 1 },
    { category: "pendidikan", period: "2019 — 2021", title: "Frontend Developer", org: "Digital Agency · Bandung", description: "Mengerjakan website klien skala enterprise dengan fokus pada performa, SEO, dan animasi interaktif.", tags: JSON.stringify(["JavaScript", "Vue", "GSAP"]), order: 2 },
    { category: "pendidikan", period: "2014 — 2018", title: "S1 Teknik Informatika", org: "Institut Teknologi Bandung", description: "Lulus dengan predikat cum laude. Aktif di komunitas competitive programming dan UX research lab.", tags: JSON.stringify(["Cum Laude", "Algoritma", "HCI"]), order: 3 },
  ]
  await db.timeline.createMany({ data: timelineData })

  // Timeline — Organisasi
  const organisasiData = [
    { category: "organisasi", period: "2023 — Sekarang", title: "Ketua Divisi Teknologi", org: "Komunitas Developer Indonesia", description: "Mengoordinasikan program mentoring dan workshop teknis untuk 200+ anggota komunitas. Menginisiasi kolaborasi dengan perusahaan teknologi lokal.", tags: JSON.stringify(["Kepemimpinan", "Mentoring", "Event"]), order: 0 },
    { category: "organisasi", period: "2022 — 2023", title: "Koordinator Proyek", org: "Himpunan Mahasiswa Teknik Informatika", description: "Memimpin tim lintas divisi dalam penyelenggaraan hackathon tahunan dengan 500+ peserta. Bertanggung jawab atas perencanaan dan eksekusi acara.", tags: JSON.stringify(["Manajemen Proyek", "Kolaborasi"]), order: 1 },
    { category: "organisasi", period: "2021 — 2022", title: "Anggota Aktif", org: "UKM Robotika Kampus", description: "Berkontribusi dalam pengembangan sistem kontrol robot untuk kompetisi tingkat nasional. Meraih juara 2 dalam Kontes Robot Indonesia.", tags: JSON.stringify(["Robotika", "Kompetisi"]), order: 2 },
  ]
  await db.timeline.createMany({ data: organisasiData })

  console.log("✅ Seed selesai!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => db.$disconnect())

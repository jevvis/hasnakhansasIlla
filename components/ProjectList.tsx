'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const palette = ['bg-sage-600', 'bg-sage-700', 'bg-moss-600', 'bg-moss-700', 'bg-sage-800']
const colorFor = (tech: string) => palette[tech.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length]

const projects = [
  {
    number: '01',
    title: { id: "Pengelolaan Dokumen & Basis Data", en: "Managing Documents & Databases" },
    description: { id: "Mengelola dokumen administrasi, basis data, dan catatan operasional agar data akurat dan sesuai prosedur perusahaan.", en: "Managing administrative documents, databases, and operational records to keep data accurate and compliant with company procedures." },
    framework: "PT UNGARAN SARI GARMENTS, 2024 — SEKARANG",
    techStack: ["Document Control", "Database"],
  },
  {
    number: '02',
    title: { id: "Data Entry, Verifikasi & Validasi", en: "Data Entry, Verification & Validation" },
    description: { id: "Melakukan data entry, verifikasi, validasi, dan pembaruan berkala untuk mendukung operasional administrasi harian.", en: "Performing data entry, verification, validation, and regular updates to support daily administrative operations." },
    framework: "PT UNGARAN SARI GARMENTS, 2024 — SEKARANG",
    techStack: ["Data Entry", "Validation"],
  },
  {
    number: '03',
    title: { id: "Laporan Administrasi Operasional", en: "Operational Administrative Reports" },
    description: { id: "Menyusun dan memelihara laporan administrasi serta dokumen pendukung kegiatan operasional.", en: "Preparing and maintaining administrative reports and supporting documentation for operational activities." },
    framework: "PT UNGARAN SARI GARMENTS, 2024 — SEKARANG",
    techStack: ["Reporting", "Documentation"],
  },
  {
    number: '04',
    title: { id: "Koordinasi Antar Departemen", en: "Cross-Department Coordination" },
    description: { id: "Berkoordinasi dengan berbagai departemen agar pelacakan informasi akurat dan tepat waktu.", en: "Coordinating with multiple departments to ensure accurate and timely information tracking." },
    framework: "PT UNGARAN SARI GARMENTS, 2024 — SEKARANG",
    techStack: ["Coordination", "Tracking"],
  },
  {
    number: '05',
    title: { id: "Pengujian & Perbaikan Sistem Administrasi", en: "Administrative System Testing & Improvement" },
    description: { id: "Melakukan pengujian sistem dan mendukung perbaikan sistem administrasi untuk meningkatkan efisiensi operasional.", en: "Conducting system testing and supporting administrative system improvements to improve operational efficiency." },
    framework: "PT UNGARAN SARI GARMENTS, 2024 — SEKARANG",
    techStack: ["System Testing", "Efficiency"],
  },
  {
    number: '06',
    title: { id: "Rekonsiliasi & Integritas Data", en: "Data Reconciliation & Integrity" },
    description: { id: "Menjaga integritas data melalui pengecekan, rekonsiliasi, dan pembaruan basis data secara berkala, serta menganalisis dataset administrasi untuk pelaporan.", en: "Maintaining data integrity through regular checking, reconciliation, and database updates, and analyzing administrative datasets for reporting." },
    framework: "PT UNGARAN SARI GARMENTS, 2024 — SEKARANG",
    techStack: ["Reconciliation", "Data Analysis"],
  },
  {
    number: '07',
    title: { id: "Pengawasan Lapangan Proyek Gedung 3 Lantai", en: "Field Supervision of a 3-Storey Building Project" },
    description: { id: "Memantau kegiatan proyek, metode kerja, spesifikasi, jadwal, dan pelaksanaan tenaga kerja pada Proyek Pembangunan Gedung 3 Lantai SMK Ibu Kartini.", en: "Monitoring project activities, work methods, specifications, schedules, and workforce on the 3-Storey SMK Ibu Kartini Building Construction Project." },
    framework: "CV. PRIMA USAHA BARU GROUP, MEI — JULI 2023",
    techStack: ["Site Monitoring", "Reporting"],
  },
  {
    number: '08',
    title: { id: "Humas & Administrasi UKM Sport", en: "Public Relations & Administration, UKM Sport" },
    description: { id: "Mengelola surat-menyurat administrasi, memfasilitasi kegiatan latihan rutin termasuk penyewaan tempat, dan mengelola media sosial organisasi.", en: "Managing administrative correspondence, facilitating routine training including venue rentals, and handling the organization's social media." },
    framework: "UKM SPORT, MEI 2022 — MEI 2023",
    techStack: ["Public Relations", "Correspondence"],
  },
  {
    number: '09',
    title: { id: "Tugas Akhir: Rencana Pelaksanaan Struktur Utama Gedung Ruko Graha Padma Semarang", en: "Final Project: Implementation Plan for the Main Structure of the Graha Padma Shophouse Building, Semarang" },
    description: { id: "Menyusun rencana pelaksanaan pembangunan struktur utama gedung rumah toko Graha Padma di Semarang sebagai tugas akhir Diploma III Konstruksi Gedung.", en: "Developed an implementation plan for the main structure construction of the Graha Padma shophouse building in Semarang as the final project of the DIII Building Construction program." },
    framework: "POLITEKNIK NEGERI SEMARANG, TUGAS AKHIR",
    techStack: ["Construction Planning", "Final Project"],
  },
]

export default function ProjectList() {
  const { lang } = useLanguage()
  const en = lang === 'en'

  return (
    <section id="technical" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-3">{en ? 'ADMINISTRATION & DATA PORTFOLIO' : 'PORTOFOLIO ADMINISTRASI & DATA'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">{en ? 'Administration, Data & Reporting Experience' : 'Pengalaman Administrasi, Data & Pelaporan'}</h2>
          <p className="text-[var(--muted)] text-sm max-w-lg">
            {en
              ? 'A summary of administrative work, data handling, and operational reporting.'
              : 'Ringkasan pekerjaan administrasi, pengelolaan data, dan pelaporan operasional.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--card-border)]">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group flex items-start gap-4 md:gap-8 py-6 hover:bg-[var(--card-bg)] hover:px-4 rounded-lg transition-all duration-300"
            >
              <span className="text-[var(--muted)] text-sm font-semibold mt-1 shrink-0 w-8 font-sans">{project.number}</span>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base mb-1">{project.title[lang]}</h3>
                <p className="text-[var(--muted)] text-sm mb-2 leading-relaxed">{project.description[lang]}</p>
                <p className="text-[var(--muted)] text-xs tracking-wider uppercase mb-3 font-semibold">{project.framework}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className={`px-2.5 py-1 rounded-md text-white text-[10px] font-semibold tracking-wide ${colorFor(tech)}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors mt-1 shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12l5 5l10 -10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

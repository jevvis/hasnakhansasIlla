'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

/**
 * Versi cetak / PDF (tombol "PDF" di header). Hanya tampil saat mencetak (@media print di globals.css);
 * di layar disembunyikan sehingga tampilan situs tidak berubah.
 * 9 halaman A4 lanskap berirama gelap / sage / ivory, foto penuh, dan huruf Oswald raksasa. Isi dari kamus yang sama dengan situs.
 */
const INK = '#1c2418'
const PAPER = '#fbf8ef'
const SAGE = '#6b8456'
const SAGE_L = '#aebf98'
const SAGE_P = '#e4eadb'
const DEEP = '#2a3524'
const DARK = '#171e13'
const MUTED = '#5b6652'
const OSW = 'var(--font-oswald), Impact, sans-serif'

const TOTAL = 9
const PH = '209.6mm'

function Waves({ c, o }: { c: string; o: number }) {
  return (
    <svg viewBox="0 0 1440 800" preserveAspectRatio="none" style={{ position: 'absolute', left: '-14mm', top: '-13mm', width: '297mm', height: PH, opacity: o }} fill="none" stroke={c} role="presentation">
      <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2.4" />
      <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2.4" />
      <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2.4" />
    </svg>
  )
}

function Page({ n, bg, color = INK, waves, footer = MUTED, children }: { n: number; bg: string; color?: string; waves?: { c: string; o: number }; footer?: string; children: ReactNode }) {
  return (
    <section className="pd-page" style={{ background: bg, color }}>
      <div className="pd-body">
        {waves ? <Waves c={waves.c} o={waves.o} /> : null}
        {children}
      </div>
      <footer className="pd-foot" style={{ color: footer, borderColor: footer, zIndex: 5 }}>
        <span>HASNA KHANSA SILLA ANDRAINI, A.Md.T.</span>
        <span>
          {String(n).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
        </span>
      </footer>
    </section>
  )
}

const Tag = ({ children, c = SAGE }: { children: ReactNode; c?: string }) => (
  <p style={{ fontSize: '8pt', letterSpacing: '0.32em', fontWeight: 700, color: c, textTransform: 'uppercase' }}>{children}</p>
)
const Big = ({ children, c = INK, size = '34pt' }: { children: ReactNode; c?: string; size?: string }) => (
  <h2 style={{ fontFamily: OSW, fontSize: size, lineHeight: 1, fontWeight: 700, textTransform: 'uppercase', color: c, margin: '2mm 0 0' }}>{children}</h2>
)
const photo = (src: string, w: string, h: string, extra: CSSProperties = {}): ReactNode => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" style={{ width: w, height: h, objectFit: 'cover', borderRadius: '4mm', ...extra }} />
)
const Bullets = ({ items, size = '9pt', c = MUTED, cols = 1 }: { items: string[]; size?: string; c?: string; cols?: number }) => (
  <ul style={{ fontSize: size, lineHeight: 1.45, color: c, paddingLeft: '4mm', listStyle: 'disc', display: 'grid', gap: '1.6mm', columnCount: cols as number }}>
    {items.map((x) => <li key={x}>{x}</li>)}
  </ul>
)

export default function PrintDocument() {
  const { t, lang } = useLanguage()
  const metrics: [string, string, string][] = [
    ['3.51', t('metric.ipk'), t('metric.ipk.sub')],
    ['2', t('metric.medal'), t('metric.medal.sub')],
    ['5', t('metric.org'), t('metric.org.sub')],
    ['550', t('metric.toefl'), t('metric.toefl.sub')],
  ]
  const w1 = t('work.1.desc').split('|')
  const w2 = t('work.2.desc').split('|')

  return (
    <div className="print-doc" lang={lang}>
      {/* 1 sampul */}
      <Page n={1} bg={DARK} color="#fff" waves={{ c: SAGE_L, o: 0.12 }} footer="#8aa273">
        <div style={{ position: 'absolute', right: '4mm', bottom: 0, width: '118mm', height: '150mm', background: SAGE, borderRadius: '6mm 6mm 0 0' }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/profile.png" alt="" style={{ position: 'absolute', right: '10mm', bottom: 0, height: '150mm', width: 'auto' }} />
        <Tag c={SAGE_L}>{t('hero.role1')}</Tag>
        <svg viewBox="0 0 700 150" style={{ width: '128mm', marginTop: '6mm' }} role="img" aria-label="PORTFOLIO">
          <defs>
            <linearGradient id="pdg" x1="0" x2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor={SAGE_L} />
            </linearGradient>
          </defs>
          <text x="0" y="128" fontFamily="Oswald, Impact, sans-serif" fontWeight="700" fontSize="165" textLength="690" lengthAdjust="spacingAndGlyphs" fill="url(#pdg)">PORTFOLIO</text>
        </svg>
        <p style={{ fontFamily: OSW, fontSize: '64pt', fontWeight: 700, lineHeight: 1, color: SAGE_L, margin: '2mm 0 0' }}>2026</p>
        <p style={{ fontFamily: OSW, fontSize: '22pt', fontWeight: 600, textTransform: 'uppercase', marginTop: '10mm', letterSpacing: '0.03em', maxWidth: '150mm', lineHeight: 1.15 }}>Hasna Khansa Silla Andraini, A.Md.T.</p>
        <p style={{ fontSize: '10pt', maxWidth: '110mm', marginTop: '4mm', lineHeight: 1.55, color: '#d8e2cc' }}>{t('hero.tagline')}</p>
      </Page>

      {/* 2 tentang */}
      <Page n={2} bg={SAGE} color="#fff" waves={{ c: '#fff', o: 0.1 }} footer="#e4eadb">
        <Tag c="#e4eadb">{t('about.label')}</Tag>
        <Big c="#fff" size="40pt">{t('about.title')}</Big>
        <p style={{ fontSize: '11pt', lineHeight: 1.65, maxWidth: '235mm', marginTop: '8mm' }}>{t('about.bio1')}</p>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: '10mm', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '5mm' }}>
          {metrics.map(([v, l, s]) => (
            <div key={l} style={{ background: DARK, borderRadius: '4mm', padding: '6mm 6mm 5mm' }}>
              <p style={{ fontFamily: OSW, fontSize: '40pt', fontWeight: 700, lineHeight: 1, color: SAGE_L }}>{v}</p>
              <p style={{ fontSize: '8pt', letterSpacing: '0.2em', fontWeight: 700, marginTop: '2mm' }}>{l}</p>
              <p style={{ fontSize: '8pt', color: '#b9c7a8', marginTop: '1.5mm', lineHeight: 1.4 }}>{s}</p>
            </div>
          ))}
        </div>
      </Page>

      {/* 3 pendidikan */}
      <Page n={3} bg={PAPER} waves={{ c: SAGE, o: 0.08 }}>
        <Tag>{t('education.label')}</Tag>
        <Big size="38pt">{t('education.title')}</Big>
        <div style={{ marginTop: '9mm', display: 'grid', gridTemplateColumns: '1.25fr 0.8fr 0.8fr', gap: '6mm' }}>
          <div>
            <div style={{ background: '#fff', borderRadius: '5mm', padding: '8mm', borderLeft: `3mm solid ${SAGE}` }}>
              <p style={{ fontSize: '8pt', letterSpacing: '0.3em', fontWeight: 700, color: SAGE }}>{t('education.1.period')}</p>
              <p style={{ fontFamily: OSW, fontSize: '24pt', fontWeight: 700, textTransform: 'uppercase', marginTop: '2mm', lineHeight: 1.1 }}>{t('education.1.institution')}</p>
              <p style={{ fontSize: '12.5pt', fontWeight: 600, color: SAGE, marginTop: '1mm' }}>{t('education.1.program')}</p>
              <p style={{ fontSize: '10pt', color: MUTED, marginTop: '2mm' }}>{t('education.degreeLabel')}: {t('education.1.degree')}</p>
              <p style={{ fontSize: '10pt', lineHeight: 1.55, marginTop: '4mm', color: MUTED }}>{t('education.1.desc')}</p>
            </div>
            <div style={{ marginTop: '5mm', background: DARK, color: '#fff', borderRadius: '5mm', padding: '6mm 8mm', display: 'flex', alignItems: 'center', gap: '8mm' }}>
              <p style={{ fontFamily: OSW, fontSize: '44pt', fontWeight: 700, lineHeight: 1, color: SAGE_L }}>3.51</p>
              <p style={{ fontSize: '10pt', color: '#d8e2cc', lineHeight: 1.5 }}>{t('education.1.h1')}<br />{t('education.1.h3')}</p>
            </div>
          </div>
          {photo('/galeri/edu-1-1.jpg', '100%', '128mm', { objectPosition: '50% 25%' })}
          {photo('/galeri/edu-1-2.jpg', '100%', '128mm', { objectPosition: '50% 25%' })}
        </div>
      </Page>

      {/* 4 pengalaman kerja */}
      <Page n={4} bg="#fff" waves={{ c: SAGE, o: 0.06 }}>
        <Tag>{t('work.label')}</Tag>
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '8mm', marginTop: '2mm' }}>
          <div>
            <p style={{ fontSize: '8pt', letterSpacing: '0.25em', color: SAGE, fontWeight: 700 }}>{t('work.1.period')}</p>
            <Big size="26pt">{t('work.1.inst')}</Big>
            <p style={{ fontSize: '12pt', fontWeight: 600, color: SAGE, marginTop: '1mm' }}>{t('work.1.role')}</p>
            <p style={{ fontSize: '8.5pt', color: MUTED, marginTop: '0.5mm' }}>{t('work.1.loc')}</p>
            <div style={{ marginTop: '4mm' }}><Bullets items={w1} size="8.4pt" /></div>
          </div>
          <div style={{ display: 'grid', gap: '4mm', gridTemplateRows: 'repeat(3, 1fr)', height: '150mm' }}>
            {[1, 2, 3].map((n) => <div key={n} style={{ position: 'relative' }}>{photo(`/galeri/work-1-${n}.jpg`, '100%', '100%', { position: 'absolute', inset: 0 })}</div>)}
          </div>
        </div>
      </Page>

      {/* 5 magang */}
      <Page n={5} bg={SAGE_P} waves={{ c: SAGE, o: 0.1 }}>
        <Tag>{t('work.label')}</Tag>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: '8mm', marginTop: '2mm' }}>
          <div>
            <p style={{ fontSize: '8pt', letterSpacing: '0.25em', color: SAGE, fontWeight: 700 }}>{t('work.2.period')}</p>
            <Big size="26pt">{t('work.2.inst')}</Big>
            <p style={{ fontSize: '12pt', fontWeight: 600, color: SAGE, marginTop: '1mm' }}>{t('work.2.role')}</p>
            <p style={{ fontSize: '9.5pt', color: MUTED, marginTop: '0.5mm' }}>{t('work.2.sub')}</p>
            <div style={{ marginTop: '5mm' }}><Bullets items={w2} size="10pt" /></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '4mm', height: '150mm' }}>
            {photo('/galeri/work-2-1.jpg', '100%', '100%', { gridRow: 'span 2' })}
            {[2, 3].map((n) => <div key={n} style={{ position: 'relative' }}>{photo(`/galeri/work-2-${n}.jpg`, '100%', '100%', { position: 'absolute', inset: 0 })}</div>)}
          </div>
        </div>
      </Page>

      {/* 6 organisasi */}
      <Page n={6} bg={DEEP} color="#fff" waves={{ c: SAGE_L, o: 0.1 }} footer="#9fb18a">
        <Tag c={SAGE_L}>{t('proj.label')}</Tag>
        <Big c="#fff" size="30pt">{t('proj.1.inst')}</Big>
        <p style={{ fontSize: '11pt', color: SAGE_L, fontWeight: 600, marginTop: '1.5mm' }}>{t('proj.1.role')} · {t('proj.1.period')}</p>
        <div style={{ marginTop: '4mm', maxWidth: '240mm' }}><Bullets items={t('proj.1.desc').split('|')} size="10pt" c="#d8e2cc" /></div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: '62mm', bottom: '6mm', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4mm' }}>
          {[1, 2, 3, 4].map((n) => <div key={n} style={{ position: 'relative' }}>{photo(`/galeri/proj-1-${n}.jpg`, '100%', '100%', { position: 'absolute', inset: 0, borderRadius: '4mm' })}</div>)}
        </div>
      </Page>

      {/* 7 sertifikat */}
      <Page n={7} bg={PAPER} waves={{ c: SAGE, o: 0.07 }}>
        <Tag>{t('awards.label')}</Tag>
        <Big size="30pt">{t('awards.title')}</Big>
        <div style={{ marginTop: '7mm', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '4mm' }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n}>
              <div style={{ background: '#fff', border: `0.4mm solid ${SAGE_P}`, borderRadius: '3mm', padding: '2mm', height: '64mm', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/galeri/cert-${n}.jpg`} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              </div>
              <p style={{ fontSize: '8.4pt', fontWeight: 700, marginTop: '2.5mm', lineHeight: 1.3 }}>{t(`award.${n}.title`)}</p>
              <p style={{ fontSize: '7.4pt', color: MUTED, marginTop: '1mm', lineHeight: 1.35 }}>{t(`award.${n}.issuer`)} · {t(`award.${n}.year`)}</p>
            </div>
          ))}
        </div>
      </Page>

      {/* 8 keahlian */}
      <Page n={8} bg={DARK} color="#fff" waves={{ c: SAGE_L, o: 0.1 }} footer="#8aa273">
        <Tag c={SAGE_L}>{t('skills.label')}</Tag>
        <Big c="#fff" size="34pt">{t('skills.title')}</Big>
        <div style={{ marginTop: '7mm', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6mm' }}>
          {[1, 2].map((n) => (
            <div key={n} style={{ background: '#242f1e', borderRadius: '4mm', padding: '6mm 7mm' }}>
              <p style={{ fontSize: '8pt', letterSpacing: '0.25em', color: SAGE_L, fontWeight: 700 }}>{t(`skills.card${n}.tag`)}</p>
              <div style={{ marginTop: '3mm', display: 'flex', flexWrap: 'wrap', gap: '2mm' }}>
                {t(`skills.card${n}.tags`).split('|').map((x) => (
                  <span key={x} style={{ fontSize: '8.5pt', fontWeight: 600, background: '#34442b', borderRadius: '99mm', padding: '1.2mm 3.2mm' }}>{x}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '6mm', display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '4mm' }}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} style={{ background: '#242f1e', borderRadius: '3mm', padding: '4mm' }}>
              <p style={{ fontFamily: OSW, fontSize: '14pt', fontWeight: 700, color: SAGE_L }}>{String(n).padStart(2, '0')}</p>
              <p style={{ fontSize: '9pt', fontWeight: 700, marginTop: '0.5mm' }}>{t(`personal.soft.${n}.t`)}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: '5mm', fontSize: '9.5pt', color: '#d8e2cc' }}>
          <b style={{ color: SAGE_L }}>Microsoft Excel</b> · <b style={{ color: SAGE_L }}>Microsoft Word</b> · <b style={{ color: SAGE_L }}>Microsoft PowerPoint</b> · <b style={{ color: SAGE_L }}>Google Sheets</b> · <b style={{ color: SAGE_L }}>Microsoft Outlook</b>
        </p>
      </Page>

      {/* 9 kontak */}
      <Page n={9} bg={SAGE} color="#fff" waves={{ c: '#fff', o: 0.12 }} footer="#e4eadb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/profile.png" alt="" style={{ position: 'absolute', right: '10mm', bottom: 0, height: '130mm', width: 'auto' }} />
        <Tag c="#e4eadb">{t('contact.label')}</Tag>
        <p style={{ fontFamily: OSW, fontSize: '56pt', fontWeight: 700, lineHeight: 1, textTransform: 'uppercase', marginTop: '3mm' }}>{t('contact.title')}</p>
        <p style={{ fontSize: '11pt', maxWidth: '130mm', marginTop: '5mm', lineHeight: 1.6 }}>{t('contact.subtitle')}</p>
        <div style={{ marginTop: '10mm', display: 'grid', gap: '4mm', maxWidth: '120mm' }}>
          {[['WhatsApp', '+62 882-0070-33434'], ['Email', 'sillandr1515@gmail.com'], ['LinkedIn', 'hasna-khansa-silla-andraini']].map(([k, v]) => (
            <div key={k} style={{ background: DARK, borderRadius: '99mm', padding: '4mm 9mm' }}>
              <p style={{ fontSize: '7.5pt', letterSpacing: '0.25em', color: SAGE_L, fontWeight: 700 }}>{k}</p>
              <p style={{ fontSize: '12.5pt', fontWeight: 700, marginTop: '0.5mm' }}>{v}</p>
            </div>
          ))}
        </div>
      </Page>
    </div>
  )
}

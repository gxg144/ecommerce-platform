// pages/about.tsx
import Head from "next/head"
import Link from "next/link"
import Nav from "@/components/Nav"
import CartSidebar from "@/components/CartSidebar"

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About — VOID VISION</title>
      </Head>

      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        :root { --black: #000; --white: #fff; --gray: #111; }
        body { background: var(--black); color: var(--white); font-family: 'IBM Plex Mono', monospace; cursor: crosshair; }
        .hero { margin-top: 56px; display: grid; grid-template-columns: 1fr 1fr; min-height: calc(100vh - 56px); border-bottom: 1px solid var(--white); }
        .hero-left { border-right: 1px solid var(--white); display: flex; flex-direction: column; justify-content: space-between; padding: 4rem; }
        .hero-eyebrow { font-size: 0.55rem; letter-spacing: 0.4em; text-transform: uppercase; opacity: 0.3; }
        .hero-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(5rem, 11vw, 10rem); line-height: 0.88; letter-spacing: 0.01em; }
        .hero-title span { display: block; -webkit-text-stroke: 1px var(--white); color: transparent; }
        .hero-bottom-text { font-size: 0.55rem; letter-spacing: 0.2em; opacity: 0.2; text-transform: uppercase; }
        .hero-right { display: grid; grid-template-rows: 1fr 1fr; }
        .hero-right-top { border-bottom: 1px solid var(--white); padding: 4rem; display: flex; flex-direction: column; justify-content: flex-end; }
        .hero-quote { font-size: clamp(1rem, 2vw, 1.3rem); line-height: 1.6; letter-spacing: 0.05em; font-style: italic; opacity: 0.7; margin-bottom: 1.5rem; }
        .hero-quote-attr { font-size: 0.5rem; letter-spacing: 0.3em; text-transform: uppercase; opacity: 0.2; }
        .hero-right-bottom { padding: 4rem; display: flex; flex-direction: column; justify-content: flex-end; }
        .hero-desc { font-size: 0.65rem; line-height: 2; opacity: 0.4; letter-spacing: 0.05em; }
        .manifesto { display: grid; grid-template-columns: 1fr 1fr; border-bottom: 1px solid var(--white); }
        .manifesto-left { border-right: 1px solid var(--white); padding: 5rem 4rem; }
        .section-label { font-size: 0.5rem; letter-spacing: 0.4em; text-transform: uppercase; opacity: 0.3; margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem; }
        .section-label::before { content: ''; display: block; width: 2rem; height: 1px; background: var(--white); opacity: 0.3; }
        .manifesto-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(3rem, 6vw, 5rem); letter-spacing: 0.03em; line-height: 0.9; margin-bottom: 3rem; }
        .manifesto-title span { -webkit-text-stroke: 1px var(--white); color: transparent; display: block; }
        .manifesto-link { display: inline-flex; align-items: center; gap: 1rem; font-size: 0.55rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--white); text-decoration: none; border-bottom: 1px solid rgba(255,255,255,0.3); padding-bottom: 0.3rem; opacity: 0.5; transition: opacity 0.2s, gap 0.3s; }
        .manifesto-link:hover { opacity: 1; gap: 2rem; }
        .manifesto-right { padding: 5rem 4rem; display: flex; flex-direction: column; gap: 2.5rem; }
        .manifesto-item { border-top: 1px solid rgba(255,255,255,0.1); padding-top: 2rem; }
        .manifesto-num { font-size: 0.5rem; letter-spacing: 0.3em; opacity: 0.2; margin-bottom: 0.8rem; }
        .manifesto-heading { font-family: 'Bebas Neue', sans-serif; font-size: 1.5rem; letter-spacing: 0.08em; margin-bottom: 0.8rem; }
        .manifesto-text { font-size: 0.6rem; line-height: 2; opacity: 0.4; letter-spacing: 0.05em; }
        .stats { display: grid; grid-template-columns: repeat(4, 1fr); border-bottom: 1px solid var(--white); }
        .stat { padding: 3rem 2rem; border-right: 1px solid var(--white); }
        .stat:last-child { border-right: none; }
        .stat-num { font-family: 'Bebas Neue', sans-serif; font-size: clamp(3rem, 5vw, 5rem); letter-spacing: 0.02em; line-height: 1; margin-bottom: 0.5rem; }
        .stat-num span { -webkit-text-stroke: 1px var(--white); color: transparent; }
        .stat-label { font-size: 0.5rem; letter-spacing: 0.2em; text-transform: uppercase; opacity: 0.3; line-height: 1.6; }
        .team { border-bottom: 1px solid var(--white); }
        .team-header { padding: 3rem 4rem; border-bottom: 1px solid var(--white); display: grid; grid-template-columns: 1fr auto; align-items: end; }
        .team-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2.5rem, 5vw, 4rem); letter-spacing: 0.05em; }
        .team-grid { display: grid; grid-template-columns: repeat(3, 1fr); }
        .team-card { border-right: 1px solid var(--white); overflow: hidden; }
        .team-card:last-child { border-right: none; }
        .team-img { aspect-ratio: 1; background: var(--gray); border-bottom: 1px solid var(--white); display: flex; align-items: center; justify-content: center; font-family: 'Bebas Neue', sans-serif; font-size: 5rem; color: rgba(255,255,255,0.04); transition: background 0.4s; }
        .team-card:hover .team-img { background: #0a0a0a; }
        .team-info { padding: 2rem; }
        .team-name { font-family: 'Bebas Neue', sans-serif; font-size: 1.5rem; letter-spacing: 0.08em; margin-bottom: 0.3rem; }
        .team-role { font-size: 0.5rem; letter-spacing: 0.25em; text-transform: uppercase; opacity: 0.3; }
        .cta { display: grid; grid-template-columns: 1fr 1fr; }
        .cta-left { padding: 5rem 4rem; border-right: 1px solid var(--white); display: flex; flex-direction: column; justify-content: space-between; }
        .cta-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(3rem, 7vw, 6rem); letter-spacing: 0.02em; line-height: 0.9; }
        .cta-title span { -webkit-text-stroke: 1px var(--white); color: transparent; display: block; }
        .cta-btn { display: inline-block; padding: 1.2rem 3rem; background: var(--white); color: var(--black); font-family: 'IBM Plex Mono', monospace; font-size: 0.6rem; letter-spacing: 0.3em; text-transform: uppercase; text-decoration: none; width: fit-content; transition: all 0.2s; }
        .cta-btn:hover { background: var(--black); color: var(--white); outline: 1px solid var(--white); }
        .cta-right { padding: 5rem 4rem; display: flex; flex-direction: column; justify-content: flex-end; }
        .cta-text { font-size: 0.65rem; line-height: 2; opacity: 0.4; letter-spacing: 0.05em; max-width: 400px; }
        footer { display: grid; grid-template-columns: 1fr 1fr 1fr; border-top: 1px solid var(--white); }
        .footer-col { padding: 3rem 4rem; border-right: 1px solid var(--white); }
        .footer-col:last-child { border-right: none; }
        .footer-logo-img { width: 50px; opacity: 0.5; margin-bottom: 1rem; }
        .footer-tagline { font-size: 0.55rem; letter-spacing: 0.15em; opacity: 0.3; line-height: 1.8; }
        .footer-heading { font-size: 0.55rem; letter-spacing: 0.3em; text-transform: uppercase; opacity: 0.3; margin-bottom: 1.5rem; }
        .footer-links { display: flex; flex-direction: column; gap: 0.8rem; }
        .footer-links a { font-size: 0.65rem; letter-spacing: 0.1em; color: var(--white); text-decoration: none; opacity: 0.6; transition: opacity 0.2s; }
        .footer-links a:hover { opacity: 1; }
        .footer-copy { font-size: 0.5rem; letter-spacing: 0.15em; opacity: 0.2; margin-top: 2rem; }
      `}</style>

      <CartSidebar />
      <Nav />

      <section className="hero">
        <div className="hero-left">
          <p className="hero-eyebrow">Cine suntem</p>
          <h1 className="hero-title">
            ABOUT<br />
            <span>VOID</span>VISION
          </h1>
          <p className="hero-bottom-text">Bucuresti, Romania — Est. 2026</p>
        </div>
        <div className="hero-right">
          <div className="hero-right-top">
            <p className="hero-quote">"Moda nu este despre vizibilitate.<br />Este despre prezenta."</p>
            <p className="hero-quote-attr">— Void Vision, Manifesto 2026</p>
          </div>
          <div className="hero-right-bottom">
            <p className="hero-desc">VOID VISION s-a nascut in 2026 din refuzul de a urma tendintele. Suntem un brand urban din Bucuresti care proiecteaza haine pentru cei care stiu exact cine sunt. Fiecare piesa este gandita pentru durabilitate, nu pentru sezon.</p>
          </div>
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-left">
          <p className="section-label">Manifesto</p>
          <h2 className="manifesto-title">CE<br /><span>CREDEM</span></h2>
          <Link href="/products" className="manifesto-link">Vezi Colectia</Link>
        </div>
        <div className="manifesto-right">
          {[
            { num: "01", heading: "DURABILITATE", text: "Nu producem pentru sezon. Fiecare piesa este conceputa sa dureze ani, nu luni. Materialele sunt alese cu grija, nu cu buget redus." },
            { num: "02", heading: "AUTENTICITATE", text: "Nu urmam tendintele. Nu copiem. Nu ne adaptam la cerere. Cream ce credem ca merita sa existe in lume." },
            { num: "03", heading: "MINIMALISMUL RAW", text: "Fara logo-uri agresive, fara culori inutile. Forma si materialul vorbesc singure. Cel care poarta stie." },
            { num: "04", heading: "PRODUCTIE RESPONSABILA", text: "Producem in cantitati limitate. Preferam sa vindem mai putin decat sa producem surplus. Calitate peste cantitate." },
          ].map(item => (
            <div className="manifesto-item" key={item.num}>
              <p className="manifesto-num">{item.num}</p>
              <p className="manifesto-heading">{item.heading}</p>
              <p className="manifesto-text">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="stats">
        {[
          { num: "2026", label: "Anul\nFondarii" },
          { num: "03", label: "Colectii\nPer An" },
          { num: "100", label: "% Materiale\nPremium", outline: true },
          { num: "BUC", label: "Bucuresti\nRomania", outline: true },
        ].map((s, i) => (
          <div className="stat" key={i}>
            <p className="stat-num">{s.outline ? <span>{s.num}</span> : s.num}</p>
            <p className="stat-label" style={{ whiteSpace: "pre-line" }}>{s.label}</p>
          </div>
        ))}
      </div>

      <section className="team">
        <div className="team-header">
          <h2 className="team-title">ECHIPA</h2>
          <p style={{ fontSize: "0.55rem", letterSpacing: "0.2em", opacity: 0.3 }}>3 persoane</p>
        </div>
        <div className="team-grid">
          {[
            { initial: "M", name: "MICRO MARIAN", role: "Founder & Creative Director" },
            { initial: "A", name: "AIDA", role: "Head of Design" },
            { initial: "G", name: "GEORGE ALEXANDRU", role: "Production & Materials" },
          ].map(member => (
            <div className="team-card" key={member.name}>
              <div className="team-img">{member.initial}</div>
              <div className="team-info">
                <p className="team-name">{member.name}</p>
                <p className="team-role">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="cta-left">
          <h2 className="cta-title">WEAR<br /><span>THE</span><br />VOID</h2>
          <Link href="/products" className="cta-btn">Exploreaza Colectia</Link>
        </div>
        <div className="cta-right">
          <p className="cta-text">Daca ai ajuns pana aici, probabil stii deja ce cautam. Oameni care nu se multumesc cu mai putin. Oameni care aleg cu intentie. Colectia noastra e pentru tine.</p>
        </div>
      </section>

      <footer>
        <div className="footer-col">
          <img src="/logo.png" alt="VOID VISION" className="footer-logo-img" />
          <p className="footer-tagline">Design radical.<br />Materiale exceptionale.<br />Bucuresti, Romania.</p>
          <p className="footer-copy">© 2026 VOID VISION</p>
        </div>
        <div className="footer-col">
          <p className="footer-heading">Navigare</p>
          <div className="footer-links">
            <Link href="/products">Colectie</Link>
            <Link href="/about">About</Link>
            <Link href="/login">Cont</Link>
          </div>
        </div>
        <div className="footer-col">
          <p className="footer-heading">Info</p>
          <div className="footer-links">
            <Link href="#">Livrare & Retururi</Link>
            <Link href="#">Marimi</Link>
            <Link href="#">Termeni & Conditii</Link>
            <Link href="#">Contact</Link>
          </div>
        </div>
      </footer>
    </>
  )
}
// pages/index.tsx
import Head from "next/head"
import Link from "next/link"
import { useState } from "react"
import { useCart } from "@/store/cartStore"
import CartSidebar from "@/components/CartSidebar"

const featuredProducts = [
  { id: "1", num: "001", name: "SHADOW COAT", price: 890, slug: "shadow-coat", sizes: ["XS","S","M","L","XL"] },
  { id: "2", num: "002", name: "VOID TEE", price: 290, slug: "void-tee", sizes: ["XS","S","M","L","XL","XXL"] },
  { id: "3", num: "003", name: "DARK CARGO", price: 650, slug: "dark-cargo", sizes: ["XS","S","M","L","XL"] },
  { id: "4", num: "004", name: "NOIR JACKET", price: 1200, slug: "noir-jacket", sizes: ["S","M","L","XL"] },
  { id: "5", num: "005", name: "VOID HOODIE", price: 480, slug: "void-hoodie", sizes: ["XS","S","M","L","XL","XXL"] },
  { id: "6", num: "006", name: "ABYSS PANTS", price: 520, slug: "abyss-pants", sizes: ["XS","S","M","L","XL"] },
]

export default function Home() {
  const { addItem, openCart, items } = useCart()
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [added, setAdded] = useState<string | null>(null)

  const handleAdd = (e: React.MouseEvent, p: typeof featuredProducts[0], size: string) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({ id: p.id, name: `${p.name} / ${size}`, price: p.price, quantity: 1 })
    setAdded(p.id)
    setTimeout(() => setAdded(null), 1500)
  }

  return (
    <>
      <Head>
        <title>VOID VISION</title>
      </Head>

      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        :root { --black: #000; --white: #fff; }
        body { background: var(--black); color: var(--white); font-family: 'IBM Plex Mono', monospace; cursor: crosshair; overflow-x: hidden; }

        nav { position: fixed; top: 0; left: 0; right: 0; z-index: 500; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; padding: 0 2rem; height: 56px; background: rgba(0,0,0,0.85); backdrop-filter: blur(10px); border-bottom: 1px solid rgba(255,255,255,0.1); }
        .nav-left { display: flex; gap: 2rem; }
        .nav-left a { font-size: 0.6rem; letter-spacing: 0.25em; text-transform: uppercase; color: var(--white); text-decoration: none; opacity: 0.5; transition: opacity 0.2s; }
        .nav-left a:hover { opacity: 1; }
        .nav-logo { display: flex; align-items: center; justify-content: center; }
        .nav-right { display: flex; gap: 2rem; justify-content: flex-end; align-items: center; }
        .nav-right a { font-size: 0.6rem; letter-spacing: 0.25em; text-transform: uppercase; color: var(--white); text-decoration: none; opacity: 0.5; transition: opacity 0.2s; }
        .nav-right a:hover { opacity: 1; }
        .cart-btn { background: none; border: none; color: var(--white); font-family: 'IBM Plex Mono', monospace; font-size: 0.6rem; letter-spacing: 0.25em; text-transform: uppercase; cursor: crosshair; opacity: 0.5; transition: opacity 0.2s; }
        .cart-btn:hover { opacity: 1; }

        .hero { height: 100vh; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; }
        .hero-bg { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
        .hero-bg-logo { width: 40vw; max-width: 600px; opacity: 0.06; user-select: none; pointer-events: none; }
        .hero-content { position: relative; z-index: 2; width: 100%; padding: 4rem; display: grid; grid-template-columns: 1fr 1fr; align-items: flex-end; gap: 4rem; margin-top: 56px; }
        .hero-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(5rem, 13vw, 12rem); line-height: 0.85; letter-spacing: 0.01em; }
        .hero-title span { display: block; -webkit-text-stroke: 1px var(--white); color: transparent; }
        .hero-right { display: flex; flex-direction: column; gap: 1.5rem; align-items: flex-start; }
        .hero-tag { font-size: 0.55rem; letter-spacing: 0.4em; text-transform: uppercase; opacity: 0.4; }
        .hero-desc { font-size: 0.65rem; line-height: 2; opacity: 0.4; letter-spacing: 0.05em; max-width: 300px; }
        .hero-cta { display: inline-block; padding: 1rem 2.5rem; background: var(--white); color: var(--black); font-family: 'IBM Plex Mono', monospace; font-size: 0.6rem; letter-spacing: 0.3em; text-transform: uppercase; text-decoration: none; transition: all 0.2s; }
        .hero-cta:hover { background: var(--black); color: var(--white); outline: 1px solid var(--white); }
        .hero-scroll { position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%); font-size: 0.5rem; letter-spacing: 0.3em; text-transform: uppercase; opacity: 0.2; animation: blink 2s ease infinite; }
        @keyframes blink { 0%,100% { opacity: 0.2; } 50% { opacity: 0.6; } }

        .marquee-wrap { overflow: hidden; padding: 1rem 0; background: var(--white); }
        .marquee { display: flex; gap: 3rem; animation: marquee 20s linear infinite; white-space: nowrap; }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee span { font-size: 0.6rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--black); flex-shrink: 0; }
        .marquee-dot { opacity: 0.3; }

        .section-header { display: grid; grid-template-columns: 1fr auto; align-items: center; padding: 2rem 2rem 1.5rem; border-bottom: 1px solid #111; }
        .section-title { font-family: 'Bebas Neue', sans-serif; font-size: 0.8rem; letter-spacing: 0.3em; opacity: 0.4; }
        .section-link { font-size: 0.55rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--white); text-decoration: none; opacity: 0.3; transition: opacity 0.2s; border-bottom: 1px solid currentColor; padding-bottom: 1px; }
        .section-link:hover { opacity: 1; }

        .products-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; padding: 2px; background: #111; }
        .product-card { position: relative; background: var(--black); overflow: hidden; display: block; text-decoration: none; color: var(--white); }
        .product-card-img { aspect-ratio: 3/4; background: #0a0a0a; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; transition: background 0.4s; }
        .product-card:hover .product-card-img { background: #0f0f0f; }
        .product-card-logo { width: 35%; opacity: 0.06; user-select: none; pointer-events: none; }

        /* QUICK ADD cu size selector */
        .quick-add { position: absolute; bottom: 0; left: 0; right: 0; transform: translateY(100%); transition: transform 0.3s ease; z-index: 10; background: rgba(0,0,0,0.95); border-top: 1px solid rgba(255,255,255,0.1); }
        .product-card:hover .quick-add { transform: translateY(0); }
        .size-label { font-size: 0.45rem; letter-spacing: 0.3em; text-transform: uppercase; opacity: 0.4; padding: 0.8rem 1rem 0.4rem; display: block; }
        .size-grid { display: flex; gap: 0; border-top: 1px solid rgba(255,255,255,0.08); }
        .size-option {
          flex: 1;
          padding: 0.7rem 0;
          background: none;
          border: none;
          border-right: 1px solid rgba(255,255,255,0.08);
          color: var(--white);
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.5rem;
          letter-spacing: 0.1em;
          cursor: crosshair;
          opacity: 0.5;
          transition: all 0.15s;
          text-align: center;
        }
        .size-option:last-child { border-right: none; }
        .size-option:hover { background: var(--white); color: var(--black); opacity: 1; }
        .size-option.just-added { background: var(--white); color: var(--black); opacity: 1; }

        .product-card-info { padding: 1rem 1.2rem 1.5rem; }
        .product-card-name { font-family: 'Bebas Neue', sans-serif; font-size: 1.1rem; letter-spacing: 0.08em; margin-bottom: 0.3rem; }
        .product-card-price { font-size: 0.6rem; letter-spacing: 0.1em; opacity: 0.4; }

        .statement { display: grid; grid-template-columns: 1fr 1fr; min-height: 50vh; border-top: 1px solid #111; margin-top: 2px; }
        .statement-left { padding: 5rem 4rem; border-right: 1px solid #111; display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; }
        .statement-logo { width: 100px; margin-bottom: 2rem; }
        .statement-big { font-family: 'Bebas Neue', sans-serif; font-size: clamp(4rem, 8vw, 7rem); line-height: 0.9; letter-spacing: 0.02em; }
        .statement-big span { -webkit-text-stroke: 1px var(--white); color: transparent; display: block; }
        .statement-label { font-size: 0.5rem; letter-spacing: 0.2em; opacity: 0.2; text-transform: uppercase; }
        .statement-right { padding: 5rem 4rem; display: flex; flex-direction: column; justify-content: flex-end; gap: 2rem; }
        .statement-text { font-size: 0.65rem; line-height: 2; opacity: 0.4; letter-spacing: 0.05em; }
        .statement-cta { display: inline-block; padding: 1rem 2rem; border: 1px solid rgba(255,255,255,0.2); color: var(--white); font-family: 'IBM Plex Mono', monospace; font-size: 0.55rem; letter-spacing: 0.3em; text-transform: uppercase; text-decoration: none; width: fit-content; transition: all 0.2s; }
        .statement-cta:hover { background: var(--white); color: var(--black); border-color: var(--white); }

        footer { display: grid; grid-template-columns: 1fr 1fr 1fr; border-top: 1px solid #111; margin-top: 2px; }
        .footer-col { padding: 3rem 4rem; border-right: 1px solid #111; }
        .footer-col:last-child { border-right: none; }
        .footer-logo-img { width: 50px; opacity: 0.5; margin-bottom: 1rem; }
        .footer-tagline { font-size: 0.55rem; letter-spacing: 0.1em; opacity: 0.2; line-height: 1.8; }
        .footer-heading { font-size: 0.5rem; letter-spacing: 0.3em; text-transform: uppercase; opacity: 0.2; margin-bottom: 1.5rem; }
        .footer-links { display: flex; flex-direction: column; gap: 0.8rem; }
        .footer-links a { font-size: 0.6rem; letter-spacing: 0.1em; color: var(--white); text-decoration: none; opacity: 0.4; transition: opacity 0.2s; }
        .footer-links a:hover { opacity: 1; }
        .footer-copy { font-size: 0.5rem; letter-spacing: 0.1em; opacity: 0.15; margin-top: 2rem; }
      `}</style>

      <CartSidebar />

      <nav>
        <div className="nav-left">
          <Link href="/products">Colectie</Link>
          <Link href="/about">About</Link>
        </div>
        <Link href="/" className="nav-logo" style={{ display: "flex", alignItems: "center", gap: "0.8rem", textDecoration: "none", color: "#fff" }}>
  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.2rem", letterSpacing: "0.4em", color: "#fff" }}>VOID VISION</span>
  <img src="/logo.png" alt="VOID VISION" style={{ height: "28px", width: "auto" }} />
</Link>
        <div className="nav-right">
          <Link href="/login">Cont</Link>
          <button className="cart-btn" onClick={openCart}>Cos ({items.length})</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-bg">
          <img src="/logo.png" alt="" className="hero-bg-logo" />
        </div>
        <div className="hero-content">
          <h1 className="hero-title">VOID<br /><span>VISION</span></h1>
          <div className="hero-right">
            <p className="hero-tag">SS 2026 — Colectie Noua</p>
            <p className="hero-desc">Haine pentru cei care refuza sa se conformeze. Design radical. Materiale exceptionale.</p>
            <Link href="/products" className="hero-cta">Exploreaza Colectia</Link>
          </div>
        </div>
        <p className="hero-scroll">↓ Scroll</p>
      </section>

      <div className="marquee-wrap">
        <div className="marquee">
          {Array(8).fill(null).map((_, i) => (
            <span key={i}>VOID VISION <span className="marquee-dot">///</span> SS 2026 <span className="marquee-dot">///</span> BUCURESTI <span className="marquee-dot">///</span> DESIGN RADICAL <span className="marquee-dot">///</span>&nbsp;</span>
          ))}
        </div>
      </div>

      <div className="section-header">
        <p className="section-title">Piese Selecte</p>
        <Link href="/products" className="section-link">Vezi toate</Link>
      </div>

      <div className="products-grid">
        {featuredProducts.map((p) => (
          <Link href={`/products/${p.slug}`} className="product-card" key={p.id}>
            <div className="product-card-img">
              <img src="/logo.png" alt="" className="product-card-logo" />
              <div className="quick-add">
                <span className="size-label">Selecteaza marimea</span>
                <div className="size-grid">
                  {p.sizes.map(size => (
                    <button
                      key={size}
                      className={`size-option ${added === `${p.id}-${size}` ? "just-added" : ""}`}
                      onClick={(e) => {
                        handleAdd(e, p, size)
                        setAdded(`${p.id}-${size}`)
                        setTimeout(() => setAdded(null), 1000)
                      }}
                    >
                      {added === `${p.id}-${size}` ? "✓" : size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="product-card-info">
              <p className="product-card-name">{p.name}</p>
              <p className="product-card-price">{p.price.toLocaleString()} RON</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="statement">
        <div className="statement-left">
          <div>
            <img src="/logo.png" alt="VOID VISION" className="statement-logo" />
            <h2 className="statement-big">WEAR<br /><span>THE</span><br />VOID</h2>
          </div>
          <p className="statement-label">Void Vision — Bucuresti — 2026</p>
        </div>
        <div className="statement-right">
          <p className="statement-text">VOID VISION s-a nascut din refuzul de a urma tendintele. Fiecare piesa este conceputa pentru durabilitate, nu pentru sezon. Nu vindem haine. Vindem o pozitie.</p>
          <Link href="/about" className="statement-cta">Despre Noi</Link>
        </div>
      </div>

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
            <Link href="#">Contact</Link>
          </div>
        </div>
      </footer>
    </>
  )
}
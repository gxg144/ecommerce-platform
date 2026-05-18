// pages/products/[slug].tsx
import Head from "next/head"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/router"
import { useCart } from "@/store/cartStore"

const products = [
  { id: "1", num: "001", name: "SHADOW COAT", price: 890, category: "Outerwear", slug: "shadow-coat", description: "Un palton oversized cu silueta dramatica. Confectionat din lana premium double-face, cu captuseala interioara din matase naturala. Croiala asimetrica la tiv, buzunare ascunse laterale.", sizes: ["XS", "S", "M", "L", "XL"], details: ["100% Lana premium", "Captuseala matase naturala", "Produs in Romania", "Spalare la rece"] },
  { id: "2", num: "002", name: "VOID TEE", price: 290, category: "Tops", slug: "void-tee", description: "Tricou oversized din bumbac organic gros, 280gsm. Guler ribbed, maneci lungi, cusatura vizibila. Modelul definitiv al colectiei — simplu, precis, corect.", sizes: ["XS", "S", "M", "L", "XL", "XXL"], details: ["100% Bumbac organic 280gsm", "Guler ribbed", "Fit oversized", "Spalare 30 grade"] },
  { id: "3", num: "003", name: "DARK CARGO", price: 650, category: "Bottoms", slug: "dark-cargo", description: "Pantaloni cargo cu 6 buzunare functionale. Taietura dreapta, talie medie, glezna ingustata. Material tehnic rezistent la apa, ideal pentru orice anotimp.", sizes: ["XS", "S", "M", "L", "XL"], details: ["Material tehnic 65% Poliester 35% Bumbac", "Rezistent la apa", "6 buzunare", "Produs in Romania"] },
  { id: "4", num: "004", name: "NOIR JACKET", price: 1200, category: "Outerwear", slug: "noir-jacket", description: "Jacheta structurata din nailon ripstop. Guler inalt, fermoar YKK, buzunare cu magnet. Combinatia perfecta intre functionalitate si estetica minimalista.", sizes: ["S", "M", "L", "XL"], details: ["100% Nailon Ripstop", "Fermoar YKK", "Rezistenta la vant", "Produs in Romania"] },
  { id: "5", num: "005", name: "VOID HOODIE", price: 480, category: "Tops", slug: "void-hoodie", description: "Hanorac din fleece gros 420gsm. Buzunar kangaroo, snururi din bumbac, mansete ribbed. Greutatea si textura il fac inconfundabil.", sizes: ["XS", "S", "M", "L", "XL", "XXL"], details: ["100% Bumbac fleece 420gsm", "Buzunar kangaroo", "Fit oversized", "Spalare 30 grade"] },
  { id: "6", num: "006", name: "ABYSS PANTS", price: 520, category: "Bottoms", slug: "abyss-pants", description: "Pantaloni wide-leg cu talie elastica si siret interior. Material dublu-tesut, cad impecabil. Intre sport si formal.", sizes: ["XS", "S", "M", "L", "XL"], details: ["95% Bumbac 5% Elastan", "Talie elastica", "Fit wide-leg", "Spalare 30 grade"] },
  { id: "7", num: "007", name: "ECLIPSE VEST", price: 380, category: "Outerwear", slug: "eclipse-vest", description: "Vesta tehnica fara maneci cu umplutura sintetica. Usoara, calduroasa, versatila. Portabil singura sau stratificat.", sizes: ["S", "M", "L", "XL"], details: ["Shell: 100% Nailon", "Umplutura: 100% Poliester", "Fermoar YKK", "Produs in Romania"] },
  { id: "8", num: "008", name: "DARK LS TEE", price: 320, category: "Tops", slug: "dark-ls-tee", description: "Tricou cu maneca lunga din bumbac organic 240gsm. Guler rotund, fit usor oversized. Piesa de baza a oricarei tinute void.", sizes: ["XS", "S", "M", "L", "XL", "XXL"], details: ["100% Bumbac organic 240gsm", "Fit usor oversized", "Guler ribbed", "Spalare 30 grade"] },
  { id: "9", num: "009", name: "VOID SHORTS", price: 280, category: "Bottoms", slug: "void-shorts", description: "Pantaloni scurti din bumbac french terry. Lungime midi, talie elastica cu siret, buzunare laterale adanci.", sizes: ["XS", "S", "M", "L", "XL"], details: ["100% Bumbac French Terry", "Lungime midi", "Talie elastica", "Spalare 30 grade"] },
]

export default function ProductPage() {
  const router = useRouter()
  const { slug } = router.query
  const { addItem, items } = useCart()
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [added, setAdded] = useState(false)
  const [sizeError, setSizeError] = useState(false)

  const product = products.find(p => p.slug === slug)

  const handleAdd = () => {
    if (!selectedSize) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 2000)
      return
    }
    addItem({ id: product!.id, name: `${product!.name} / ${selectedSize}`, price: product!.price, quantity: 1 })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (!product) {
    return (
      <div style={{ background: "#000", color: "#fff", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace" }}>
        <div style={{ textAlign: "center" }}>
          <p style={{ fontSize: "0.6rem", letterSpacing: "0.3em", opacity: 0.3, marginBottom: "1rem" }}>404</p>
          <p style={{ fontFamily: "sans-serif", fontSize: "3rem", letterSpacing: "0.1em" }}>PRODUS NEGASIT</p>
          <Link href="/products" style={{ display: "inline-block", marginTop: "2rem", color: "#fff", fontSize: "0.6rem", letterSpacing: "0.2em" }}>Inapoi la Colectie</Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>{product.name} — VOID VISION</title>
      </Head>

      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        :root { --black: #000; --white: #fff; --gray: #111; }
        body {
          background: var(--black);
          color: var(--white);
          font-family: 'IBM Plex Mono', monospace;
          cursor: crosshair;
        }
        nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          padding: 0 2rem;
          height: 56px;
          border-bottom: 1px solid var(--white);
          background: var(--black);
        }
        .nav-left { display: flex; gap: 2rem; }
        .nav-left a, .nav-right a {
          font-size: 0.6rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--white);
          text-decoration: none;
          opacity: 0.5;
          transition: opacity 0.2s;
        }
        .nav-left a:hover, .nav-right a:hover { opacity: 1; }
        .nav-logo {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.4rem;
          letter-spacing: 0.4em;
          color: var(--white);
          text-decoration: none;
          text-align: center;
        }
        .nav-right { display: flex; gap: 2rem; justify-content: flex-end; }

        .breadcrumb {
          margin-top: 56px;
          padding: 1rem 4rem;
          border-bottom: 1px solid var(--white);
          display: flex;
          gap: 1rem;
          align-items: center;
          font-size: 0.5rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          opacity: 0.3;
        }
        .breadcrumb a { color: var(--white); text-decoration: none; transition: opacity 0.2s; }
        .breadcrumb a:hover { opacity: 0.8; }
        .breadcrumb span { opacity: 0.5; }

        .product-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: calc(100vh - 113px);
        }

        /* IMAGE SIDE */
        .product-img {
          border-right: 1px solid var(--white);
          background: var(--gray);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 15rem;
          color: rgba(255,255,255,0.04);
          position: sticky;
          top: 56px;
          height: calc(100vh - 56px);
          overflow: hidden;
        }
        .product-img::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #0a0a0a 0%, #111 100%);
        }
        .product-img-letter {
          position: relative;
          z-index: 1;
        }
        .product-num-overlay {
          position: absolute;
          top: 2rem;
          left: 2rem;
          font-size: 0.5rem;
          letter-spacing: 0.3em;
          opacity: 0.2;
          z-index: 2;
        }
        .product-cat-overlay {
          position: absolute;
          bottom: 2rem;
          right: 2rem;
          font-size: 0.5rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          opacity: 0.2;
          z-index: 2;
        }

        /* INFO SIDE */
        .product-info {
          padding: 4rem;
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }
        .product-header {}
        .product-category {
          font-size: 0.5rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          opacity: 0.3;
          margin-bottom: 1rem;
        }
        .product-name {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(3rem, 6vw, 5rem);
          letter-spacing: 0.03em;
          line-height: 0.9;
          margin-bottom: 1.5rem;
        }
        .product-price {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2.5rem;
          letter-spacing: 0.05em;
        }

        .divider { height: 1px; background: rgba(255,255,255,0.1); }

        .product-desc {
          font-size: 0.65rem;
          line-height: 2;
          opacity: 0.5;
          letter-spacing: 0.05em;
        }

        /* SIZES */
        .sizes-label {
          font-size: 0.5rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          opacity: 0.3;
          margin-bottom: 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .size-error { color: var(--white); opacity: 0.8; animation: shake 0.3s ease; }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .sizes-grid { display: flex; gap: 0; flex-wrap: wrap; }
        .size-btn {
          padding: 0.8rem 1.2rem;
          background: none;
          border: 1px solid rgba(255,255,255,0.15);
          border-right: none;
          color: var(--white);
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          cursor: crosshair;
          opacity: 0.4;
          transition: all 0.2s;
        }
        .size-btn:last-child { border-right: 1px solid rgba(255,255,255,0.15); }
        .size-btn:hover { opacity: 0.8; background: rgba(255,255,255,0.05); }
        .size-btn.selected { background: var(--white); color: var(--black); opacity: 1; border-color: var(--white); }

        /* ADD BTN */
        .add-btn {
          display: block;
          width: 100%;
          padding: 1.4rem;
          background: var(--white);
          color: var(--black);
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          border: none;
          cursor: crosshair;
          transition: all 0.2s;
        }
        .add-btn:hover { background: var(--black); color: var(--white); outline: 1px solid var(--white); }
        .add-btn.added { background: var(--black); color: var(--white); outline: 1px solid var(--white); }
        .add-btn.error { outline: 1px solid var(--white); background: var(--black); color: var(--white); }

        /* DETAILS */
        .details-label {
          font-size: 0.5rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          opacity: 0.3;
          margin-bottom: 1rem;
        }
        .details-list { display: flex; flex-direction: column; gap: 0.8rem; }
        .detail-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 0.6rem;
          letter-spacing: 0.05em;
          opacity: 0.4;
        }
        .detail-item::before {
          content: '—';
          opacity: 0.4;
          flex-shrink: 0;
        }

        /* RELATED */
        .related { border-top: 1px solid var(--white); }
        .related-header {
          padding: 2rem 4rem;
          border-bottom: 1px solid var(--white);
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
        }
        .related-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2rem;
          letter-spacing: 0.05em;
        }
        .related-link {
          font-size: 0.55rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--white);
          text-decoration: none;
          opacity: 0.3;
          border-bottom: 1px solid currentColor;
          padding-bottom: 2px;
          transition: opacity 0.2s;
        }
        .related-link:hover { opacity: 1; }
        .related-grid { display: grid; grid-template-columns: repeat(3, 1fr); }
        .related-card {
          border-right: 1px solid var(--white);
          overflow: hidden;
        }
        .related-card:last-child { border-right: none; }
        .related-img {
          aspect-ratio: 3/4;
          background: var(--gray);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 5rem;
          color: rgba(255,255,255,0.04);
          border-bottom: 1px solid var(--white);
          transition: background 0.4s;
        }
        .related-card:hover .related-img { background: #0a0a0a; }
        .related-info { padding: 1.5rem; }
        .related-name {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.2rem;
          letter-spacing: 0.08em;
          margin-bottom: 0.3rem;
          text-decoration: none;
          color: var(--white);
          display: block;
        }
        .related-price { font-size: 0.6rem; letter-spacing: 0.1em; opacity: 0.4; }
      `}</style>

      <nav>
        <div className="nav-left">
          <Link href="/products">Colectie</Link>
          <Link href="/about">About</Link>
        </div>
        <Link href="/" className="nav-logo">VOID VISION</Link>
        <div className="nav-right">
          <Link href="/login">Cont</Link>
          <Link href="/cart">Cos ({items.length})</Link>
        </div>
      </nav>

      <div className="breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/products">Colectie</Link>
        <span>/</span>
        <span style={{ opacity: 1 }}>{product.name}</span>
      </div>

      <div className="product-layout">
        {/* IMAGE */}
        <div className="product-img">
          <p className="product-num-overlay">{product.num}</p>
          <span className="product-img-letter">{product.name[0]}</span>
          <p className="product-cat-overlay">{product.category}</p>
        </div>

        {/* INFO */}
        <div className="product-info">
          <div className="product-header">
            <p className="product-category">{product.category}</p>
            <h1 className="product-name">{product.name}</h1>
            <p className="product-price">{product.price.toLocaleString()} RON</p>
          </div>

          <div className="divider" />

          <p className="product-desc">{product.description}</p>

          <div className="divider" />

          {/* SIZES */}
          <div>
            <div className="sizes-label">
              <span>Selecteaza Marimea</span>
              {sizeError && <span className="size-error">Alege o marime!</span>}
            </div>
            <div className="sizes-grid">
              {product.sizes.map(size => (
                <button
                  key={size}
                  className={`size-btn ${selectedSize === size ? "selected" : ""}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* ADD TO CART */}
          <button
            className={`add-btn ${added ? "added" : ""} ${sizeError ? "error" : ""}`}
            onClick={handleAdd}
          >
            {added ? `✓ Adaugat in cos (${selectedSize})` : sizeError ? "Alege o marime mai intai" : "+ Adauga in cos"}
          </button>

          <div className="divider" />

          {/* DETAILS */}
          <div>
            <p className="details-label">Detalii Produs</p>
            <div className="details-list">
              {product.details.map(d => (
                <p key={d} className="detail-item">{d}</p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RELATED */}
      <div className="related">
        <div className="related-header">
          <p className="related-title">VEZI SI</p>
          <Link href="/products" className="related-link">Toata Colectia</Link>
        </div>
        <div className="related-grid">
          {products
            .filter(p => p.id !== product.id && p.category === product.category)
            .slice(0, 3)
            .map(p => (
              <div className="related-card" key={p.id}>
                <div className="related-img">{p.name[0]}</div>
                <div className="related-info">
                  <Link href={`/products/${p.slug}`} className="related-name">{p.name}</Link>
                  <p className="related-price">{p.price.toLocaleString()} RON</p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </>
  )
}
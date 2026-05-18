// pages/products/index.tsx
import Head from "next/head"
import Link from "next/link"
import { useState } from "react"
import { useCart } from "@/store/cartStore"
import Nav from "@/components/Nav"
import CartSidebar from "@/components/CartSidebar"

const products = [
  { id: "1", num: "001", name: "SHADOW COAT", price: 890, category: "Outerwear", slug: "shadow-coat", sizes: ["XS","S","M","L","XL"] },
  { id: "2", num: "002", name: "VOID TEE", price: 290, category: "Tops", slug: "void-tee", sizes: ["XS","S","M","L","XL","XXL"] },
  { id: "3", num: "003", name: "DARK CARGO", price: 650, category: "Bottoms", slug: "dark-cargo", sizes: ["XS","S","M","L","XL"] },
  { id: "4", num: "004", name: "NOIR JACKET", price: 1200, category: "Outerwear", slug: "noir-jacket", sizes: ["S","M","L","XL"] },
  { id: "5", num: "005", name: "VOID HOODIE", price: 480, category: "Tops", slug: "void-hoodie", sizes: ["XS","S","M","L","XL","XXL"] },
  { id: "6", num: "006", name: "ABYSS PANTS", price: 520, category: "Bottoms", slug: "abyss-pants", sizes: ["XS","S","M","L","XL"] },
  { id: "7", num: "007", name: "ECLIPSE VEST", price: 380, category: "Outerwear", slug: "eclipse-vest", sizes: ["S","M","L","XL"] },
  { id: "8", num: "008", name: "DARK LS TEE", price: 320, category: "Tops", slug: "dark-ls-tee", sizes: ["XS","S","M","L","XL","XXL"] },
  { id: "9", num: "009", name: "VOID SHORTS", price: 280, category: "Bottoms", slug: "void-shorts", sizes: ["XS","S","M","L","XL"] },
]

const categories = ["TOATE", "OUTERWEAR", "TOPS", "BOTTOMS"]

export default function ProductsPage() {
  const [active, setActive] = useState("TOATE")
  const [sort, setSort] = useState("default")
  const [added, setAdded] = useState<string | null>(null)
  const { addItem } = useCart()

  const filtered = products
    .filter(p => active === "TOATE" || p.category.toUpperCase() === active)
    .sort((a, b) => {
      if (sort === "asc") return a.price - b.price
      if (sort === "desc") return b.price - a.price
      return 0
    })

  const handleAdd = (e: React.MouseEvent, p: typeof products[0], size: string) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({ id: p.id, name: `${p.name} / ${size}`, price: p.price, quantity: 1 })
    setAdded(`${p.id}-${size}`)
    setTimeout(() => setAdded(null), 1000)
  }

  return (
    <>
      <Head><title>Colectie — VOID VISION</title></Head>
      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        :root { --black: #000; --white: #fff; }
        body { background: var(--black); color: var(--white); font-family: 'IBM Plex Mono', monospace; cursor: crosshair; }
        .page-header { margin-top: 56px; padding: 3rem 2rem 2rem; border-bottom: 1px solid #111; }
        .page-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(3rem, 8vw, 6rem); letter-spacing: 0.02em; line-height: 0.9; }
        .page-title span { -webkit-text-stroke: 1px var(--white); color: transparent; }
        .controls { display: grid; grid-template-columns: 1fr auto; align-items: center; border-bottom: 1px solid #111; }
        .filter-tabs { display: flex; }
        .filter-tab { padding: 1rem 1.5rem; font-family: 'IBM Plex Mono', monospace; font-size: 0.55rem; letter-spacing: 0.2em; text-transform: uppercase; background: none; color: var(--white); border: none; border-right: 1px solid #111; cursor: crosshair; opacity: 0.3; transition: all 0.2s; }
        .filter-tab:hover { opacity: 0.7; }
        .filter-tab.active { background: var(--white); color: var(--black); opacity: 1; }
        .sort-wrap { padding: 1rem 1.5rem; border-left: 1px solid #111; }
        .sort-select { background: none; border: none; color: var(--white); font-family: 'IBM Plex Mono', monospace; font-size: 0.55rem; letter-spacing: 0.1em; cursor: crosshair; outline: none; opacity: 0.3; }
        .sort-select option { background: var(--black); }
        .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; padding: 2px; background: #111; }
        .card { position: relative; background: var(--black); overflow: hidden; display: block; text-decoration: none; color: var(--white); }
        .card-img { aspect-ratio: 3/4; background: #0a0a0a; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; transition: background 0.4s; }
        .card:hover .card-img { background: #0f0f0f; }
        .card-logo { width: 35%; opacity: 0.06; user-select: none; pointer-events: none; }
        .quick-add { position: absolute; bottom: 0; left: 0; right: 0; transform: translateY(100%); transition: transform 0.3s ease; z-index: 10; background: rgba(0,0,0,0.95); border-top: 1px solid rgba(255,255,255,0.1); }
        .card:hover .quick-add { transform: translateY(0); }
        .size-label { font-size: 0.45rem; letter-spacing: 0.3em; text-transform: uppercase; opacity: 0.4; padding: 0.8rem 1rem 0.4rem; display: block; }
        .size-grid { display: flex; border-top: 1px solid rgba(255,255,255,0.08); }
        .size-option { flex: 1; padding: 0.7rem 0; background: none; border: none; border-right: 1px solid rgba(255,255,255,0.08); color: var(--white); font-family: 'IBM Plex Mono', monospace; font-size: 0.5rem; letter-spacing: 0.1em; cursor: crosshair; opacity: 0.5; transition: all 0.15s; text-align: center; }
        .size-option:last-child { border-right: none; }
        .size-option:hover { background: var(--white); color: var(--black); opacity: 1; }
        .size-option.just-added { background: var(--white); color: var(--black); opacity: 1; }
        .card-info { padding: 1rem 1.2rem 1.5rem; }
        .card-num { font-size: 0.45rem; letter-spacing: 0.2em; opacity: 0.2; margin-bottom: 0.4rem; }
        .card-name { font-family: 'Bebas Neue', sans-serif; font-size: 1.1rem; letter-spacing: 0.08em; margin-bottom: 0.3rem; }
        .card-price { font-size: 0.6rem; letter-spacing: 0.1em; opacity: 0.4; }
        .empty { grid-column: 1/-1; padding: 8rem; text-align: center; font-family: 'Bebas Neue', sans-serif; font-size: 3rem; opacity: 0.1; letter-spacing: 0.2em; }
      `}</style>

      <CartSidebar />
      <Nav />

      <div className="page-header">
        <h1 className="page-title">COL<span>EC</span>TIE</h1>
      </div>

      <div className="controls">
        <div className="filter-tabs">
          {categories.map(cat => (
            <button key={cat} className={`filter-tab ${active === cat ? "active" : ""}`} onClick={() => setActive(cat)}>
              {cat}
            </button>
          ))}
        </div>
        <div className="sort-wrap">
          <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="default">Sorteaza</option>
            <option value="asc">Pret &uarr;</option>
            <option value="desc">Pret &darr;</option>
          </select>
        </div>
      </div>

      <div className="grid">
        {filtered.length === 0 ? (
          <div className="empty">NICIUN PRODUS</div>
        ) : filtered.map(p => (
          <Link href={`/products/${p.slug}`} className="card" key={p.id}>
            <div className="card-img">
              <img src="/logo.png" alt="" className="card-logo" />
              <div className="quick-add">
                <span className="size-label">Selecteaza marimea</span>
                <div className="size-grid">
                  {p.sizes.map(size => (
                    <button
                      key={size}
                      className={`size-option ${added === `${p.id}-${size}` ? "just-added" : ""}`}
                      onClick={(e) => handleAdd(e, p, size)}
                    >
                      {added === `${p.id}-${size}` ? "✓" : size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="card-info">
              <p className="card-num">{p.num}</p>
              <p className="card-name">{p.name}</p>
              <p className="card-price">{p.price.toLocaleString()} RON</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
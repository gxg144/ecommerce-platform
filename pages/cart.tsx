// pages/cart.tsx
import Head from "next/head"
import Link from "next/link"
import { useState } from "react"
import { useCart } from "@/store/cartStore"
import Nav from "@/components/Nav"
import CartSidebar from "@/components/CartSidebar"

export default function CartPage() {
  const { items, removeItem } = useCart()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const total = items.reduce((sum: number, item: any) => sum + item.price * (item.quantity ?? 1), 0)

  const handleCheckout = async () => {
    if (items.length === 0) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        setError("Eroare la checkout. Incearca din nou.")
      }
    } catch (err) {
      setError("Eroare de retea. Incearca din nou.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head><title>Cos — VOID VISION</title></Head>
      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        :root { --black: #000; --white: #fff; --gray: #111; }
        body { background: var(--black); color: var(--white); font-family: 'IBM Plex Mono', monospace; cursor: crosshair; min-height: 100vh; }
        .page-header { margin-top: 56px; padding: 4rem; border-bottom: 1px solid var(--white); display: grid; grid-template-columns: 1fr auto; align-items: end; }
        .page-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(4rem, 10vw, 8rem); letter-spacing: 0.02em; line-height: 0.9; }
        .page-title span { -webkit-text-stroke: 1px var(--white); color: transparent; }
        .item-count { font-size: 0.55rem; letter-spacing: 0.2em; opacity: 0.3; text-transform: uppercase; }
        .empty { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 60vh; gap: 2rem; border-bottom: 1px solid var(--white); }
        .empty-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(3rem, 8vw, 7rem); letter-spacing: 0.1em; opacity: 0.06; }
        .empty-text { font-size: 0.6rem; letter-spacing: 0.2em; opacity: 0.3; text-transform: uppercase; }
        .empty-link { display: inline-block; padding: 1rem 3rem; border: 1px solid var(--white); color: var(--white); text-decoration: none; font-size: 0.55rem; letter-spacing: 0.3em; text-transform: uppercase; transition: all 0.2s; opacity: 0.6; }
        .empty-link:hover { background: var(--white); color: var(--black); opacity: 1; }
        .cart-layout { display: grid; grid-template-columns: 1fr 400px; min-height: 60vh; }
        .cart-items { border-right: 1px solid var(--white); }
        .cart-item { display: grid; grid-template-columns: 100px 1fr auto; border-bottom: 1px solid var(--white); }
        .item-img { background: var(--gray); border-right: 1px solid var(--white); display: flex; align-items: center; justify-content: center; font-family: 'Bebas Neue', sans-serif; font-size: 2.5rem; color: rgba(255,255,255,0.05); aspect-ratio: 1; }
        .item-info { padding: 2rem; }
        .item-num { font-size: 0.5rem; letter-spacing: 0.2em; opacity: 0.2; margin-bottom: 0.5rem; }
        .item-name { font-family: 'Bebas Neue', sans-serif; font-size: 1.5rem; letter-spacing: 0.08em; margin-bottom: 0.5rem; }
        .item-price { font-size: 0.6rem; letter-spacing: 0.1em; opacity: 0.5; }
        .item-qty { font-size: 0.5rem; letter-spacing: 0.1em; opacity: 0.3; margin-top: 0.3rem; }
        .item-remove-wrap { display: flex; align-items: flex-start; padding: 2rem; border-left: 1px solid var(--white); }
        .item-remove { background: none; border: none; color: var(--white); font-family: 'IBM Plex Mono', monospace; font-size: 0.5rem; letter-spacing: 0.2em; text-transform: uppercase; cursor: crosshair; opacity: 0.2; transition: opacity 0.2s; }
        .item-remove:hover { opacity: 1; }
        .summary { padding: 3rem; position: sticky; top: 56px; height: fit-content; }
        .summary-title { font-family: 'Bebas Neue', sans-serif; font-size: 1.8rem; letter-spacing: 0.1em; margin-bottom: 2rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--white); }
        .summary-row { display: flex; justify-content: space-between; font-size: 0.55rem; letter-spacing: 0.1em; opacity: 0.4; margin-bottom: 1rem; text-transform: uppercase; }
        .summary-total { display: flex; justify-content: space-between; font-family: 'Bebas Neue', sans-serif; font-size: 2rem; letter-spacing: 0.05em; margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--white); }
        .checkout-btn { display: block; width: 100%; margin-top: 2rem; padding: 1.2rem; background: var(--white); color: var(--black); font-family: 'IBM Plex Mono', monospace; font-size: 0.6rem; letter-spacing: 0.3em; text-transform: uppercase; border: none; cursor: crosshair; transition: all 0.2s; }
        .checkout-btn:hover:not(:disabled) { background: var(--black); color: var(--white); outline: 1px solid var(--white); }
        .checkout-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .error-msg { margin-top: 1rem; font-size: 0.55rem; letter-spacing: 0.1em; color: var(--white); opacity: 0.6; text-align: center; border: 1px solid rgba(255,255,255,0.2); padding: 0.8rem; }
        .continue-link { display: block; text-align: center; margin-top: 1.5rem; font-size: 0.5rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--white); text-decoration: none; opacity: 0.2; transition: opacity 0.2s; }
        .continue-link:hover { opacity: 0.6; }
        .stripe-note { margin-top: 1rem; font-size: 0.5rem; letter-spacing: 0.1em; opacity: 0.2; text-align: center; text-transform: uppercase; }
      `}</style>

      <CartSidebar />
      <Nav />

      <div className="page-header">
        <h1 className="page-title">CO<span>SUL</span><br />TAU</h1>
        <p className="item-count">{items.length} piese</p>
      </div>

      {items.length === 0 ? (
        <div className="empty">
          <p className="empty-title">GOL</p>
          <p className="empty-text">Nu ai adaugat niciun produs</p>
          <Link href="/products" className="empty-link">Inapoi la Colectie</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item: any, i: number) => (
              <div className="cart-item" key={item.id}>
                <div className="item-img">{item.name?.[0]}</div>
                <div className="item-info">
                  <p className="item-num">{String(i + 1).padStart(3, "0")}</p>
                  <p className="item-name">{item.name}</p>
                  <p className="item-price">{item.price?.toLocaleString()} RON</p>
                  <p className="item-qty">Cantitate: {item.quantity ?? 1}</p>
                </div>
                <div className="item-remove-wrap">
                  <button className="item-remove" onClick={() => removeItem(item.id)}>Elimina</button>
                </div>
              </div>
            ))}
          </div>
          <div className="summary">
            <p className="summary-title">SUMAR</p>
            <div className="summary-row"><span>Subtotal ({items.length} piese)</span><span>{total.toLocaleString()} RON</span></div>
            <div className="summary-row"><span>Livrare</span><span>La checkout</span></div>
            <div className="summary-total"><span>TOTAL</span><span>{total.toLocaleString()} RON</span></div>
            <button className={`checkout-btn ${loading ? "loading" : ""}`} onClick={handleCheckout} disabled={loading}>
              {loading ? "Se proceseaza..." : "Finalizeaza Comanda"}
            </button>
            {error && <p className="error-msg">{error}</p>}
            <p className="stripe-note">Plata securizata prin Stripe</p>
            <Link href="/products" className="continue-link">Continua Cumparaturile</Link>
          </div>
        </div>
      )}
    </>
  )
}
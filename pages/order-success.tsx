// pages/order-success.tsx
import Head from "next/head"
import Link from "next/link"
import { useEffect } from "react"
import { useCart } from "@/store/cartStore"
import Nav from "@/components/Nav"
import CartSidebar from "@/components/CartSidebar"

export default function OrderSuccess() {
  const { clearCart } = useCart()

  useEffect(() => {
    clearCart()
  }, [])

  return (
    <>
      <Head><title>Comanda Confirmata — VOID VISION</title></Head>
      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        :root { --black: #000; --white: #fff; }
        body { background: var(--black); color: var(--white); font-family: 'IBM Plex Mono', monospace; cursor: crosshair; min-height: 100vh; }
        .page { margin-top: 56px; min-height: calc(100vh - 56px); display: grid; grid-template-columns: 1fr 1fr; border-bottom: 1px solid var(--white); }
        .left { border-right: 1px solid var(--white); padding: 6rem 4rem; display: flex; flex-direction: column; justify-content: space-between; }
        .check { font-family: 'Bebas Neue', sans-serif; font-size: 8rem; line-height: 1; margin-bottom: 2rem; }
        .title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(3rem, 7vw, 6rem); line-height: 0.9; letter-spacing: 0.02em; margin-bottom: 2rem; }
        .title span { -webkit-text-stroke: 1px var(--white); color: transparent; }
        .subtitle { font-size: 0.65rem; line-height: 2; opacity: 0.4; letter-spacing: 0.05em; max-width: 340px; }
        .bottom-label { font-size: 0.5rem; letter-spacing: 0.3em; opacity: 0.2; text-transform: uppercase; }
        .right { padding: 6rem 4rem; display: flex; flex-direction: column; justify-content: center; gap: 2rem; }
        .info-block { border-top: 1px solid rgba(255,255,255,0.1); padding-top: 2rem; }
        .info-label { font-size: 0.5rem; letter-spacing: 0.3em; text-transform: uppercase; opacity: 0.3; margin-bottom: 0.8rem; }
        .info-text { font-size: 0.65rem; line-height: 1.8; letter-spacing: 0.05em; opacity: 0.6; }
        .actions { display: flex; flex-direction: column; gap: 1rem; margin-top: 2rem; }
        .btn-primary { display: block; padding: 1.2rem 2rem; background: var(--white); color: var(--black); font-family: 'IBM Plex Mono', monospace; font-size: 0.6rem; letter-spacing: 0.3em; text-transform: uppercase; text-decoration: none; text-align: center; transition: all 0.2s; }
        .btn-primary:hover { background: var(--black); color: var(--white); outline: 1px solid var(--white); }
        .btn-secondary { display: block; padding: 1.2rem 2rem; background: none; border: 1px solid rgba(255,255,255,0.2); color: var(--white); font-family: 'IBM Plex Mono', monospace; font-size: 0.6rem; letter-spacing: 0.3em; text-transform: uppercase; text-decoration: none; text-align: center; opacity: 0.5; transition: all 0.2s; }
        .btn-secondary:hover { opacity: 1; border-color: var(--white); }
      `}</style>

      <CartSidebar />
      <Nav />

      <div className="page">
        <div className="left">
          <div>
            <p className="check">✓</p>
            <h1 className="title">COMANDA<br /><span>CONFIR</span><br />MATA</h1>
            <p className="subtitle">Multumim pentru comanda ta. Ai primit un email de confirmare cu detaliile comenzii si informatii de livrare.</p>
          </div>
          <p className="bottom-label">Void Vision — Bucuresti — 2026</p>
        </div>
        <div className="right">
          <div className="info-block">
            <p className="info-label">Ce urmeaza</p>
            <p className="info-text">Vei primi un email cu numarul de tracking in 24-48h dupa ce comanda este procesata si pregatita pentru livrare.</p>
          </div>
          <div className="info-block">
            <p className="info-label">Livrare</p>
            <p className="info-text">Livrare standard: 3-5 zile lucratoare.<br />Livrare expres: 1-2 zile lucratoare.</p>
          </div>
          <div className="info-block">
            <p className="info-label">Intrebari</p>
            <p className="info-text">Pentru orice intrebare despre comanda ta, contacteaza-ne la contact@voidvision.ro</p>
          </div>
          <div className="actions">
            <Link href="/products" className="btn-primary">Continua Cumparaturile</Link>
            <Link href="/" className="btn-secondary">Inapoi la Homepage</Link>
          </div>
        </div>
      </div>
    </>
  )
}
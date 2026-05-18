// components/Nav.tsx
import Link from "next/link"
import { useCart } from "@/store/cartStore"

export default function Nav() {
  const { items, openCart } = useCart()

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 500,
      display: "grid", gridTemplateColumns: "1fr auto 1fr",
      alignItems: "center", padding: "0 2rem", height: "56px",
      background: "rgba(0,0,0,0.85)", backdropFilter: "blur(10px)",
      borderBottom: "1px solid rgba(255,255,255,0.1)",
      fontFamily: "'IBM Plex Mono', monospace",
    }}>
      {/* LEFT */}
      <div style={{ display: "flex", gap: "2rem" }}>
        <Link href="/products" style={linkStyle}>Colectie</Link>
        <Link href="/about" style={linkStyle}>About</Link>
      </div>

      {/* CENTER — logo + text */}
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.8rem", textDecoration: "none", color: "#fff" }}>
        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.2rem", letterSpacing: "0.4em", color: "#fff" }}>
          VOID VISION
        </span>
        <img src="/logo.png" alt="VOID VISION" style={{ height: "28px", width: "auto" }} />
      </Link>

      {/* RIGHT */}
      <div style={{ display: "flex", gap: "2rem", justifyContent: "flex-end", alignItems: "center" }}>
        <Link href="/login" style={linkStyle}>Cont</Link>
        <button onClick={openCart} style={{ ...linkStyle, background: "none", border: "none", cursor: "crosshair" }}>
          Cos ({items.length})
        </button>
      </div>
    </nav>
  )
}

const linkStyle: React.CSSProperties = {
  fontSize: "0.6rem",
  letterSpacing: "0.25em",
  textTransform: "uppercase",
  color: "#fff",
  textDecoration: "none",
  opacity: 0.5,
  transition: "opacity 0.2s",
  fontFamily: "'IBM Plex Mono', monospace",
}
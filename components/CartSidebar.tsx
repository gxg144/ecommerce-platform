// components/CartSidebar.tsx
import { useCart } from "@/store/cartStore"
import { useEffect, useState } from "react"

export default function CartSidebar() {
  const { items, isOpen, closeCart, removeItem } = useCart()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const total = items.reduce((sum, item: any) => sum + item.price * (item.quantity ?? 1), 0)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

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
        setError(data.error || "Eroare la checkout")
      }
    } catch (err) {
      setError("Eroare de retea. Incearca din nou.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className={`cart-overlay ${isOpen ? "open" : ""}`} onClick={closeCart} />

      <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
        <div className="cart-sidebar-header">
          <div>
            <span className="cart-sidebar-title">COS</span>
            <span className="cart-count">({items.length})</span>
          </div>
          <button className="cart-close" onClick={closeCart}>Inchide ✕</button>
        </div>

        <div className="cart-sidebar-items">
          {items.length === 0 ? (
            <div className="cart-sidebar-empty">
              <p className="cart-sidebar-empty-title">GOL</p>
              <p className="cart-sidebar-empty-text">Cosul tau e gol</p>
            </div>
          ) : (
            items.map((item: any, i: number) => (
              <div className="cart-sidebar-item" key={`${item.id}-${i}`}>
                <div className="cart-sidebar-item-img">{item.name?.[0]}</div>
                <div>
                  <p className="cart-sidebar-item-name">{item.name}</p>
                  <p className="cart-sidebar-item-price">{item.price?.toLocaleString()} RON</p>
                </div>
                <button className="cart-sidebar-item-remove" onClick={() => removeItem(item.id)}>✕</button>
              </div>
            ))
          )}
        </div>

        <div className="cart-sidebar-footer">
          <div className="cart-sidebar-total">
            <span className="cart-sidebar-total-label">Total</span>
            <span className="cart-sidebar-total-amount">{total.toLocaleString()} RON</span>
          </div>
          {error && <p className="cart-error">{error}</p>}
          <button
            className="cart-sidebar-checkout"
            onClick={handleCheckout}
            disabled={loading || items.length === 0}
          >
            {loading ? "Se proceseaza..." : "Finalizeaza Comanda →"}
          </button>
          <button className="cart-sidebar-continue" onClick={closeCart}>
            Continua Cumparaturile
          </button>
        </div>
      </div>
    </>
  )
}
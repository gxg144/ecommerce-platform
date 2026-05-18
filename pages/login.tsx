// pages/login.tsx
import Head from "next/head"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/router"

export default function LoginPage() {
  const router = useRouter()
  const [mode, setMode] = useState<"login" | "register">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register"
      const body = mode === "login" ? { email, password } : { email, password, name }
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      const data = await res.json()
      if (!res.ok) { setError(data.error || "Ceva a mers gresit"); return }
      router.push("/")
    } catch (err) {
      setError("Eroare de retea. Incearca din nou.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head><title>{mode === "login" ? "Autentificare" : "Inregistrare"} — VOID VISION</title></Head>
      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        :root { --black: #000; --white: #fff; }
        body { background: var(--black); color: var(--white); font-family: 'IBM Plex Mono', monospace; cursor: crosshair; min-height: 100vh; }
        .page { min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; }
        .left { border-right: 1px solid var(--white); display: flex; flex-direction: column; justify-content: space-between; padding: 3rem 4rem; position: relative; overflow: hidden; }
        .left-logo { display: flex; align-items: center; gap: 0.8rem; text-decoration: none; color: var(--white); }
        .left-logo-text { font-family: 'Bebas Neue', sans-serif; font-size: 1.2rem; letter-spacing: 0.4em; color: var(--white); }
        .left-center { flex: 1; display: flex; flex-direction: column; justify-content: center; }
        .left-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(5rem, 11vw, 10rem); line-height: 0.88; letter-spacing: 0.01em; margin-bottom: 3rem; }
        .left-title span { display: block; -webkit-text-stroke: 1px var(--white); color: transparent; }
        .left-desc { font-size: 0.6rem; letter-spacing: 0.1em; line-height: 2; opacity: 0.3; max-width: 300px; }
        .left-bottom { font-size: 0.5rem; letter-spacing: 0.2em; opacity: 0.2; text-transform: uppercase; }
        .left-watermark { position: absolute; bottom: -3rem; right: -2rem; font-family: 'Bebas Neue', sans-serif; font-size: 14rem; color: rgba(255,255,255,0.02); letter-spacing: -0.05em; user-select: none; pointer-events: none; }
        .right { display: flex; flex-direction: column; justify-content: center; padding: 4rem 5rem; }
        .back-link { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.55rem; letter-spacing: 0.25em; text-transform: uppercase; color: var(--white); text-decoration: none; opacity: 0.3; transition: opacity 0.2s; margin-bottom: 4rem; width: fit-content; }
        .back-link:hover { opacity: 1; }
        .form-eyebrow { font-size: 0.55rem; letter-spacing: 0.3em; text-transform: uppercase; opacity: 0.3; margin-bottom: 1rem; }
        .form-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2.5rem, 5vw, 4rem); letter-spacing: 0.05em; margin-bottom: 2.5rem; }
        .mode-toggle { display: flex; margin-bottom: 3rem; border: 1px solid var(--white); width: fit-content; }
        .mode-btn { padding: 0.7rem 2rem; font-family: 'IBM Plex Mono', monospace; font-size: 0.55rem; letter-spacing: 0.25em; text-transform: uppercase; background: none; color: var(--white); border: none; cursor: crosshair; opacity: 0.3; transition: all 0.2s; }
        .mode-btn:first-child { border-right: 1px solid var(--white); }
        .mode-btn.active { background: var(--white); color: var(--black); opacity: 1; }
        .form { display: flex; flex-direction: column; }
        .field { display: flex; flex-direction: column; border-bottom: 1px solid rgba(255,255,255,0.15); padding: 1.5rem 0; transition: border-color 0.2s; }
        .field:focus-within { border-color: var(--white); }
        .field label { font-size: 0.5rem; letter-spacing: 0.3em; text-transform: uppercase; opacity: 0.3; margin-bottom: 0.8rem; }
        .field input { background: none; border: none; color: var(--white); font-family: 'IBM Plex Mono', monospace; font-size: 1rem; letter-spacing: 0.05em; outline: none; }
        .field input::placeholder { color: rgba(255,255,255,0.1); }
        .error-box { margin-top: 1.5rem; padding: 1rem; border: 1px solid rgba(255,255,255,0.2); font-size: 0.55rem; letter-spacing: 0.1em; opacity: 0.7; text-align: center; }
        .submit-btn { margin-top: 2.5rem; padding: 1.2rem; background: var(--white); color: var(--black); font-family: 'IBM Plex Mono', monospace; font-size: 0.6rem; letter-spacing: 0.3em; text-transform: uppercase; border: none; cursor: crosshair; transition: all 0.2s; width: 100%; }
        .submit-btn:hover:not(:disabled) { background: var(--black); color: var(--white); outline: 1px solid var(--white); }
        .submit-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .form-footer { margin-top: 2rem; font-size: 0.55rem; letter-spacing: 0.1em; opacity: 0.3; }
        .form-footer button { background: none; border: none; color: var(--white); font-family: 'IBM Plex Mono', monospace; font-size: 0.55rem; letter-spacing: 0.1em; cursor: crosshair; border-bottom: 1px solid var(--white); padding-bottom: 1px; }
      `}</style>

      <div className="page">
        <div className="left">
          <Link href="/" className="left-logo">
            <span className="left-logo-text">VOID VISION</span>
            <img src="/logo.png" alt="VOID VISION" style={{ height: "28px", width: "auto" }} />
          </Link>
          <div className="left-center">
            <h2 className="left-title">YOUR<br /><span>VOID</span><br />AWAITS</h2>
            <p className="left-desc">Autentifica-te pentru a accesa colectiile exclusive si istoricul comenzilor tale.</p>
          </div>
          <p className="left-bottom">Void Vision — Bucuresti — 2026</p>
          <div className="left-watermark">VV</div>
        </div>

        <div className="right">
          <Link href="/" className="back-link">← Inapoi</Link>
          <p className="form-eyebrow">Contul tau</p>
          <h1 className="form-title">{mode === "login" ? "AUTENTIFICARE" : "INREGISTRARE"}</h1>
          <div className="mode-toggle">
            <button className={`mode-btn ${mode === "login" ? "active" : ""}`} onClick={() => { setMode("login"); setError(null) }}>Login</button>
            <button className={`mode-btn ${mode === "register" ? "active" : ""}`} onClick={() => { setMode("register"); setError(null) }}>Register</button>
          </div>
          <form className="form" onSubmit={handleSubmit}>
            {mode === "register" && (
              <div className="field">
                <label>Nume complet</label>
                <input type="text" placeholder="Ion Popescu" value={name} onChange={e => setName(e.target.value)} />
              </div>
            )}
            <div className="field">
              <label>Email</label>
              <input type="email" placeholder="email@exemplu.ro" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="field">
              <label>Parola</label>
              <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            {error && <div className="error-box">{error}</div>}
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Se proceseaza..." : mode === "login" ? "Intra in cont" : "Creeaza cont"}
            </button>
          </form>
          <p className="form-footer">
            {mode === "login" ? <>Nu ai cont? <button onClick={() => { setMode("register"); setError(null) }}>Inregistreaza-te</button></> : <>Ai deja cont? <button onClick={() => { setMode("login"); setError(null) }}>Autentifica-te</button></>}
          </p>
        </div>
      </div>
    </>
  )
}
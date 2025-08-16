import { useEffect, useState, useRef } from "react";
import "./Homepage.css";

export default function Homepage() {
  const [open, setOpen] = useState(false);
  const firstLinkRef = useRef(null);

  // ESC ile kapat
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Açılınca ilk linke odaklan
  useEffect(() => {
    if (open && firstLinkRef.current) firstLinkRef.current.focus();
  }, [open]);

  return (
    <>
      <header className="appbar">
        <button className="icon" aria-label="Menüyü aç" aria-expanded={open} aria-controls="mobile-drawer" onClick={() => setOpen(true)}>
          ☰
        </button>
        <h1 className="title">Tokat</h1>
        <button className="icon" aria-label="Ayarlar">
          ⚙
        </button>
      </header>

      {/* Drawer */}
      <aside id="mobile-drawer" className={`drawer ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="drawer-header">
          <span className="brand">Tokat</span>
          <button className="icon" aria-label="Menüyü kapat" onClick={() => setOpen(false)}>
            ×
          </button>
        </div>
        <nav className="drawer-nav">
          <a href="#" ref={firstLinkRef}>
            Ana Sayfa
          </a>
          <a href="#">Oyun</a>
          <a href="#">Profil</a>
          <a href="#">Ayarlar</a>
        </nav>
      </aside>

      {/* Overlay */}
      {open && <div className="overlay" onClick={() => setOpen(false)} />}

      <main className="content">
        <section className="card">
          <h2>Welcome to the Homepage</h2>
          <p>This is the main content area.</p>
        </section>
      </main>
    </>
  );
}

import { useState } from 'react';
import { PROFILE } from './data/lucianData';

const TABS = [
  { id: 'portada', label: 'Portada' },
  { id: 'perfil', label: 'Perfil' },
  { id: 'cronica', label: 'Crónica' },
  { id: 'zafir', label: 'Pareja' },
  { id: 'familia', label: 'Familia' },
  { id: 'galeria', label: 'Galería' },
];

function PhotoFrame({ src, alt, variant = 'square', label }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`photo-frame ${variant}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="photo-placeholder">
          <span className="placeholder-star">✦</span>
          <span className="placeholder-title">{label || alt}</span>
          <code className="placeholder-file">{src.replace('./', 'public/')}</code>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('portada');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTrackId, setActiveTrackId] = useState(PROFILE.playlist[0].id);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [letterOpen, setLetterOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);

  const activeTrack =
    PROFILE.playlist.find((t) => t.id === activeTrackId) || PROFILE.playlist[0];
  const currentChapter = PROFILE.chapters[chapterIndex];

  const goTo = (tabId) => {
    setActiveTab(tabId);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const changeChapter = (nextIndex) => {
    setChapterIndex(nextIndex);
    window.scrollTo({ top: 140, behavior: 'smooth' });
  };

  return (
    <>
      <header className="top-bar">
        <button
          type="button"
          className="top-icon-btn"
          aria-label="Ir a la portada"
          onClick={() => goTo('portada')}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 10.5L12 3l9 7.5" />
            <path d="M5.5 9.5V20h13V9.5" />
          </svg>
        </button>

        <p className="top-motto">
          <span>✦</span>
          {PROFILE.motto}
          <span>✦</span>
        </p>

        <button
          type="button"
          className="top-icon-btn"
          aria-label="Abrir menú rápido"
          onClick={() => setMenuOpen(true)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>
      </header>

      <div className="app-shell">
        <div className="editorial-card">
          {activeTab === 'portada' ? (
            <div className="hero-header">
              <div className="hero-banner-wrap">
                <PhotoFrame
                  src={PROFILE.images.banner}
                  alt="Banner de Lucian"
                  variant="banner"
                  label="Banner estético"
                />
              </div>

              <div className="avatar-ring">
                <PhotoFrame
                  src={PROFILE.images.avatar}
                  alt="Lucian Vaerion"
                  variant="square"
                  label="Avatar"
                />
              </div>

              <div className="identity-block">
                <p className="identity-kicker">
                  {PROFILE.handle} · {PROFILE.subtitle}
                </p>
                <h1 className="identity-name">{PROFILE.name}</h1>
                <div className="status-pill">
                  <span className="status-dot" />
                  <span>{PROFILE.status}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="compact-header">
              <div className="compact-avatar">
                <PhotoFrame
                  src={PROFILE.images.avatar}
                  alt="Lucian Vaerion"
                  variant="square"
                  label="L"
                />
              </div>
              <div>
                <h1 className="compact-name">{PROFILE.name}</h1>
                <p className="compact-sub">
                  {PROFILE.handle} · {PROFILE.subtitle}
                </p>
              </div>
            </div>
          )}

          <div className="ornament-line" aria-hidden="true">
            ✦
          </div>

          <nav className="nav-grid" aria-label="Navegación principal">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`nav-pill ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => goTo(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <main className="tab-content">
            {/* PORTADA */}
            {activeTab === 'portada' && (
              <section className="fade-view">
                <div className="soft-panel prose">
                  <p className="eyebrow">Bienvenida</p>
                  <h2 className="panel-title">Una vida elegida en calma</h2>
                  <p>{PROFILE.welcome}</p>

                  <div className="quick-cta-row">
                    <button
                      type="button"
                      className="btn-royal"
                      onClick={() => goTo('perfil')}
                    >
                      Ver dossier
                    </button>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => goTo('cronica')}
                    >
                      Leer crónica
                    </button>
                  </div>
                </div>

                <blockquote className="quote-banner">
                  <p>“{PROFILE.quotes.home.text}”</p>
                  <footer>— {PROFILE.quotes.home.author}</footer>
                </blockquote>

                <div className="soft-panel blush">
                  <p className="eyebrow">Banda sonora</p>
                  <h2 className="panel-title">Playlist</h2>

                  <div className="now-playing-box">
                    <div className="vinyl-disc" aria-hidden="true" />
                    <div>
                      <p className="now-playing-label">Now Playing</p>
                      <p className="now-playing-title">{activeTrack.title}</p>
                      <p className="now-playing-artist">{activeTrack.artist}</p>
                    </div>
                    <div className="equalizer" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>

                  <p className="track-note">“{activeTrack.note}”</p>

                  <div className="track-list">
                    {PROFILE.playlist.map((track) => (
                      <button
                        key={track.id}
                        type="button"
                        className={`track-btn ${
                          track.id === activeTrack.id ? 'active' : ''
                        }`}
                        onClick={() => setActiveTrackId(track.id)}
                      >
                        <div>
                          <span className="track-name">{track.title}</span>
                          <span className="track-artist">{track.artist}</span>
                        </div>
                        <span className="track-mood">{track.mood}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* PERFIL */}
            {activeTab === 'perfil' && (
              <section className="fade-view">
                <div className="soft-panel">
                  <p className="eyebrow">I · Ficha real</p>
                  <h2 className="panel-title">Datos generales</h2>
                  <div className="stats-grid">
                    {PROFILE.stats.map((item) => (
                      <div
                        className={`stat-box ${item.wide ? 'wide' : ''}`}
                        key={item.label}
                      >
                        <span className="stat-label">{item.label}</span>
                        <span className="stat-value">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="soft-panel prose">
                  <p className="eyebrow">II · Presencia</p>
                  <h2 className="panel-title">Rasgos físicos</h2>
                  {PROFILE.appearance.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>

                <div className="soft-panel prose">
                  <p className="eyebrow">III · Esencia</p>
                  <h2 className="panel-title">Personalidad</h2>
                  {PROFILE.personality.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}

                  <div className="secret-archive">
                    <strong>Archivo reservado · Sobre su pasado</strong>
                    {PROFILE.secretNote}
                  </div>

                  <div className="traits-wrap">
                    {PROFILE.traits.map((trait) => (
                      <span className="trait-chip" key={trait}>
                        ✦ {trait}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="soft-panel blush prose">
                  <p className="eyebrow">IV · Síntesis</p>
                  <h2 className="panel-title">Resumen de historia</h2>
                  {PROFILE.summary.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
              </section>
            )}

            {/* CRÓNICA */}
            {activeTab === 'cronica' && (
              <section className="fade-view">
                <div className="soft-panel">
                  <PhotoFrame
                    src={PROFILE.images.chronicleBanner}
                    alt="Reino de Eridia"
                    variant="banner"
                    label="Banner de Eridia"
                  />

                  <div className="chapter-tabs" role="tablist">
                    {PROFILE.chapters.map((ch, idx) => (
                      <button
                        key={ch.numeral}
                        type="button"
                        role="tab"
                        aria-selected={chapterIndex === idx}
                        className={`chapter-tab-btn ${
                          chapterIndex === idx ? 'active' : ''
                        }`}
                        onClick={() => setChapterIndex(idx)}
                      >
                        Cap. {ch.numeral}
                      </button>
                    ))}
                  </div>

                  <article className="fade-view" key={currentChapter.numeral}>
                    <header className="chapter-heading">
                      <span>CAPÍTULO {currentChapter.numeral}</span>
                      <h3>{currentChapter.title}</h3>
                    </header>

                    <div className="chapter-prose">
                      {currentChapter.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </article>

                  <div className="chapter-footer-nav">
                    <button
                      type="button"
                      className="btn-ghost"
                      disabled={chapterIndex === 0}
                      style={{ opacity: chapterIndex === 0 ? 0.45 : 1 }}
                      onClick={() => changeChapter(chapterIndex - 1)}
                    >
                      ← Anterior
                    </button>
                    <button
                      type="button"
                      className="btn-royal"
                      disabled={chapterIndex === PROFILE.chapters.length - 1}
                      style={{
                        opacity:
                          chapterIndex === PROFILE.chapters.length - 1
                            ? 0.45
                            : 1,
                      }}
                      onClick={() => changeChapter(chapterIndex + 1)}
                    >
                      Siguiente →
                    </button>
                  </div>
                </div>

                <blockquote className="quote-banner">
                  <p>“{PROFILE.quotes.chronicle.text}”</p>
                  <footer>— {PROFILE.quotes.chronicle.author}</footer>
                </blockquote>
              </section>
            )}

            {/* PAREJA (ZAFIR) */}
            {activeTab === 'zafir' && (
              <section className="fade-view">
                <div className="soft-panel blush partner-hero prose">
                  <p className="eyebrow">Vínculo del corazón</p>
                  <h2 className="panel-title">{PROFILE.partner.name}</h2>

                  <div className="date-badge">
                    <span>✦</span>
                    <span>{PROFILE.partner.since}</span>
                    <span>✦</span>
                  </div>

                  <div className="partner-photo-wrap">
                    <PhotoFrame
                      src={PROFILE.images.zafir}
                      alt="Zafir"
                      variant="elegant-rect"
                      label="Foto de Zafir"
                    />
                  </div>

                  <p className="partner-tagline">“{PROFILE.partner.tagline}”</p>
                  <p>{PROFILE.partner.summary}</p>

                  <div className="wax-seal-wrap">
                    <button
                      type="button"
                      className="wax-seal-btn"
                      onClick={() => setLetterOpen(true)}
                    >
                      <span className="wax-emblem">Z·L</span>
                      <span>Romper el sello · Nuestra historia</span>
                    </button>
                  </div>
                </div>

                <blockquote className="quote-banner">
                  <p>“{PROFILE.quotes.partner.text}”</p>
                  <footer>— {PROFILE.quotes.partner.author}</footer>
                </blockquote>
              </section>
            )}

            {/* FAMILIA (HERMANOS ARRIBA · PERROS ABAJO) */}
            {activeTab === 'familia' && (
              <section className="fade-view">
                <div className="soft-panel">
                  <p className="eyebrow">Casa Real Vaelor</p>
                  <h2 className="panel-title">Hermanos</h2>

                  <div className="family-stack">
                    {PROFILE.siblings.map((sibling) => (
                      <div className="sibling-card" key={sibling.name}>
                        <h3 className="sibling-name">{sibling.name}</h3>
                        <p className="sibling-role">{sibling.role}</p>
                        <p className="sibling-note">{sibling.note}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="soft-panel blush prose">
                  <p className="eyebrow">Compañeros de departamento</p>
                  <h2 className="panel-title">{PROFILE.pets.name}</h2>

                  <div className="pets-photo-wrap">
                    <PhotoFrame
                      src={PROFILE.images.pets}
                      alt="Kino y Kanela"
                      variant="square"
                      label="Kino & Kanela"
                    />
                  </div>

                  <p className="sibling-role" style={{ textAlign: 'center' }}>
                    {PROFILE.pets.role}
                  </p>
                  <p>{PROFILE.pets.note}</p>
                </div>
              </section>
            )}

            {/* GALERÍA */}
            {activeTab === 'galeria' && (
              <section className="fade-view">
                <div className="soft-panel">
                  <p className="eyebrow">Vitrina</p>
                  <h2 className="panel-title">Galería</h2>

                  <div className="bento-gallery">
                    {PROFILE.gallery.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`gallery-tile ${item.span}`}
                        onClick={() => setLightboxItem(item)}
                      >
                        <PhotoFrame
                          src={item.src}
                          alt={item.caption}
                          variant="square"
                          label={item.caption}
                        />
                        <span className="gallery-caption">{item.caption}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <blockquote className="quote-banner">
                  <p>“{PROFILE.quotes.gallery.text}”</p>
                  <footer>— {PROFILE.quotes.gallery.author}</footer>
                </blockquote>
              </section>
            )}
          </main>

          <footer className="editorial-footer">
            <em>{PROFILE.motto}</em> · {PROFILE.handle} · Lucian Vaeriōn
          </footer>
        </div>
      </div>

      {/* MENÚ RÁPIDO DESPLEGABLE */}
      {menuOpen && (
        <div
          className="quick-menu-backdrop"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="quick-menu-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="quick-menu-title">✦ ÍNDICE REAL ✦</p>
            <div className="quick-menu-list">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`quick-menu-item ${
                    activeTab === tab.id ? 'active' : ''
                  }`}
                  onClick={() => goTo(tab.id)}
                >
                  <span>{tab.label}</span>
                  <span>→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL CARTA DE ZAFIR */}
      {letterOpen && (
        <div className="modal-overlay" onClick={() => setLetterOpen(false)}>
          <div className="letter-modal prose" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Cerrar carta"
              onClick={() => setLetterOpen(false)}
            >
              ×
            </button>
            <p className="eyebrow">20 de diciembre · Zafir & Lucian</p>
            <h3 className="panel-title">{PROFILE.partner.letterTitle}</h3>
            {PROFILE.partner.letterParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      )}

      {/* LIGHTBOX DE GALERÍA */}
      {lightboxItem && (
        <div className="modal-overlay" onClick={() => setLightboxItem(null)}>
          <div
            className="lightbox-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={lightboxItem.src} alt={lightboxItem.caption} />
            <p className="lightbox-caption">✦ {lightboxItem.caption} ✦</p>
          </div>
        </div>
      )}
    </>
  );
}

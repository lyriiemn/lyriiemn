import { useState } from 'react';
import { PROFILE } from './data/lucianData';

const TABS = [
  { id: 'inicio', label: 'Portada' },
  { id: 'perfil', label: 'Perfil' },
  { id: 'historia', label: 'Crónica' },
  { id: 'extras', label: 'Vínculos' },
];

function PhotoFrame({ src, alt, variant = 'arch', placeholderText }) {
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
          <span className="placeholder-icon">✦</span>
          <span className="placeholder-label">{placeholderText}</span>
          <code className="placeholder-path">{src.replace('./', 'public/')}</code>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('inicio');

  const goTo = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page-shell">
      <header className="site-header">
        <p className="header-kicker">
          {PROFILE.handle} · {PROFILE.subtitle}
        </p>
        <h1 className="header-name">{PROFILE.title}</h1>
        <div className="header-ornament" aria-hidden="true">
          ✦
        </div>

        <nav className="nav-bar" aria-label="Secciones del perfil">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`nav-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => goTo(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        {activeTab === 'inicio' && (
          <section className="fade-view">
            <div className="royal-card">
              <div className="hero-grid">
                <div>
                  <p className="hero-tag">{PROFILE.frenchTag}</p>
                  <h2 className="hero-title">Lucian</h2>
                  <p className="hero-intro">{PROFILE.intro}</p>

                  <div className="music-pill">
                    <span className="music-dot" />
                    <span>
                      {PROFILE.song.title} — {PROFILE.song.artist}
                    </span>
                  </div>

                  <div className="hero-actions">
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => goTo('perfil')}
                    >
                      Explorar ficha
                    </button>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => goTo('historia')}
                    >
                      Leer la crónica
                    </button>
                  </div>
                </div>

                <PhotoFrame
                  src="./images/portada.jpg"
                  alt="Lucian Vaerion"
                  variant="arch"
                  placeholderText="Foto principal (Soobin)"
                />
              </div>
            </div>

            <blockquote className="epigraph-box">
              <p className="epigraph-text">“{PROFILE.epigraph.text}”</p>
              <footer className="epigraph-author">
                — {PROFILE.epigraph.author}
              </footer>
            </blockquote>
          </section>
        )}

        {activeTab === 'perfil' && (
          <section className="fade-view profile-stack">
            <div className="royal-card">
              <p className="section-eyebrow">I · Especificaciones</p>
              <h2 className="section-heading">Datos generales</h2>

              <div className="stats-grid">
                {PROFILE.stats.map((item) => (
                  <div className="stat-item" key={item.label}>
                    <span className="stat-label">{item.label}</span>
                    <span className="stat-value">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="royal-card">
              <div className="two-col-split">
                <PhotoFrame
                  src="./images/perfil.jpg"
                  alt="Apariencia de Lucian"
                  variant="portrait"
                  placeholderText="Retrato secundario"
                />

                <div className="prose">
                  <p className="section-eyebrow">II · Presencia</p>
                  <h2 className="section-heading">Características físicas</h2>
                  {PROFILE.appearance.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="royal-card prose">
              <p className="section-eyebrow">III · Esencia</p>
              <h2 className="section-heading">Personalidad y estado actual</h2>
              {PROFILE.personality.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}

              <div className="trait-list">
                {PROFILE.traits.map((trait) => (
                  <span className="trait-chip" key={trait}>
                    ✦ {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="royal-card prose">
              <p className="section-eyebrow">IV · Síntesis</p>
              <h2 className="section-heading">Resumen de historia</h2>
              {PROFILE.summary.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'historia' && (
          <section className="fade-view">
            <div className="royal-card">
              <PhotoFrame
                src="./images/eridia-banner.jpg"
                alt="Reino de Eridia"
                variant="banner"
                placeholderText="Banner estético (columnas o luz dorada)"
              />

              {PROFILE.chapters.map((chapter, index) => (
                <article className="story-chapter" key={chapter.numeral}>
                  <header className="chapter-header">
                    <span className="chapter-numeral">
                      CAPÍTULO {chapter.numeral}
                    </span>
                    <h2 className="chapter-title">{chapter.title}</h2>
                  </header>

                  <div className="chapter-body">
                    {chapter.paragraphs.map((text, pIdx) => (
                      <p key={pIdx}>{text}</p>
                    ))}
                  </div>

                  {index < PROFILE.chapters.length - 1 && (
                    <div className="chapter-divider" aria-hidden="true">
                      ✦ ✦ ✦
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'extras' && (
          <section className="fade-view profile-stack">
            <div className="royal-card">
              <p className="section-eyebrow">Hogar & Compañía</p>
              <h2 className="section-heading">Vínculos cercanos</h2>

              <div className="bonds-grid">
                {PROFILE.bonds.map((bond) => (
                  <div
                    className={`bond-card ${bond.featured ? 'featured' : ''} ${!bond.image ? 'no-photo' : ''}`}
                    key={bond.name}
                  >
                    {bond.image && (
                      <PhotoFrame
                        src={bond.image}
                        alt={bond.name}
                        variant="square"
                        placeholderText={bond.name}
                      />
                    )}
                    <div>
                      <h3 className="bond-name">{bond.name}</h3>
                      <p className="bond-role">{bond.role}</p>
                      <p className="bond-note">{bond.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="royal-card">
              <p className="section-eyebrow">Biblioteca personal</p>
              <h2 className="section-heading">Pasajes subrayados</h2>

              <div className="quotes-grid">
                {PROFILE.quotes.map((q) => (
                  <div className="quote-mini" key={q.source}>
                    <p>“{q.text}”</p>
                    <span>— {q.source}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <p>
          <em>{PROFILE.frenchTag}</em> · {PROFILE.handle} · Lucian Vaeriōn
        </p>
      </footer>
    </div>
  );
}

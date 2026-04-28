import { useEffect, useRef, useState, useCallback } from 'react'
import './App.css'

/* ─── HOOKS ─────────────────────────────── */

function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function useNavScroll() {
  useEffect(() => {
    const nav = document.querySelector('.nav')
    const handleScroll = () => {
      if (window.scrollY > 60) {
        nav?.classList.add('scrolled')
      } else {
        nav?.classList.remove('scrolled')
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
}

function useParallax(ref: React.RefObject<HTMLElement | null>, speed = 0.15) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const handleScroll = () => {
      const rect = el.getBoundingClientRect()
      const centerY = rect.top + rect.height / 2
      const viewportCenter = window.innerHeight / 2
      const offset = (centerY - viewportCenter) * speed
      el.style.transform = `translateY(${offset}px)`
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [ref, speed])
}

/* ─── ICONS ─────────────────────────────── */

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)

/* ─── SECTIONS ───────────────────────────── */

const SLIDES = [
  { src: '/ponquesito_1.jpg',  label: 'Repostería Artesanal', caption: 'Cupcake Selva Oscura' },
  { src: '/ponquesitos_2.jpg', label: 'Colección Temática',   caption: 'Colección Safari'     },
  { src: '/ponquesitos_3.jpg', label: 'Creaciones Especiales', caption: 'Donas Artesanales'   },
]

function GallerySlider() {
  const [active, setActive] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const dragStart = useRef<number | null>(null)

  const getOffset = useCallback((index: number) => {
    if (!trackRef.current) return 0
    const card = trackRef.current.children[0] as HTMLElement
    if (!card) return 0
    const gap = 24 // 1.5rem
    return -(index * (card.offsetWidth + gap))
  }, [])

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(${getOffset(active)}px)`
    }
  }, [active, getOffset])

  const prev = () => setActive((a) => Math.max(0, a - 1))
  const next = () => setActive((a) => Math.min(SLIDES.length - 1, a + 1))

  // Drag / swipe support
  const onDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    dragStart.current = 'touches' in e ? e.touches[0].clientX : e.clientX
  }
  const onDragEnd = (e: React.MouseEvent | React.TouchEvent) => {
    if (dragStart.current === null) return
    const endX = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX
    const delta = dragStart.current - endX
    if (delta > 50) next()
    else if (delta < -50) prev()
    dragStart.current = null
  }

  return (
    <section className="gallery-section reveal" aria-label="Galería de productos">
      <div className="container">
        <div className="gallery-header">
          <h2 className="gallery-title">
            Nuestro trabajo
            <span>en imágenes</span>
          </h2>
          <div className="gallery-controls">
            <button
              className="gallery-arrow"
              onClick={prev}
              disabled={active === 0}
              aria-label="Anterior"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              className="gallery-arrow"
              onClick={next}
              disabled={active === SLIDES.length - 1}
              aria-label="Siguiente"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        <div
          className="gallery-track-wrapper"
          onMouseDown={onDragStart}
          onMouseUp={onDragEnd}
          onTouchStart={onDragStart}
          onTouchEnd={onDragEnd}
        >
          <div className="gallery-track" ref={trackRef}>
            {SLIDES.map((slide, i) => (
              <div key={i} className="gallery-card" onClick={() => setActive(i)}>
                <img src={slide.src} alt={slide.caption} draggable={false} />
                <div className="gallery-card-overlay">
                  <p className="gallery-card-label">{slide.label}</p>
                  <p className="gallery-card-caption">{slide.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="gallery-dots" role="tablist" aria-label="Diapositivas">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`gallery-dot${active === i ? ' active' : ''}`}
              onClick={() => setActive(i)}
              role="tab"
              aria-selected={active === i}
              aria-label={`Ir a imagen ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function Nav() {
  return (
    <nav className="nav" aria-label="Navegación principal">
      <div className="container nav-inner">
        <a href="#inicio" className="nav-logo" aria-label="Sofilandia inicio">
          <img src="/logo_sofilandia.jpg" alt="Logo Sofilandia" />
          <span className="nav-logo-text">Sofilandia</span>
        </a>
        <ul className="nav-links">
          <li><a href="#reposteria">Repostería</a></li>
          <li><a href="#servicios">Servicios</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
        <a
          href="https://wa.me/5804142759236"
          className="cta-ghost nav-cta"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
        >
          Pedir ahora
        </a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="noise-overlay" aria-hidden="true" />
      <div className="hero-bg-circle hero-bg-circle-1" aria-hidden="true" />
      <div className="hero-bg-circle hero-bg-circle-2" aria-hidden="true" />

      <div className="container hero-inner">
        {/* Content */}
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            Repostería Artesanal · Eventos · Experiencias
          </div>

          <h1 className="hero-title" aria-label="Momentos que saben diferente">
            <span className="word">Momentos</span>{' '}
            <span className="word">que</span>{' '}
            <span className="word">saben</span>{' '}
            <span className="word italic-word">diferente</span>
          </h1>

          <div className="hero-line-wrapper">
            <span className="accent-line" aria-hidden="true" />
          </div>

          <p className="hero-subtitle">
            Cupcakes artesanales, colchones para eventos y carritos gourmet. 
            Diseñamos experiencias que tus invitados no van a olvidar.
          </p>

          <div className="hero-actions">
            <a
              href="https://wa.me/5804142759236"
              className="cta-primary"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hacer un pedido por WhatsApp"
            >
              <WhatsAppIcon />
              Hacer un pedido
            </a>
            <a href="#reposteria" className="cta-ghost">
              Ver más
            </a>
          </div>
        </div>

        {/* Visual */}
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-orbit hero-orbit-2">
            <div className="hero-orbit-dot" style={{ background: 'var(--gold)', top: 'auto', bottom: '-4px', boxShadow: '0 0 10px rgba(179,141,79,0.4)' }} />
          </div>
          <div className="hero-orbit hero-orbit-1">
            <div className="hero-orbit-dot" />
          </div>
          <img
            src="/logo_sofilandia.jpg"
            alt="Sofilandia Repostería S Cakes"
            className="hero-logo-large"
          />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint" aria-hidden="true">
        <span>Explorar</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}

function Manifesto() {
  return (
    <section className="manifesto" aria-label="Filosofía de Sofilandia">
      <div className="container">
        <p className="manifesto-text reveal reveal-delay-1">
          "No hacemos postres. Creamos{' '}
          <em>el momento exacto</em>{' '}
          que la gente recuerda."
        </p>
        <p className="manifesto-sub reveal reveal-delay-3">— Repostería S Cakes</p>
      </div>
    </section>
  )
}

function ServicePastry() {
  const wrapRef = useRef<HTMLDivElement>(null)
  useParallax(wrapRef, 0.06)

  return (
    <section id="reposteria" className="service-pastry" aria-label="Servicio de repostería">
      <div className="container service-split">
        {/* Text */}
        <div className="reveal-left">
          <p className="service-label">01 — Repostería</p>
          <h2 className="service-title">
            Cupcakes &<span>el arte de</span> endulzar.
          </h2>
          <p className="service-description">
            Cada pieza es elaborada a mano con ingredientes seleccionados.
            Desde cupcakes de autor hasta tortas temáticas para bodas,
            cumpleaños y eventos corporativos. Sin compromiso con el sabor.
          </p>
          <div className="service-tags">
            {['Cupcakes artesanales', 'Tortas temáticas', 'Macarons', 'Postres para eventos', 'Pedidos especiales'].map(t => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
          <a
            href="https://wa.me/5804142759236"
            className="cta-primary"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Solicitar repostería personalizada"
          >
            Solicitar cotización
          </a>
        </div>

        {/* Cinematic image */}
        <div className="service-image-wrap reveal-right" ref={wrapRef}>
          <div className="service-image-cinematic">
            <img
              src="/ponquesito_1.jpg"
              alt="Cupcake artesanal Sofilandia"
              className="cinematic-img"
            />
            <div className="cinematic-overlay" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}

function ServicesOther() {
  const cards = [
    {
      image: '/colchon_inflable.jpg',
      label: '02 — Recreación',
      title: 'Colchones Inflables',
      description:
        'Diversión garantizada para tus eventos y celebraciones. Colchones inflables de alta calidad para que los más pequeños (y los no tan pequeños) disfruten sin límites.',
      cta: 'Reservar para mi evento',
    },
    {
      image: '/perros_calientes.jpg',
      label: '03 — Gastronomía',
      title: 'Carritos de Perros Calientes',
      description:
        'Nuestros carritos de perros calientes artesanales llevan sabor auténtico a tu evento. Una experiencia gastronómica diferente que tus invitados no esperan.',
      cta: 'Cotizar un carrito',
    },
    {
      image: '/cotufas.jpg',
      label: '04 — Snack Bar',
      title: 'Máquinas de Cotufas',
      description:
        'El toque clásico y crujiente para cualquier celebración. Cotufas recién hechas para complementar la experiencia de tu evento.',
      cta: 'Solicitar cotización',
    },
  ]

  return (
    <section id="servicios" className="services-other" aria-label="Otros servicios de Sofilandia">
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p className="service-label" style={{ justifyContent: 'center' }}>Más experiencias</p>
          <h2 className="service-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'var(--cream)' }}>
            Todo lo que necesitas
          </h2>
        </div>
        <div className="services-grid">
          {cards.map((card, i) => (
            <article key={card.title} className={`service-card reveal reveal-delay-${i + 2}`}>
              <div className="card-image-wrap">
                <img src={card.image} alt={card.title} className="card-image" />
              </div>
              <div className="card-content">
                <p className="card-label">{card.label}</p>
                <h3 className="card-title">{card.title}</h3>
                <p className="card-description">{card.description}</p>
                <a
                  href="https://wa.me/5804142759236"
                  className="card-cta"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={card.cta}
                >
                  {card.cta}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function CtaSection() {
  return (
    <section id="contacto" className="cta-section" aria-label="Llamada a la acción">
      <div className="noise-overlay" aria-hidden="true" />
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <p className="cta-label reveal">¿Lista para crear algo especial?</p>
        <h2 className="cta-headline reveal reveal-delay-1">
          Tu evento empieza<br /><em>con una conversación</em>
        </h2>
        <p className="cta-sub reveal reveal-delay-2">
          Escríbenos por WhatsApp y te damos presupuesto en minutos. Sin complicaciones.
        </p>
        <a
          href="https://wa.me/5804142759236"
          className="cta-wa-button reveal reveal-delay-3"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
        >
          <WhatsAppIcon />
          Escríbenos ahora
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer" aria-label="Pie de página Sofilandia">
      <div className="container">
        <div className="footer-inner">
          {/* Brand */}
          <div className="footer-brand">
            <img src="/logo_sofilandia.jpg" alt="Sofilandia Logo" className="footer-logo" />
            <p className="footer-brand-name">Sofilandia</p>
            <p className="footer-tagline">
              Repostería artesanal y experiencias para eventos que no se olvidan.
            </p>
          </div>

          {/* Servicios */}
          <div>
            <p className="footer-col-title">Servicios</p>
            <ul className="footer-links">
              <li><a href="#reposteria">Repostería artesanal</a></li>
              <li><a href="#servicios">Colchones inflables</a></li>
              <li><a href="#servicios">Carritos gourmet</a></li>
              <li><a href="#contacto">Pedir cotización</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="footer-col-title">Encuéntranos</p>
            <ul className="footer-social-links">
              <li>
                <a
                  href="https://www.instagram.com/sofilandia"
                  className="footer-social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Sofilandia"
                >
                  <InstagramIcon />
                  @sofilandia
                </a>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/zfcZ7WC5c9Q8KM4N7"
                  className="footer-social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ubicación en Google Maps"
                >
                  <MapPinIcon />
                  Visítanos
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5804142759236"
                  className="footer-social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp de Sofilandia"
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-credits">
            <span>Creada y diseñada por</span>
            <img src="/cerotraba.png" alt="Cerotraba" className="cerotraba-logo" />
            <span>para Sofilandia 2026</span>
          </div>
          <span>© 2026 Sofilandia · Repostería S Cakes</span>
        </div>
      </div>
    </footer>
  )
}

/* ─── APP ────────────────────────────────── */

function App() {
  useScrollReveal()
  useNavScroll()

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <ServicePastry />
        <GallerySlider />
        <ServicesOther />
        <CtaSection />
      </main>
      <Footer />

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/5804142759236"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </>
  )
}

export default App

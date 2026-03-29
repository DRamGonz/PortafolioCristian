import { useState, useEffect, useRef } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import "./pages/PrivacyPolicy.css";
import {
  Menu,
  X,
  Scissors,
  Phone,
  Mail,
  Clock,
  ChevronLeft,
  ChevronRight,
  Star,
  Award,
  User,
  ArrowUp,
} from "lucide-react";
import { FaCut, FaPaintBrush, FaSprayCan, FaChild, FaWhatsapp, FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";
import { GiBeard, GiComb } from "react-icons/gi";
import "./App.css";

const navItems = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-mi", label: "Sobre Mí" },
  { id: "galeria", label: "Galería" },
  { id: "servicios", label: "Servicios" },
  { id: "testimonios", label: "Testimonios" },
  { id: "contacto", label: "Contacto" },
];

const heroImage = "/chrisramos/images/Fondo.jpeg";

const galleryImages = [
  "/chrisramos/images/galleryImages/Galeria.jpeg",
  "/chrisramos/images/galleryImages/Galeria2.jpeg",
  "/chrisramos/images/galleryImages/Galeria3.jpeg",
  "/chrisramos/images/galleryImages/Galeria4.jpeg",
  "/chrisramos/images/galleryImages/Galeria5.jpeg",
  "/chrisramos/images/galleryImages/Galeria6.jpeg",
  "/chrisramos/images/galleryImages/Galeria7.jpeg",
  "/chrisramos/images/galleryImages/Galeria8.jpeg",
  "/chrisramos/images/galleryImages/Galeria9.jpeg",
];

const services = [
  {
    id: 1,
    name: "Corte de Cabello",
    description: "Corte profesional con técnicas modernas",
    price: "25 €",
    icon: FaCut,
  },
  {
    id: 2,
    name: "Arreglo de Barba",
    description: "Diseño y perfilado de barba",
    price: "15 €",
    icon: GiBeard,
  },
  {
    id: 3,
    name: "Corte + Barba",
    description: "Paquete completo de estilizado",
    price: "35 €",
    icon: GiComb,
  },
  {
    id: 4,
    name: "Tratamiento Capilar",
    description: "Mascarilla y masaje facial",
    price: "20 €",
    icon: FaSprayCan,
  },
  {
    id: 5,
    name: "Coloración",
    description: "Tinte y/decoloración profesional",
    price: "45 €",
    icon: FaPaintBrush,
  },
  {
    id: 6,
    name: "Arreglo Infantil",
    description: "Cortes para niños",
    price: "18 €",
    icon: FaChild,
  },
];

const aboutImage = "/chrisramos/images/SobreMi";

const testimonials = [
  {
    id: 1,
    name: "Jorge V.",
    rating: 5,
    text: "¡Increíble! Siempre que voy con Chris salgo con un corte perfecto. Se nota que sabe lo que hace y además tiene un trato súper cercano, hace que te sientas cómodo desde el primer minuto.",
  },
  {
    id: 2,
    name: "Alexis",
    rating: 5,
    text: "La atención de Chris es de otro nivel. Escucha exactamente lo que quieres y el resultado siempre supera mis expectativas. No solo es un gran barbero, también es muy simpático y amable.",
  },
  {
    id: 3,
    name: "Edward M.",
    rating: 5,
    text: "Me encanta ir con Chris. Siempre me da consejos útiles, se preocupa por los detalles y su trato es impecable. Salgo con un estilo que me hace sentir seguro y con ganas de volver.",
  },
  {
    id: 4,
    name: "Diego R.",
    rating: 5,
    text: "Entendió en todo momento lo que quería. Muy profesional y trato muy agradable.",
  },
];

function App() {
  const [activeSection, setActiveSection] = useState("inicio");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      sections.forEach((section, index) => {
        if (
          section &&
          section.offsetTop <= scrollPosition &&
          section.offsetTop + section.offsetHeight > scrollPosition
        ) {
          setActiveSection(navItems[index].id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const preventScroll = (e) => {
      if (isMenuOpen) e.preventDefault();
    };
    if (isMenuOpen) {
      document.body.addEventListener("touchmove", preventScroll, { passive: false });
    }
    return () => document.body.removeEventListener("touchmove", preventScroll);
  }, [isMenuOpen]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const nextSlide = (e) => {
    e?.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
  };

  const prevSlide = (e) => {
    e?.stopPropagation();
    setCurrentSlide(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length,
    );
  };

  return (
    <Routes>
      <Route path="/privacidad" element={<PrivacyPolicy />} />
      <Route path="/" element={
    <div className="app">
      <Header
        scrolled={scrolled}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />

      <Hero scrollToSection={scrollToSection} />

      <About />

      <Gallery
        images={galleryImages}
        currentSlide={currentSlide}
        setCurrentSlide={setCurrentSlide}
        nextSlide={nextSlide}
        prevSlide={prevSlide}
      />

      <Services services={services} />

      <Testimonials
        testimonials={testimonials}
        currentTestimonial={currentTestimonial}
        setCurrentTestimonial={setCurrentTestimonial}
      />

      <Contact />

      <Footer scrollToSection={scrollToSection} />

      {scrolled && (
        <motion.button
          className="scroll-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Volver arriba"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </div>
      } />
    </Routes>
  );
}

function Header({
  scrolled,
  isMenuOpen,
  setIsMenuOpen,
  activeSection,
  scrollToSection,
}) {
  return (
    <>
      {isMenuOpen && (
        <div className="nav-overlay" onClick={() => setIsMenuOpen(false)} />
      )}
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="header-container">
          <div className="logo">
            <Scissors size={20} />
            <span>Chris Ramos</span>
          </div>

          <nav className={`nav ${isMenuOpen ? "open" : ""}`}>
            <button
              className="nav-close"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Cerrar menú"
            >
              <X size={22} />
            </button>
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>
    </>
  );
}

function Hero({ scrollToSection }) {
  return (
    <section
      id="inicio"
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-pattern"></div>
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-subtitle">Bienvenido a Chris Ramos</span>
        </motion.div>
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Donde el <strong>Estilo</strong>
          <br />
          Encuentra su Destino
        </motion.h1>
        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Más de 3 años de experiencia creando looks únicos y elegantes. Tu
          imagen es nuestra prioridad.
        </motion.p>
        <motion.button
          className="hero-cta"
          onClick={() => scrollToSection("contacto")}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Reservar Cita
        </motion.button>
      </div>
      <div className="hero-scroll-indicator">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <span>↓</span>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre-mi" className="about">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Sobre Mí</h2>
          <div className="section-divider">
            <span className="section-divider-icon"></span>
          </div>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-image-wrapper"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="about-image">
              <img src={aboutImage} alt="Barbero profesional" />
              <div className="about-image-border"></div>
            </div>
            <div className="about-badge">
              <Award />
              <span>Certificado</span>
            </div>
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3>Profesional con Pasión</h3>
            <p>
              Con un año de experiencia, nacido en Tenerife y
              actualmente en Madrid, a mis 24 años he convertido la
              barbería en mi forma de expresión. En cada corte
              busco reflejar estilo, personalidad y detalle, ofreciendo
              siempre una experiencia única a cada cliente mientras
              sigo creciendo en este arte.
            </p>
            <p>
              Mi filosofía se basa en escuchar las necesidades de cada persona
              para crear un estilo que refleje su personalidad y manera de ser.
              En Chris Ramos, cada corte es una obra de arte.
            </p>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">3+</span>
                <span className="stat-label">Años de Experiencia</span>
              </div>
              <div className="stat">
                <span className="stat-number">100+</span>
                <span className="stat-label">Clientes Satisfechos</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Gallery({
  images,
  currentSlide,
  setCurrentSlide,
  nextSlide,
  prevSlide,
}) {
  const [zoomed, setZoomed] = useState(false);
  const pressTimer = useRef(null);

  const handlePressStart = () => {
    pressTimer.current = setTimeout(() => setZoomed(true), 300);
  };

  const handlePressEnd = () => {
    clearTimeout(pressTimer.current);
    setZoomed(false);
  };

  return (
    <section id="galeria" className="gallery">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Galería</h2>
          <div className="section-divider">
            <span className="section-divider-icon"></span>
          </div>
        </motion.div>

        <div className="gallery-carousel">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="gallery-slide"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <img
                src={images[currentSlide]}
                alt={`Trabajo ${currentSlide + 1}`}
                onTouchStart={handlePressStart}
                onTouchEnd={handlePressEnd}
                onTouchCancel={handlePressEnd}
                onMouseDown={handlePressStart}
                onMouseUp={handlePressEnd}
                onMouseLeave={handlePressEnd}
                onContextMenu={(e) => e.preventDefault()}
              />
            </motion.div>
          </AnimatePresence>

          <button className="gallery-nav prev" onClick={prevSlide} aria-label="Imagen anterior">
            <ChevronLeft />
          </button>
          <button className="gallery-nav next" onClick={nextSlide} aria-label="Siguiente imagen">
            <ChevronRight />
          </button>

          <div className="gallery-dots">
            {images.map((_, index) => (
              <button
                key={index}
                className={`gallery-dot ${index === currentSlide ? "active" : ""}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {zoomed && (
          <motion.div
            className="gallery-zoom-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onTouchEnd={handlePressEnd}
            onTouchCancel={handlePressEnd}
            onMouseUp={handlePressEnd}
          >
            <motion.img
              src={images[currentSlide]}
              alt={`Trabajo ${currentSlide + 1}`}
              className="gallery-zoom-img"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.2 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Services({ services }) {
  return (
    <section id="servicios" className="services">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Servicios</h2>
          <div className="section-divider">
            <span className="section-divider-icon"></span>
          </div>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="service-icon">
                <service.icon />
              </div>
              <h3 className="service-name">{service.name}</h3>
              <p className="service-description">{service.description}</p>
              <span className="service-price">{service.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials({
  testimonials,
  currentTestimonial,
  setCurrentTestimonial,
}) {
  return (
    <section id="testimonios" className="testimonials">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Testimonios</h2>
          <div className="section-divider">
            <span className="section-divider-icon"></span>
          </div>
        </motion.div>

        <div className="testimonials-slider">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              className="testimonial-card"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <div className="testimonial-image">
                <User size={50} />
              </div>
              <div className="testimonial-content">
                <div className="testimonial-rating">
                  {[...Array(testimonials[currentTestimonial].rating)].map(
                    (_, i) => (
                      <Star key={i} fill="#d4af37" color="#d4af37" />
                    ),
                  )}
                </div>
                <p className="testimonial-text">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <div className="testimonial-author">
                  <span className="author-name">
                    {testimonials[currentTestimonial].name}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="testimonials-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`testimonial-dot ${index === currentTestimonial ? "active" : ""}`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="contact">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Contacto</h2>
          <div className="section-divider">
            <span className="section-divider-icon"></span>
          </div>
        </motion.div>

        <div className="contact-cards">
          {[
            { icon: <Phone />, label: "Teléfono", value: "+34 681 199 405", href: "tel:+34681199405" },
            { icon: <Mail />, label: "Email", value: "cristianmejiasr5@gmail.com", href: "mailto:cristianmejiasr5@gmail.com" },
            { icon: <Clock />, label: "Horario", value: "Lun-Sáb: 9:00 - 20:00", href: null },
            { icon: <FaWhatsapp />, label: "WhatsApp", value: "Escríbenos", href: "https://wa.me/34681199405" },
          ].map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              target={item.href?.startsWith("http") ? "_blank" : undefined}
              rel={item.href?.startsWith("http") ? "noopener noreferrer" : undefined}
              className={`contact-card${item.href ? "" : " contact-card-disabled"}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="contact-card-icon">{item.icon}</div>
              <span className="contact-card-label">{item.label}</span>
              <span className="contact-card-value">{item.value}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ scrollToSection }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">
              <Scissors size={20} />
              <span>Chris Ramos</span>
            </div>
            <p>Tu estilo, nuestra pasión. Transformando looks con dedicación y arte.</p>
          </div>

          <div className="footer-social">
            <h4>Síguenos</h4>
            <div className="social-icons">
              <a
                href="https://instagram.com/chrisrxmos"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>© 2026 Chris Ramos. Todos los derechos reservados.</p>
          </div>
          <Link to="/privacidad" className="footer-privacy-link">Política de Privacidad</Link>
          <div className="footer-developed">
            <p className="text-gray-400 text-sm">Desarrollado por:</p>
            <a
              href="https://www.drgcodes.com"
              target="_blank"
              rel="noopener"
              className="footer-logo-link"
            >
              <img src="/chrisramos/images/LogoDesarrollo.png" alt="DRG Codes" className="footer-logo" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default App;

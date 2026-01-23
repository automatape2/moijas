"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";

// Variantes de animación reutilizables
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

// Componente de elementos flotantes temáticos de reciclaje
function FloatingRecyclingElements() {
  const [elements, setElements] = useState<
    {
      id: number;
      type: "leaf" | "leaf2" | "recycle" | "drop";
      x: number;
      size: number;
      duration: number;
      delay: number;
      rotation: number;
    }[]
  >([]);

  useEffect(() => {
    const types: ("leaf" | "leaf2" | "recycle" | "drop")[] = ["leaf", "leaf2", "recycle", "drop"];
    setElements(
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        type: types[Math.floor(Math.random() * types.length)],
        x: Math.random() * 100,
        size: Math.random() * 24 + 16,
        duration: Math.random() * 15 + 20,
        delay: Math.random() * 12,
        rotation: Math.random() * 360,
      }))
    );
  }, []);

  if (elements.length === 0) return null;

  const renderElement = (type: string, size: number) => {
    switch (type) {
      case "leaf":
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
            <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
          </svg>
        );
      case "leaf2":
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
            <path d="M6.05,8.05C7.04,7.06 8.33,6.5 9.7,6.5C11.07,6.5 12.36,7.06 13.35,8.05C14.34,9.04 14.9,10.33 14.9,11.7C14.9,13.07 14.34,14.36 13.35,15.35L9.7,19L6.05,15.35C5.06,14.36 4.5,13.07 4.5,11.7C4.5,10.33 5.06,9.04 6.05,8.05M9.7,7.5C8.59,7.5 7.54,7.93 6.76,8.71C5.98,9.5 5.5,10.59 5.5,11.7C5.5,12.81 5.98,13.9 6.76,14.68L9.7,17.62L12.64,14.68C13.42,13.9 13.9,12.81 13.9,11.7C13.9,10.59 13.42,9.5 12.64,8.71C11.86,7.93 10.81,7.5 9.7,7.5Z" />
          </svg>
        );
      case "recycle":
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
            <path d="M21.82,15.42L19.32,19.75C18.83,20.61 17.92,21.06 17,21H15V23L12.5,18.5L15,14V16H17.82L15.6,12.15L19.93,9.65L21.73,12.77C22.25,13.54 22.32,14.57 21.82,15.42M9.21,3.06H14.21C15.19,3.06 16.04,3.63 16.45,4.45L17.45,6.19L19.18,5.19L16.54,9.6L11.39,9.69L13.12,8.69L11.71,6.24L9.5,10.09L5.16,7.59L6.96,4.47C7.37,3.64 8.22,3.06 9.21,3.06M5.05,19.76L2.55,15.43C2.06,14.58 2.13,13.56 2.64,12.79L3.64,11.06L1.91,10.06L7.05,10.14L9.7,14.56L7.97,13.56L6.56,16H11V21H7.4C6.47,21.07 5.55,20.61 5.05,19.76Z" />
          </svg>
        );
      case "drop":
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
            <path d="M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className="absolute top-0 left-0 right-0 pointer-events-none"
      style={{ zIndex: 1, height: "800vh" }}
    >
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute falling-element-absolute"
          style={{
            left: `${element.x}%`,
            top: "-100px",
            color: "rgba(141, 191, 90, 0.35)",
            animationDelay: `${element.delay}s`,
            animationDuration: `${element.duration * 2}s`,
          }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: element.duration,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {renderElement(element.type, element.size)}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

// Componente de partículas flotantes para el hero
function FloatingParticles() {
  const [particles, setParticles] = useState<
    { id: number; size: number; x: number; y: number; duration: number; delay: number }[]
  >([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        size: Math.random() * 4 + 2,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 10 + 15,
        delay: Math.random() * 5,
      }))
    );
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-verde-limon/20"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// Componente Navbar
function Navbar() {
  const navItems = [
    { label: "Inicio", href: "#inicio" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Valores", href: "#valores" },
    { label: "Servicios", href: "#servicios" },
    { label: "Clientes", href: "#clientes" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-verde-bosque/80 backdrop-blur-md border-b border-verde-limon/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3">
          <Image
            src="/moijas_logo.jpeg"
            alt="Corporación Moijas"
            width={50}
            height={50}
            className="rounded-lg"
          />
          <span className="text-lg font-bold text-verde-limon hidden sm:block">
            MOIJAS
          </span>
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm font-medium text-foreground/80 hover:text-verde-limon transition-colors duration-300"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contacto"
          className="bg-verde-limon text-verde-bosque px-5 py-2 rounded-full text-sm font-semibold hover:bg-verde-limon-dark transition-colors duration-300"
        >
          Contáctanos
        </a>
      </div>
    </motion.nav>
  );
}

// Sección Hero
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-verde-bosque"
    >
      <FloatingParticles />

      {/* Gradiente de fondo */}
      <div className="absolute inset-0 bg-gradient-to-b from-verde-bosque via-verde-bosque to-background" />

      {/* Círculos decorativos */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full border border-verde-limon/10"
        style={{ y }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full border border-verde-limon/5"
        style={{ y }}
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <Image
            src="/moijas_logo.jpeg"
            alt="Corporación Moijas"
            width={150}
            height={150}
            className="mx-auto rounded-2xl glow"
            priority
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight"
        >
          <span className="text-gradient">CORPORACIÓN</span>
          <br />
          <span className="text-foreground">MOIJAS</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-text-muted max-w-2xl mx-auto mb-10"
        >
          Soluciones integrales en gestión de residuos sólidos.
          <br />
          <span className="text-verde-limon font-semibold">
            Su aliado ambiental.
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#servicios"
            className="bg-verde-limon text-verde-bosque px-8 py-4 rounded-full text-lg font-bold hover:bg-verde-limon-dark transition-all duration-300 hover:scale-105"
          >
            Nuestros Servicios
          </a>
          <a
            href="#nosotros"
            className="border-2 border-verde-limon text-verde-limon px-8 py-4 rounded-full text-lg font-bold hover:bg-verde-limon/10 transition-all duration-300"
          >
            Conócenos
          </a>
        </motion.div>

        {/* Indicador de scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-verde-limon/50 rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-verde-limon rounded-full"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// Sección Quiénes Somos
function AboutSection() {
  return (
    <section id="nosotros" className="py-32 bg-background bg-pattern relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <motion.div variants={fadeInUp}>
            <h2 className="text-sm font-bold text-verde-limon tracking-widest uppercase mb-4">
              Conócenos
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-foreground mb-8 leading-tight">
              Quiénes
              <br />
              <span className="text-gradient">Somos</span>
            </h3>
            <div className="space-y-6 text-lg text-text-muted leading-relaxed">
              <p>
                <span className="text-verde-limon font-bold">
                  CORPORACIÓN MOIJAS
                </span>{" "}
                nace como una empresa dedicada a brindar soluciones integrales
                en el manejo de residuos sólidos, respondiendo a la creciente
                demanda de servicios ambientales en el país.
              </p>
              <p>
                Contamos con equipos especializados y personal altamente
                capacitado para la recolección, transporte y comercialización de
                residuos sólidos, cumpliendo con los más altos estándares de
                calidad, seguridad y sostenibilidad.
              </p>
              <p>
                Nuestro compromiso es ser el{" "}
                <span className="text-verde-limon font-semibold">
                  aliado ambiental
                </span>{" "}
                de su empresa, promoviendo un desarrollo responsable y
                sostenible. Únase a nuestra familia y construyamos juntos un
                futuro más limpio y seguro.
              </p>
            </div>
          </motion.div>

          <motion.div variants={scaleIn} className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-verde-bosque-light to-verde-bosque p-1">
              <div className="w-full h-full rounded-3xl bg-verde-bosque flex items-center justify-center relative overflow-hidden">
                {/* Patrón decorativo */}
                <div className="absolute inset-0 opacity-10">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute border border-verde-limon rounded-full"
                      style={{
                        width: `${(i + 1) * 80}px`,
                        height: `${(i + 1) * 80}px`,
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                      }}
                    />
                  ))}
                </div>
                <div className="text-center z-10 p-8">
                  <div className="text-8xl font-black text-verde-limon mb-4">
                    +
                  </div>
                  <p className="text-2xl font-bold text-foreground">
                    Comprometidos
                  </p>
                  <p className="text-text-muted">con el medio ambiente</p>
                </div>
              </div>
            </div>
            {/* Elemento decorativo flotante */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 w-24 h-24 bg-verde-limon rounded-2xl flex items-center justify-center shadow-lg shadow-verde-limon/20"
            >
              <svg
                className="w-12 h-12 text-verde-bosque"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Sección Valores
function ValuesSection() {
  const valores = [
    {
      titulo: "Integridad",
      descripcion:
        "Actuamos con honestidad y transparencia en cada proceso, construyendo relaciones de confianza con nuestros clientes y colaboradores.",
      icono: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
        </svg>
      ),
    },
    {
      titulo: "Responsabilidad",
      descripcion:
        "Asumimos el compromiso de gestionar los residuos de manera eficiente, cumpliendo normativas y protegiendo el medio ambiente.",
      icono: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
      ),
    },
    {
      titulo: "Respeto",
      descripcion:
        "Valoramos a las personas, las comunidades y el entorno. Cada acción refleja nuestra consideración por el bienestar colectivo.",
      icono: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="valores"
      className="py-32 bg-verde-bosque relative overflow-hidden"
    >
      {/* Fondo con patrón */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #a3e635 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-sm font-bold text-verde-limon tracking-widest uppercase mb-4"
          >
            Lo que nos define
          </motion.h2>
          <motion.h3
            variants={fadeInUp}
            className="text-4xl md:text-6xl font-black text-foreground"
          >
            Nuestros <span className="text-gradient">Valores</span>
          </motion.h3>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-8"
        >
          {valores.map((valor, index) => (
            <motion.div
              key={valor.titulo}
              variants={fadeInUp}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div className="bg-verde-bosque-light/50 backdrop-blur-sm border border-verde-limon/10 rounded-3xl p-8 h-full transition-all duration-500 hover:border-verde-limon/30 hover:bg-verde-bosque-light/70">
                <div className="w-20 h-20 bg-verde-limon/10 rounded-2xl flex items-center justify-center mb-6 text-verde-limon group-hover:bg-verde-limon group-hover:text-verde-bosque transition-all duration-500">
                  {valor.icono}
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-4">
                  {valor.titulo}
                </h4>
                <p className="text-text-muted leading-relaxed">
                  {valor.descripcion}
                </p>
                {/* Número decorativo */}
                <div className="absolute top-6 right-6 text-6xl font-black text-verde-limon/5 group-hover:text-verde-limon/10 transition-colors">
                  0{index + 1}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Sección Servicios
function ServicesSection() {
  const servicios = [
    {
      titulo: "Comercialización de Residuos",
      subtitulo: "Peligrosos y No Peligrosos",
      descripcion:
        "Gestionamos la compra y venta de residuos sólidos como plástico, cartón, orgánicos y hospitalarios, garantizando su correcta disposición y aprovechamiento.",
      icono: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l4.59-4.58L18 11l-6 6z" />
        </svg>
      ),
    },
    {
      titulo: "Transporte Especializado",
      subtitulo: "Disposición Final Segura",
      descripcion:
        "Contamos con unidades de transporte especializadas y autorizadas para el traslado seguro de residuos hacia plantas de tratamiento y disposición final.",
      icono: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
        </svg>
      ),
    },
    {
      titulo: "Destrucción de Residuos",
      subtitulo: "Productos Vencidos",
      descripcion:
        "Realizamos la destrucción certificada de productos vencidos, obsoletos o fuera de especificación, asegurando la trazabilidad y el cumplimiento normativo.",
      icono: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
        </svg>
      ),
    },
    {
      titulo: "Saneamiento Ambiental",
      subtitulo: "Soluciones Integrales",
      descripcion:
        "Brindamos servicios de limpieza y saneamiento para espacios industriales, comerciales y urbanos, contribuyendo a la salud pública y ambiental.",
      icono: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.66 7.93L12 2.27 6.34 7.93c-3.12 3.12-3.12 8.19 0 11.31A7.98 7.98 0 0012 21.58c2.05 0 4.1-.78 5.66-2.34 3.12-3.12 3.12-8.19 0-11.31zM12 19.59c-1.6 0-3.11-.62-4.24-1.76C6.62 16.69 6 15.19 6 13.59s.62-3.11 1.76-4.24L12 5.1v14.49z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="servicios" className="py-32 bg-background bg-pattern relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-sm font-bold text-verde-limon tracking-widest uppercase mb-4"
          >
            Lo que hacemos
          </motion.h2>
          <motion.h3
            variants={fadeInUp}
            className="text-4xl md:text-6xl font-black text-foreground mb-6"
          >
            Nuestros <span className="text-gradient">Servicios</span>
          </motion.h3>
          <motion.p
            variants={fadeInUp}
            className="text-xl text-text-muted max-w-2xl mx-auto"
          >
            Soluciones completas para la gestión responsable de residuos sólidos
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-6"
        >
          {servicios.map((servicio) => (
            <motion.div
              key={servicio.titulo}
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden"
            >
              <div className="bg-verde-bosque border border-verde-limon/10 rounded-3xl p-8 h-full transition-all duration-500 hover:border-verde-limon/30">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-verde-limon/10 rounded-2xl flex items-center justify-center text-verde-limon shrink-0 group-hover:bg-verde-limon group-hover:text-verde-bosque transition-all duration-500">
                    {servicio.icono}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground mb-1">
                      {servicio.titulo}
                    </h4>
                    <p className="text-verde-limon text-sm font-medium mb-3">
                      {servicio.subtitulo}
                    </p>
                    <p className="text-text-muted leading-relaxed">
                      {servicio.descripcion}
                    </p>
                  </div>
                </div>
                {/* Línea decorativa */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-verde-limon group-hover:w-full transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Sección Galería - Flota y Trabajadores
function GallerySection() {
  const flotaImages = [
    { id: 1, titulo: "Camión Compactador", descripcion: "Unidad especializada para recolección" },
    { id: 2, titulo: "Volquete Industrial", descripcion: "Transporte de residuos sólidos" },
    { id: 3, titulo: "Camión Cisterna", descripcion: "Limpieza y saneamiento" },
    { id: 4, titulo: "Furgón Cerrado", descripcion: "Residuos peligrosos" },
    { id: 5, titulo: "Mini Cargador", descripcion: "Operaciones en planta" },
    { id: 6, titulo: "Camioneta Supervisión", descripcion: "Logística y coordinación" },
  ];

  const trabajadoresImages = [
    { id: 1, titulo: "Clasificación", descripcion: "Separación de materiales reciclables" },
    { id: 2, titulo: "Procesamiento", descripcion: "Tratamiento de residuos" },
    { id: 3, titulo: "Control de Calidad", descripcion: "Verificación de procesos" },
    { id: 4, titulo: "Carga y Descarga", descripcion: "Operaciones logísticas" },
  ];

  return (
    <section id="galeria" className="py-32 bg-verde-bosque relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Nuestra Flota */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-sm font-bold text-verde-limon tracking-widest uppercase mb-4"
          >
            Nuestra Infraestructura
          </motion.h2>
          <motion.h3
            variants={fadeInUp}
            className="text-4xl md:text-6xl font-black text-foreground mb-6"
          >
            Flota de <span className="text-gradient">Transporte</span>
          </motion.h3>
          <motion.p
            variants={fadeInUp}
            className="text-xl text-text-muted max-w-2xl mx-auto"
          >
            Unidades modernas y especializadas para el transporte seguro de residuos
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-24"
        >
          {flotaImages.map((item) => (
            <motion.div
              key={item.id}
              variants={scaleIn}
              whileHover={{ scale: 1.03 }}
              className="group relative aspect-[4/3] bg-verde-bosque-light/30 border border-verde-limon/10 rounded-2xl overflow-hidden cursor-pointer hover:border-verde-limon/40 transition-all duration-300"
            >
              {/* Placeholder para imagen */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-16 h-16 text-verde-limon/20 group-hover:text-verde-limon/40 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                </svg>
              </div>
              {/* Overlay con info */}
              <div className="absolute inset-0 bg-gradient-to-t from-verde-bosque via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h4 className="text-foreground font-bold text-sm">{item.titulo}</h4>
                <p className="text-text-muted text-xs">{item.descripcion}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Nuestro Equipo de Trabajo */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-sm font-bold text-verde-limon tracking-widest uppercase mb-4"
          >
            Compromiso y Profesionalismo
          </motion.h2>
          <motion.h3
            variants={fadeInUp}
            className="text-4xl md:text-6xl font-black text-foreground mb-6"
          >
            Nuestro <span className="text-gradient">Equipo</span>
          </motion.h3>
          <motion.p
            variants={fadeInUp}
            className="text-xl text-text-muted max-w-2xl mx-auto"
          >
            Personal capacitado con equipamiento de seguridad completo
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {trabajadoresImages.map((item) => (
            <motion.div
              key={item.id}
              variants={scaleIn}
              whileHover={{ scale: 1.03 }}
              className="group relative aspect-square bg-verde-bosque-light/30 border border-verde-limon/10 rounded-2xl overflow-hidden cursor-pointer hover:border-verde-limon/40 transition-all duration-300"
            >
              {/* Placeholder para imagen */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-12 h-12 text-verde-limon/20 group-hover:text-verde-limon/40 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 5.9c1.16 0 2.1.94 2.1 2.1s-.94 2.1-2.1 2.1S9.9 9.16 9.9 8s.94-2.1 2.1-2.1m0 9c2.97 0 6.1 1.46 6.1 2.1v1.1H5.9V17c0-.64 3.13-2.1 6.1-2.1M12 4C9.79 4 8 5.79 8 8s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 9c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
              {/* Overlay con info */}
              <div className="absolute inset-0 bg-gradient-to-t from-verde-bosque via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h4 className="text-foreground font-bold text-sm">{item.titulo}</h4>
                <p className="text-text-muted text-xs">{item.descripcion}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Sección Clientes - Carrusel infinito
function ClientsSection() {
  const placeholders = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    nombre: `Cliente ${i + 1}`,
  }));

  // Triplicamos para asegurar el loop seamless
  const allItems = [...placeholders, ...placeholders, ...placeholders];

  return (
    <section
      id="clientes"
      className="py-32 bg-verde-bosque relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-sm font-bold text-verde-limon tracking-widest uppercase mb-4"
          >
            Confían en nosotros
          </motion.h2>
          <motion.h3
            variants={fadeInUp}
            className="text-4xl md:text-6xl font-black text-foreground mb-6"
          >
            Nuestros <span className="text-gradient">Clientes</span>
          </motion.h3>
          <motion.p
            variants={fadeInUp}
            className="text-xl text-text-muted max-w-2xl mx-auto"
          >
            Empresas líderes que apuestan por la gestión ambiental responsable
          </motion.p>
        </motion.div>
      </div>

      {/* Carrusel infinito */}
      <div className="relative w-full overflow-hidden">
        {/* Gradientes de fade en los bordes */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-verde-bosque to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-verde-bosque to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6 py-4"
          animate={{
            x: ["0%", "-33.33%"],
          }}
          transition={{
            x: {
              duration: 30,
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop",
            },
          }}
          style={{ width: "max-content" }}
        >
          {allItems.map((_, index) => (
            <div
              key={`client-${index}`}
              className="w-48 h-32 shrink-0 bg-verde-bosque-light/30 border border-verde-limon/10 rounded-2xl p-6 flex items-center justify-center hover:border-verde-limon/30 transition-all duration-300"
            >
              <div className="text-center">
                <div className="w-14 h-14 bg-verde-limon/10 rounded-xl mx-auto mb-2 flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-verde-limon/50"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
                  </svg>
                </div>
                <p className="text-text-muted/50 text-xs font-medium">
                  Logo cliente
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Sección Contacto
function ContactSection() {
  const contactInfo = [
    {
      icono: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
        </svg>
      ),
      titulo: "Teléfono",
      valor: "+51 XXX XXX XXX",
      link: "tel:+51XXXXXXXXX",
    },
    {
      icono: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
      ),
      titulo: "Email",
      valor: "contacto@moijas.com",
      link: "mailto:contacto@moijas.com",
    },
    {
      icono: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
      ),
      titulo: "Dirección",
      valor: "Lima, Perú",
      link: null,
    },
  ];

  const redesSociales = [
    {
      nombre: "Facebook",
      icono: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      link: "#",
    },
    {
      nombre: "Instagram",
      icono: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
      link: "#",
    },
    {
      nombre: "LinkedIn",
      icono: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      link: "#",
    },
  ];

  return (
    <section id="contacto" className="py-32 bg-background bg-pattern relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-sm font-bold text-verde-limon tracking-widest uppercase mb-4"
          >
            Hablemos
          </motion.h2>
          <motion.h3
            variants={fadeInUp}
            className="text-4xl md:text-6xl font-black text-foreground mb-6"
          >
            <span className="text-gradient">Contáctanos</span>
          </motion.h3>
          <motion.p
            variants={fadeInUp}
            className="text-xl text-text-muted max-w-2xl mx-auto"
          >
            Estamos listos para ser su aliado ambiental
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info de contacto */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="space-y-6"
          >
            {contactInfo.map((info) => (
              <motion.div
                key={info.titulo}
                variants={fadeInUp}
                className="flex items-center gap-6 bg-verde-bosque border border-verde-limon/10 rounded-2xl p-6 hover:border-verde-limon/30 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-verde-limon/10 rounded-xl flex items-center justify-center text-verde-limon shrink-0">
                  {info.icono}
                </div>
                <div>
                  <p className="text-sm text-text-muted mb-1">{info.titulo}</p>
                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-lg font-semibold text-foreground hover:text-verde-limon transition-colors"
                    >
                      {info.valor}
                    </a>
                  ) : (
                    <p className="text-lg font-semibold text-foreground">
                      {info.valor}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Redes sociales */}
            <motion.div variants={fadeInUp} className="pt-6">
              <p className="text-sm text-text-muted mb-4">Síguenos en</p>
              <div className="flex gap-4">
                {redesSociales.map((red) => (
                  <a
                    key={red.nombre}
                    href={red.link}
                    className="w-12 h-12 bg-verde-bosque border border-verde-limon/10 rounded-xl flex items-center justify-center text-text-muted hover:bg-verde-limon hover:text-verde-bosque hover:border-verde-limon transition-all duration-300"
                    aria-label={red.nombre}
                  >
                    {red.icono}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Mapa */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={scaleIn}
            className="relative"
          >
            <div className="bg-verde-bosque border border-verde-limon/10 rounded-3xl overflow-hidden h-full min-h-[400px]">
              {/* Placeholder del mapa - reemplazar con Google Maps embed cuando tengas la dirección */}
              <div className="w-full h-full bg-verde-bosque-light flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-verde-limon/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-10 h-10 text-verde-limon"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                  <p className="text-text-muted text-lg">
                    Mapa con ubicación
                    <br />
                    <span className="text-sm">(Se agregará con la dirección exacta)</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-verde-bosque border-t border-verde-limon/10 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image
              src="/moijas_logo.jpeg"
              alt="Corporación Moijas"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <span className="font-bold text-foreground">
              CORPORACIÓN MOIJAS
            </span>
          </div>
          <p className="text-text-muted text-sm text-center">
            © {new Date().getFullYear()} Corporación Moijas. Todos los derechos
            reservados.
          </p>
          <a
            href="#inicio"
            className="text-verde-limon hover:text-verde-limon-dark transition-colors text-sm font-medium"
          >
            Volver arriba ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

// Página principal
export default function Home() {
  return (
    <main className="bg-background relative overflow-x-clip">
      <FloatingRecyclingElements />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ValuesSection />
      <ServicesSection />
      <GallerySection />
      <ClientsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

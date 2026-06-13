import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Paintbrush,
  Shield,
  Scissors,
  Palette,
  ScanLine,
  Cpu,
  Volume2,
  Wrench,
  MapPin,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import PageHero from '../components/PageHero';

const services = [
  {
    icon: Paintbrush,
    title: 'Detallado Cerámico',
    slug: 'ceramico',
    desc: 'Protección cerámica de última generación que resguarda la pintura de tu vehículo con brillo y durabilidad excepcionales. Recubrimiento nanotecnológico de grado profesional.',
    features: ['Recubrimiento SiO2 de 9H', 'Protección UV y química', 'Efecto hidrofóbico permanente', 'Brillo espejo garantizado', 'Duración de hasta 5 años'],
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80',
  },
  {
    icon: Shield,
    title: 'PPF & Restauraciones',
    slug: 'ppf',
    desc: 'Paint Protection Film y corrección de pintura con estándares de perfección. Eliminamos imperfecciones y blindamos cada superficie contra el tiempo.',
    features: ['PPF SunTek / XPEL premium', 'Corrección multi-etapa', 'Pulido de precisión hologram-free', 'Protección contra impactos', 'Garantía de instalación'],
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80',
  },
  {
    icon: Scissors,
    title: 'Tapicería Premium',
    slug: 'tapiceria',
    desc: 'Interiores a medida con materiales de lujo seleccionados por maestros artesanos. Cuero, Alcantara y textiles exclusivos cosidos con precisión milimétrica.',
    features: ['Cuero Nappa y semi-anilina', 'Alcantara importada', 'Costura decorativa a medida', 'Aislamiento acústico interior', 'Diseño personalizado 3D'],
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',
  },
  {
    icon: Palette,
    title: 'Pintura & Repros Tuning',
    slug: 'pintura',
    desc: 'Acabados personalizados y réplicas de alta fidelidad que superan los estándares de fábrica. Colorimetría digital y aplicación controlada en cabina.',
    features: ['Colorimetría spectrophotometer', 'Cabina de pintura controlada', 'Acabados matte, satinado, cromado', 'Réplicas OEM de alta fidelidad', 'Clear coat cerámico'],
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
  },
  {
    icon: ScanLine,
    title: 'Escaneos 3D',
    slug: 'escaneos',
    desc: 'Digitalización de carrocería con precisión milimétrica para documentación, análisis dimensional y desarrollo de piezas a medida.',
    features: ['Artec Eva / Leo industrial', 'Nube de puntos de alta densidad', 'Modelado CAD paramétrico', 'Inspección dimensional', 'Documentación para seguros'],
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80',
  },
  {
    icon: Cpu,
    title: 'Mecatrónica',
    slug: 'mecatronica',
    desc: 'Diagnóstico y electrónica automotriz avanzada. Lectura, recalibración y reparación de sistemas complejos con tecnología de punta.',
    features: ['Diagnóstico OEM multi-marca', 'Recalibración de ECU / TCU', 'Codificación de módulos', 'Programación de llaves', 'Retroactividad de funciones'],
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
  },
  {
    icon: Volume2,
    title: 'Audio Car SQ',
    slug: 'audio',
    desc: 'Sound Quality de competencia e instalaciones premium que transforman la cabina en un escenario acústico inmersivo. Damping, tuning y arquitectura sonora.',
    features: ['Damping completo de cabina', 'Procesamiento DSP 32-bit', 'Instalación stealth personalizada', 'Tuning con RTA y oído experto', 'Marcas competencia-grade'],
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80',
  },
  {
    icon: Wrench,
    title: 'Fabricación CNC',
    slug: 'cnc',
    desc: 'Piezas personalizadas mecanizadas con precisión industrial. Del diseño CAD al acabado final, cada componente es una obra de ingeniería.',
    features: ['Centro de mecanizado 5 ejes', 'Aluminio, acero, titanio', 'Acabado superficial Ra 0.8', 'Anodizado y PVD', 'Prototipado rápido'],
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&q=80',
  },
  {
    icon: MapPin,
    title: 'GPS & Alarmas',
    slug: 'gps',
    desc: 'Seguridad vehicular inteligente y rastreo en tiempo real. Sistemas integrados con notificación inmediata y control desde tu dispositivo.',
    features: ['Rastreo GPS en tiempo real', 'Geocercas y alertas', 'Inmovilizador remoto', 'App de monitoreo 24/7', 'Integración con OEM'],
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Services() {
  return (
    <>
      <PageHero
        label="Nuestros Servicios"
        title="MAESTRÍA TÉCNICA"
        subtitle="Cada servicio es ejecutado con precisión artesanal y tecnología de vanguardia. No hay atajos cuando la excelencia es el estándar."
        bgImage="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80"
      />

      {/* ALL SERVICES */}
      <section className="py-24 md:py-32 bg-noir">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          {services.map((s, i) => {
            const Icon = s.icon;
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={s.slug}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={stagger}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  !isEven ? 'lg:direction-rtl' : ''
                }`}
              >
                <motion.div
                  variants={fadeUp}
                  custom={0}
                  className={!isEven ? 'lg:order-2' : ''}
                >
                  <div className="relative overflow-hidden group">
                    <motion.img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-72 md:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                      whileHover={{ scale: 1.03 }}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-noir/40 to-transparent" />
                    <div className="absolute top-4 left-4 bg-gold/10 backdrop-blur-sm border border-gold/20 px-4 py-2">
                      <span className="font-display text-gold tracking-wider text-sm">0{i + 1}</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={fadeUp} custom={1} className={!isEven ? 'lg:order-1' : ''}>
                  <Icon size={36} className="text-gold mb-4" />
                  <h3 className="font-display text-3xl md:text-4xl text-cream tracking-wide mb-4">
                    {s.title}
                  </h3>
                  <p className="font-body text-cream/60 text-sm leading-relaxed mb-6">
                    {s.desc}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <CheckCircle size={16} className="text-gold mt-0.5 flex-shrink-0" />
                        <span className="font-body text-cream/50 text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contacto"
                    className="inline-flex items-center gap-2 text-gold font-display tracking-wider hover:gap-3 transition-all duration-200"
                  >
                    SOLICITAR SERVICIO
                    <ArrowRight size={18} />
                  </Link>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal border-t border-steel/20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto px-6 text-center"
        >
          <h2 className="font-display text-3xl md:text-5xl text-cream tracking-wide mb-4">
            ¿NO ENCUENTRAS LO QUE BUSCAS?
          </h2>
          <p className="font-body text-cream/60 mb-8">
            Cada proyecto es diferente. Contáctanos y diseñamos una solución a la medida de tu vehículo.
          </p>
          <Link
            to="/contacto"
            className="inline-flex items-center gap-2 bg-gold text-noir font-display text-lg tracking-wider px-8 py-4 hover:bg-gold-dark transition-colors duration-200"
          >
            HABLAR CON UN EXPERTO
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>
    </>
  );
}

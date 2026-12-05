import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  Building2,
  Factory,
  Layers3,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Sparkles,
  SquareStack,
} from "lucide-react";

const whatsappUrl =
  "https://wa.me/919322236530?text=Hello%20Gayatri%20Art%2C%20I%27d%20like%20a%20quote%20for%20a%20signage%20project.";

const services = [
  {
    number: "01",
    title: "ACP Cladding & Fabrication",
    description:
      "Clean, contemporary cladding and made-to-measure fabrication for storefronts, façades and exterior branding.",
    icon: Layers3,
    image: "/projects/08-remedium-exterior.jpeg",
    imageAlt: "ACP façade cladding and illuminated signage by Gayatri Art",
  },
  {
    number: "02",
    title: "Acrylic Sign Boards",
    description:
      "Crisp, modern signage shaped to suit your identity, space and preferred finish.",
    icon: SquareStack,
    image: "/projects/13-ethics-realty.jpeg",
    imageAlt: "Acrylic and metallic interior lettering for Ethics Realty",
  },
  {
    number: "03",
    title: "LED Neon",
    description:
      "Vivid neon-style signage for shops, cafés, events, interiors and statement brand displays.",
    icon: Lightbulb,
    image: "/projects/19-kshitij-spaces-sign.jpeg",
    imageAlt: "Halo illuminated interior signage for Kshitij Spaces",
  },
  {
    number: "04",
    title: "S.S. Letters",
    description:
      "Premium dimensional stainless-steel lettering for façades, reception areas and interior brand walls.",
    icon: Sparkles,
    image: "/projects/12-luxury-emblem-sign.jpeg",
    imageAlt: "Precision fabricated illuminated stainless-steel emblem",
  },
  {
    number: "05",
    title: "Society Name Boards",
    description:
      "Entrance signs, building names, tower markers, directories and wayfinding for residential societies.",
    icon: Building2,
    image: "/projects/20-sai-raj-garden.jpeg",
    imageAlt: "Warm halo-lit society name board for Sai Raj Garden",
  },
  {
    number: "06",
    title: "Flex Printing",
    description:
      "Versatile flex prints for promotions, storefronts, events, banners and outdoor communication.",
    icon: Printer,
    image: "/projects/04-surya-wayfinding.jpeg",
    imageAlt: "Outdoor printed wayfinding sign for Surya Hospitals",
  },
  {
    number: "07",
    title: "Flex Glow Sign Boards",
    description:
      "Illuminated flex-face sign boards that keep your message visible and clear after dark.",
    icon: Factory,
    image: "/projects/06-lashkara-punjab.jpeg",
    imageAlt: "Illuminated restaurant fascia signage at night",
  },
];

const projects = [
  {
    image: "/projects/07-sahakar-avenue-day.jpeg",
    title: "Sahakar Avenue",
    category: "High-rise identity",
    alt: "Large illuminated Sahakar Avenue building letters",
    size: "wide",
    focal: "center",
  },
  {
    image: "/projects/02-sujani-jewellers.jpeg",
    title: "Sujani",
    category: "Retail storefront",
    alt: "Warm halo-lit jewellery store fascia",
    size: "tall",
    focal: "center",
  },
  {
    image: "/projects/03-surya-hospitals-night.jpeg",
    title: "Surya Hospitals",
    category: "Night visibility",
    alt: "Illuminated Surya Hospitals façade signage at night",
    size: "standard",
    focal: "center",
  },
  {
    image: "/projects/01-surya-hospitals-interior.jpeg",
    title: "Surya Hospitals",
    category: "Interior identity",
    alt: "Dimensional Surya Hospitals letters on a wood panel",
    size: "standard",
    focal: "center",
  },
  {
    image: "/projects/12-luxury-emblem-sign.jpeg",
    title: "Custom Emblem",
    category: "Precision fabrication",
    alt: "Close view of a dimensional illuminated crest sign",
    size: "tall",
    focal: "center",
  },
  {
    image: "/projects/21-kshitij-spaces-wall.jpeg",
    title: "Kshitij Spaces",
    category: "Interior branding",
    alt: "Dimensional Kshitij Spaces lobby wall installation",
    size: "wide",
    focal: "center",
  },
  {
    image: "/projects/08-remedium-exterior.jpeg",
    title: "Rremedium Specialities",
    category: "ACP façade",
    alt: "Modern ACP façade and illuminated Rremedium signage",
    size: "wide",
    focal: "center",
  },
  {
    image: "/projects/14-meena-house-exterior.jpeg",
    title: "Meena House",
    category: "Residential identity",
    alt: "Illuminated Meena House building name sign",
    size: "tall",
    focal: "bottom",
  },
  {
    image: "/projects/20-sai-raj-garden.jpeg",
    title: "Sai Raj Garden",
    category: "Society name board",
    alt: "Warm halo-lit Sai Raj Garden society sign",
    size: "tall",
    focal: "center",
  },
  {
    image: "/projects/10-remedium-interior.jpeg",
    title: "Rremedium Specialities",
    category: "Reception branding",
    alt: "Dimensional reception logo for Rremedium Specialities",
    size: "standard",
    focal: "center",
  },
  {
    image: "/projects/22-hrishabraj-spectrum-crane.jpeg",
    title: "H. Rishabhraj Spectrum",
    category: "At-height installation",
    alt: "Construction crane branding installed at height",
    size: "tall",
    focal: "top",
  },
  {
    image: "/projects/19-kshitij-spaces-sign.jpeg",
    title: "Kshitij Spaces",
    category: "Halo letters",
    alt: "Cool white halo-lit Kshitij Spaces letters",
    size: "wide",
    focal: "center",
  },
  {
    image: "/projects/17-sahakar-avenue-night.jpeg",
    title: "Sahakar Avenue",
    category: "Entrance feature",
    alt: "Illuminated Sahakar Avenue entrance under installation",
    size: "tall",
    focal: "center",
  },
  {
    image: "/projects/06-lashkara-punjab.jpeg",
    title: "Lashkara & Punjab",
    category: "Hospitality façade",
    alt: "Colourful illuminated restaurant fascia signs at night",
    size: "wide",
    focal: "center",
  },
  {
    image: "/projects/11-surya-hospitals-facade.jpeg",
    title: "Surya Hospitals",
    category: "Façade installation",
    alt: "Surya Hospitals letters being installed on a high-rise façade",
    size: "tall",
    focal: "center",
  },
  {
    image: "/projects/18-salangpur-tower.jpeg",
    title: "Salangpur",
    category: "Skyline signage",
    alt: "Salangpur tower with large rooftop identity signage",
    size: "tall",
    focal: "top",
  },
  {
    image: "/projects/13-ethics-realty.jpeg",
    title: "Ethics Realty",
    category: "Metal & acrylic",
    alt: "Gold and white dimensional Ethics Realty lettering",
    size: "standard",
    focal: "center",
  },
  {
    image: "/projects/05-spectrum-crane.jpeg",
    title: "Spectrum Virtucorp",
    category: "Industrial branding",
    alt: "Spectrum Virtucorp letters installed on a tower crane",
    size: "tall",
    focal: "top",
  },
  {
    image: "/projects/04-surya-wayfinding.jpeg",
    title: "Surya Hospitals",
    category: "Wayfinding",
    alt: "Outdoor Surya Hospitals directional sign",
    size: "tall",
    focal: "top",
  },
  {
    image: "/projects/09-remedium-medico.jpeg",
    title: "Rremedium Medico",
    category: "Printed fascia",
    alt: "Rremedium Medico printed storefront sign",
    size: "tall",
    focal: "top",
  },
  {
    image: "/projects/16-luxury-emblem-closeup.jpeg",
    title: "Custom Emblem",
    category: "Illuminated detail",
    alt: "Close-up of an illuminated dimensional crest",
    size: "tall",
    focal: "center",
  },
];

const process = [
  {
    number: "01",
    title: "Share your requirement",
    description:
      "Send us your reference, site photographs, preferred size and project location.",
  },
  {
    number: "02",
    title: "Choose the right solution",
    description:
      "We identify the right format, material, finish and lighting approach for your space.",
  },
  {
    number: "03",
    title: "Fabrication",
    description:
      "Your signage is produced with close attention to proportion, finish and practical site requirements.",
  },
  {
    number: "04",
    title: "Delivery & installation",
    description:
      "We coordinate completion, delivery and installation as agreed for your project.",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-dot" aria-hidden="true" />
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Gayatri Art home">
          <Image
            src="/brand/gayatri-art-logo.png"
            alt="Gayatri Art"
            width={664}
            height={131}
            priority
            unoptimized
          />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#work">Projects</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="header-cta"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          Start a project
          <ArrowDownRight />
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-poster-frame">
          <Image
            src="/gayatri-art-landing-black.png"
            alt="Gayatri Art signage, fabrication and printing beside the illuminated Sahakar Avenue entrance"
            fill
            priority
            unoptimized
            sizes="100vw"
          />
        </div>
        <div className="sr-only">
          <h1>Gayatri Art</h1>
          <p>Signage, fabrication and printing in Mumbai.</p>
        </div>
      </section>

      <section className="trust-rail" aria-label="Gayatri Art capabilities">
        <div className="trust-track">
          {[0, 1, 2].map((set) => (
            <div className="trust-set" key={set} aria-hidden={set > 0}>
              <span>Dimensional letters</span>
              <i />
              <span>Glow signage</span>
              <i />
              <span>ACP fabrication</span>
              <i />
              <span>Society signage</span>
              <i />
              <span>Flex printing</span>
              <i />
            </div>
          ))}
        </div>
      </section>

      <section className="intro-section">
        <div className="intro-kicker reveal">
          <Eyebrow>Make the first impression count</Eyebrow>
          <span>Est. in Mumbai · Made for everywhere</span>
        </div>
        <div className="intro-layout">
          <h2 className="reveal">
            Your name should
            <span>own the skyline.</span>
          </h2>
          <div className="intro-copy reveal">
            <p>
              We turn walls, storefronts and structures into memorable brand
              moments—using light, metal, acrylic, print and precise
              fabrication.
            </p>
            <div className="intro-tags" aria-label="Project qualities">
              <span>Sharp</span>
              <span>Site-specific</span>
              <span>Built to last</span>
            </div>
          </div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading reveal">
          <div>
            <Eyebrow>Selected installations · 01—21</Eyebrow>
            <h2>
              Proof that good work
              <span>speaks in light.</span>
            </h2>
          </div>
          <p>
            Healthcare, hospitality, real estate, retail and residential
            identities—each engineered for its own surface, distance and
            moment.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              className="project-card"
              data-size={project.size}
              data-focal={project.focal}
              key={`${project.image}-${index}`}
            >
              <div className="project-media">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  unoptimized
                  loading="lazy"
                  sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 31vw"
                />
                <div className="project-index">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <ArrowDownRight className="project-arrow" aria-hidden="true" />
              </div>
              <div className="project-caption">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
              </div>
            </article>
          ))}
        </div>

        <div className="work-outro reveal">
          <span>Different scales. Same obsession with finish.</span>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            Discuss your site <ArrowRight />
          </a>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="services-intro reveal">
          <div>
            <Eyebrow>What we build</Eyebrow>
            <h2>
              One studio.
              <span>Every way to be seen.</span>
            </h2>
          </div>
          <p>
            We choose the form, finish and lighting around your brand, viewing
            distance and site—not from a fixed catalogue.
          </p>
        </div>

        <div className="services-list">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.number}>
                <div className="service-photo">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    unoptimized
                    loading="lazy"
                    sizes="(max-width: 700px) 88vw, 31vw"
                  />
                </div>
                <div className="service-card-main">
                  <div className="service-card-top">
                    <span>{service.number}</span>
                    <div className="service-icon">
                      <Icon />
                    </div>
                  </div>
                  <div className="service-card-copy">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <ArrowDownRight className="service-arrow" aria-hidden="true" />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="statement-section">
        <div className="statement-image">
          <Image
            src="/projects/21-kshitij-spaces-wall.jpeg"
            alt="Kshitij Spaces dimensional interior wall branding"
            fill
            unoptimized
            loading="lazy"
            sizes="(max-width: 900px) 100vw, 52vw"
          />
          <span className="statement-stamp" aria-hidden="true">
            <Sparkles />
            Form meets finish
          </span>
        </div>
        <div className="statement-copy reveal">
          <Eyebrow>Precision is the personality</Eyebrow>
          <h2>
            Not decoration.
            <span>Identity, engineered.</span>
          </h2>
          <p>
            The right sign looks inevitable in its setting. We balance scale,
            structure, illumination, finish and viewing distance so the result
            belongs to the architecture—and stays unmistakably yours.
          </p>
          <div className="capability-list">
            <span>Indoor & outdoor</span>
            <span>Custom-built</span>
            <span>Lit & non-lit</span>
            <span>Mumbai & pan-India</span>
          </div>
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="process-heading reveal">
          <Eyebrow>How we work</Eyebrow>
          <h2>
            From first thought
            <span>to final glow.</span>
          </h2>
        </div>
        <div className="process-layout">
          <div className="process-photo-stack">
            <div className="process-photo process-photo-main">
              <Image
                src="/projects/17-sahakar-avenue-night.jpeg"
                alt="Sahakar Avenue entrance signage during installation"
                fill
                unoptimized
                loading="lazy"
                sizes="(max-width: 900px) 88vw, 38vw"
              />
            </div>
            <div className="process-photo process-photo-small">
              <Image
                src="/projects/02-sujani-jewellers.jpeg"
                alt="Retail fascia sign being finished on site"
                fill
                unoptimized
                loading="lazy"
                sizes="(max-width: 900px) 32vw, 13vw"
              />
            </div>
            <div className="process-orbit" aria-hidden="true">
              <span>Concept · Craft · Install ·</span>
              <Factory />
            </div>
          </div>
          <ol className="process-list">
            {process.map((step) => (
              <li key={step.number}>
                <span className="process-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <ArrowDownRight aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-topline">
          <Eyebrow>Ready when you are</Eyebrow>
          <span>Dahisar East · Mumbai · India</span>
        </div>
        <div className="contact-main">
          <div className="contact-pitch reveal">
            <h2>
              Let&apos;s make your name
              <span>impossible to ignore.</span>
            </h2>
            <p>
              Send us the site, approximate size and your reference. We&apos;ll help
              shape the right material, light and finish for it.
            </p>
            <div className="contact-actions">
              <a
                className="button button-dark"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle />
                WhatsApp Gayatri Art
              </a>
              <a className="button button-outline-dark" href="tel:+919322236530">
                <Phone />
                +91 93222 36530
              </a>
            </div>
            <p className="contact-tip">
              Tip: include a site photograph for the fastest recommendation.
            </p>
          </div>

          <address className="contact-card reveal">
            <a href="tel:+919322236530" className="contact-row">
              <span className="contact-row-icon">
                <Phone />
              </span>
              <span>
                <small>Phone</small>
                +91 93222 36530
                <em>+91 81088 04729</em>
              </span>
              <ArrowDownRight />
            </a>
            <a href="mailto:gayatriart@gmail.com" className="contact-row">
              <span className="contact-row-icon">
                <Mail />
              </span>
              <span>
                <small>Email</small>
                gayatriart@gmail.com
              </span>
              <ArrowDownRight />
            </a>
            <a
              href="https://maps.google.com/?q=Shop+No+10+Shivneri+Nagar+CS+Road+Dahisar+East+Mumbai+400068"
              target="_blank"
              rel="noreferrer"
              className="contact-row"
            >
              <span className="contact-row-icon">
                <MapPin />
              </span>
              <span>
                <small>Visit us</small>
                Shop No. 10, Shivneri Nagar, C.S. Road, near Vidhya Mandir
                School, Dahisar (East), Mumbai 400 068
              </span>
              <ArrowDownRight />
            </a>
          </address>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand">
          <Image
            src="/brand/gayatri-art-logo.png"
            alt="Gayatri Art"
            width={664}
            height={131}
            unoptimized
          />
          <p>Signage · Fabrication · Printing</p>
        </div>
        <div className="footer-links">
          <a href="#work">Projects</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-meta">
          <span>GSTIN: 27CDQPJ1634Q1ZV</span>
          <span>© 2026 Gayatri Art. All rights reserved.</span>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Gayatri Art on WhatsApp"
      >
        <MessageCircle />
        <span>Get a quote</span>
      </a>
    </main>
  );
}

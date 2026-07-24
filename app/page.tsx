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

import { Button } from "@/components/ui/button";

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
      "We help identify a suitable format, material, finish and lighting approach for your space.",
  },
  {
    number: "03",
    title: "Fabrication",
    description:
      "Your signage is produced with attention to proportion, finish and practical site requirements.",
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
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>

        <Button asChild size="sm" className="header-cta">
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            Get a quote
            <ArrowDownRight />
          </a>
        </Button>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />

        <div className="hero-copy">
          <Eyebrow>Mumbai-based · Projects across India</Eyebrow>
          <h1>
            Signs made
            <span>to stand out.</span>
          </h1>
          <p>
            Custom sign boards, illuminated letters, ACP façades and print
            solutions for businesses, buildings and societies.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg">
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                Start your project
                <ArrowRight />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#work">
                Explore our work
                <ArrowDownRight />
              </a>
            </Button>
          </div>
          <div className="hero-footnote" aria-label="Core capabilities">
            <span>Signage</span>
            <span>Fabrication</span>
            <span>Printing</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Featured Gayatri Art projects">
          <div className="hero-image hero-image-primary">
            <Image
              src="/projects/07-sahakar-avenue-day.jpeg"
              alt="Large illuminated Sahakar Avenue signage by Gayatri Art"
              fill
              priority
              unoptimized
              sizes="(max-width: 900px) 92vw, 49vw"
            />
            <div className="image-shade" />
            <div className="image-label">
              <span>Featured build</span>
              <strong>Sahakar Avenue</strong>
            </div>
          </div>
          <div className="hero-image hero-image-detail">
            <Image
              src="/projects/12-luxury-emblem-sign.jpeg"
              alt="Illuminated fabricated emblem detail"
              fill
              priority
              unoptimized
              sizes="(max-width: 900px) 38vw, 18vw"
            />
          </div>
          <div className="hero-image hero-image-night">
            <Image
              src="/projects/03-surya-hospitals-night.jpeg"
              alt="Surya Hospitals signage illuminated at night"
              fill
              priority
              unoptimized
              sizes="(max-width: 900px) 44vw, 20vw"
            />
          </div>
          <div className="hero-location">
            <MapPin />
            <span>
              Fabricated in Mumbai
              <strong>Installed across India</strong>
            </span>
          </div>
        </div>

        <a className="scroll-cue" href="#work" aria-label="Scroll to selected work">
          <span>Scroll to explore</span>
          <ArrowDownRight />
        </a>
      </section>

      <section className="trust-rail" aria-label="Gayatri Art capabilities">
        <div className="trust-track">
          {[0, 1].map((set) => (
            <div className="trust-set" key={set} aria-hidden={set === 1}>
              <span>Dimensional letters</span>
              <i />
              <span>Glow sign boards</span>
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

      <section className="work-section" id="work">
        <div className="section-heading">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2>
              Built for every
              <span>kind of space.</span>
            </h2>
          </div>
          <p>
            From high-rise identity signs and hospital façades to retail
            fronts, reception walls and residential name boards, our work
            spans different scales, surfaces and lighting styles.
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
              <Image
                src={project.image}
                alt={project.alt}
                fill
                unoptimized
                loading="lazy"
                sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 31vw"
              />
              <div className="project-overlay" />
              <div className="project-index">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div className="project-caption">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
              </div>
              <ArrowDownRight className="project-arrow" aria-hidden="true" />
            </article>
          ))}
        </div>

        <p className="portfolio-note">
          Selected work across healthcare, retail, hospitality, real estate and
          residential spaces.
        </p>
      </section>

      <section className="services-section" id="services">
        <div className="services-intro">
          <div>
            <Eyebrow>What we make</Eyebrow>
            <h2>
              Everything your brand
              <span>needs to be seen.</span>
            </h2>
          </div>
          <p>
            Need a combination of materials or finishes? We shape the solution
            around your site, visibility and requirement.
          </p>
        </div>

        <div className="services-grid">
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
                    sizes="(max-width: 700px) 88vw, (max-width: 1100px) 43vw, 28vw"
                  />
                  <div className="service-photo-shade" />
                </div>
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
            sizes="(max-width: 900px) 100vw, 48vw"
          />
          <div className="statement-image-shade" />
          <span className="statement-stamp">
            <Sparkles />
            Custom built
          </span>
        </div>
        <div className="statement-copy">
          <Eyebrow>Built to belong</Eyebrow>
          <h2>
            One studio.
            <span>Many ways to make an impression.</span>
          </h2>
          <p>
            Every site is different. We consider viewing distance, placement,
            material, lighting and finish to create signage that belongs in its
            setting—whether it sits above a shopfront, across a building façade
            or inside a reception.
          </p>
          <div className="capability-list">
            <span>Indoor & outdoor</span>
            <span>Custom-built</span>
            <span>Illuminated & non-illuminated</span>
            <span>Mumbai & pan-India projects</span>
          </div>
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="process-heading">
          <Eyebrow>How it works</Eyebrow>
          <h2>
            From idea
            <span>to installation.</span>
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
                sizes="(max-width: 900px) 88vw, 36vw"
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
            <div className="process-badge">
              <Factory />
              <span>
                Concept
                <strong>Craft</strong>
                Install
              </span>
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
        <div className="contact-glow" aria-hidden="true" />
        <div className="contact-topline">
          <Eyebrow>Let&apos;s make something visible</Eyebrow>
          <span>Mumbai · India</span>
        </div>
        <div className="contact-main">
          <div className="contact-pitch">
            <h2>
              Have a sign in mind?
              <span>Let&apos;s bring it to life.</span>
            </h2>
            <p>
              Tell us what you need and where it needs to go. Share a photograph
              or reference to begin the conversation.
            </p>
            <div className="contact-actions">
              <Button asChild size="lg">
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle />
                  WhatsApp Gayatri Art
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="tel:+919322236530">
                  <Phone />
                  Call +91 93222 36530
                </a>
              </Button>
            </div>
            <p className="contact-tip">
              For quicker assistance, include your location, approximate size
              and a site photograph.
            </p>
          </div>

          <address className="contact-card">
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
          <a href="#work">Work</a>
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

"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronRight,
  Hammer,
  MapPin,
  Menu,
  Phone,
  Play,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import { media } from "@/lib/media";

const whatsappUrl =
  "https://wa.me/27721040249?text=Hello%20Car%20Park%20Shading%2C%20I%20would%20like%20to%20enquire%20about%20your%20shade%20solutions%20and%20request%20a%20quotation.";

const services = [
  { title: "Carports", image: "/images/cps-project-46.webp", description: "Steel-framed carports in shade net, IBR or polycarbonate to protect vehicles from sun and hail." },
  { title: "Cantilever Carports", image: "/images/cps-project-37.webp", description: "Post-free frontage with single-sided support — maximum space for parking and manoeuvring." },
  { title: "Freestyle Membrane Structures", image: "/images/cps-project-49.webp", description: "Striking tensile shade sails and membranes for patios, schools, courts and car parks." },
  { title: "Blinds", image: "/images/cps-project-22.webp", description: "PVC and canvas roll-up blinds that enclose lapas, patios and restaurants against wind and rain." },
  { title: "Pool Covers", image: "/images/cps-project-32.webp", description: "Durable safety and solar pool covers that keep water clean and children safe." },
  { title: "Chicken Houses", image: "/images/cps-project-12.webp", description: "Ventilated poultry housing with adjustable curtain blinds for healthy, productive flocks." },
  { title: "Sheds", image: "/images/cps-project-11.webp", description: "Storage sheds and workshops built to size for tools, equipment and stock." },
  { title: "Tents & Enclosed Structures", image: "/images/cps-project-13.webp", description: "Custom tents, marquees and fully enclosed PVC structures for events and business." },
  { title: "Special Systems", image: "/images/cps-project-24.webp", description: "Gates, slatted fencing, truck tarps and bespoke steel solutions designed for your site." },
];

const categories = ["All", "Carports", "Membrane Structures", "Blinds & Enclosures", "Pool Covers", "Chicken Houses", "Sheds", "Tents & Enclosed Structures", "Custom Fabrication"];

export default function SitePage() {
  const reduceMotion = useReducedMotion();
  const [navSolid, setNavSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [videoOpen, setVideoOpen] = useState<number | null>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");
  const [selectedService, setSelectedService] = useState("");

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || lightbox !== null || videoOpen !== null ? "hidden" : "";
  }, [menuOpen, lightbox, videoOpen]);

  const filteredProjects =
    category === "All"
      ? media.projects
      : media.projects.filter((project) => project.category === category);

  function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormStatus("loading");
    setFormError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const service = String(data.get("service") || "").trim();
    const location = String(data.get("location") || "").trim();
    const description = String(data.get("description") || "").trim();
    const message = [
      "Hello Car Park Shading, I would like to request a quotation.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Service: ${service}`,
      `Location: ${location}`,
      "",
      `Project description: ${description}`,
    ].join("\n");

    window.open(`https://wa.me/27721040249?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setFormStatus("success");
    setSelectedService("");
    form.reset();
  }

  const reveal = reduceMotion ? {} : {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <>
      <header className={`nav-shell ${navSolid ? "nav-solid" : ""}`}>
        <div className="nav-inner">
          <a href="#home" className="brand" aria-label="Car Park Shading home">
            <Image src={media.logo} alt="Car Park Shading" width={54} height={54} loading="eager" decoding="async" />
            <span>CAR PARK <b>SHADING</b></span>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About Us</a>
            <a href="#projects">Our Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="quote-button desktop-quote" href="#contact">Get a free quote</a>
          <button className="menu-button" type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={25} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button>
          <nav>
            {["Home", "Services", "About Us", "Our Projects", "Contact"].map((item) => (
              <a key={item} href={`#${item === "Home" ? "home" : item === "About Us" ? "about" : item === "Our Projects" ? "projects" : item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                {item}<ChevronRight />
              </a>
            ))}
          </nav>
          <div className="mobile-menu-actions">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Get a free quote</a>
          </div>
        </div>
      )}

      <main>
        <section id="home" className="hero">
          <Image src={media.hero} alt="Custom shade structure installation" fill width={1312} height={784} loading="eager" fetchPriority="high" decoding="async" placeholder="blur" blurDataURL={media.imagePlaceholder} sizes="100vw" className="hero-image" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <motion.p {...reveal} className="eyebrow light">Premium shade solutions | Pretoria, South Africa</motion.p>
            <motion.h1 {...reveal}>Engineered Shade.<br /><em>Designed to Last.</em></motion.h1>
            <motion.p {...reveal} className="hero-copy">
              Premium carports, architectural shade structures and custom outdoor solutions. Designed, manufactured and installed with precision across South Africa.
            </motion.p>
            <motion.div {...reveal} className="hero-actions">
              <a className="button button-gold" href="#services">Explore our solutions <ArrowRight size={17} /></a>
              <a className="button button-outline" href="#contact">Request a free quote</a>
            </motion.div>
            <motion.div {...reveal} className="location"><MapPin size={15} /> Based in Pretoria. Installing nationwide.</motion.div>
          </div>
          <a href="#services" className="scroll-indicator" aria-label="Scroll to services"><span>Explore</span><i /></a>
        </section>

        <section className="trust-strip" aria-label="Our strengths">
          <div><Hammer /><span>Custom Manufactured<br /><b>Solutions</b></span></div>
          <div><ShieldCheck /><span>Quality<br /><b>Materials</b></span></div>
          <div><Building2 /><span>Professional<br /><b>Installation</b></span></div>
          <div><Truck /><span>Nationwide<br /><b>Coverage</b></span></div>
        </section>

        <section id="services" className="section services-section">
          <motion.div {...reveal} className="section-heading">
            <p className="eyebrow">What we do</p>
            <h2>Complete Shade Solutions.<br /><em>Built Around Your Needs.</em></h2>
            <p>From residential carports to large commercial shade structures, we design and manufacture solutions tailored to your space.</p>
          </motion.div>
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.article key={service.title} {...reveal} className={`service-card ${index < 3 ? "service-featured" : ""}`}>
                <Image src={service.image} alt={`${service.title} service by Car Park Shading`} fill width={1600} height={1200} loading="lazy" decoding="async" placeholder="blur" blurDataURL={media.imagePlaceholder} sizes={index < 3 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"} />
                <div className="service-shade" />
                <div className="service-content">
                  <span>0{index + 1}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div>
                    <a href="#contact" onClick={() => setSelectedService(service.title)}>Explore service <ArrowRight size={15} /></a>
                    <a href={`https://wa.me/27721040249?text=${encodeURIComponent(`Hello Car Park Shading, I would like a quotation for ${service.title}.`)}`} target="_blank" rel="noopener noreferrer" aria-label={`Request a quote for ${service.title}`}><Phone size={15} /></a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="about" className="about-section">
          <motion.div {...reveal} className="about-image">
            <Image src={media.about} alt="Completed Car Park Shading membrane installation" fill width={1080} height={812} loading="lazy" decoding="async" placeholder="blur" blurDataURL={media.imagePlaceholder} sizes="(max-width: 900px) 100vw, 50vw" />
            <span>Manufactured &amp; installed<br />with precision</span>
          </motion.div>
          <motion.div {...reveal} className="about-content">
            <p className="eyebrow">About Car Park Shading</p>
            <h2>Craftsmanship That Creates <em>Lasting Protection.</em></h2>
            <p className="about-lead">Car Park Shading is a Pretoria-based manufacturer and installer of premium outdoor shade and shelter solutions.</p>
            <p>From the initial site assessment and design through fabrication and installation, we manage the process from start to finish.</p>
            <div className="values">
              <div><b>01</b><span><strong>Made to measure</strong><small>Custom-designed for your requirements.</small></span></div>
              <div><b>02</b><span><strong>Quality materials</strong><small>Durable frames and UV-resistant fabrics.</small></span></div>
              <div><b>03</b><span><strong>Nationwide installation</strong><small>Based in Mabopane / Rosslyn, Pretoria.</small></span></div>
            </div>
            <a className="text-link" href="#projects">Discover our work <ArrowRight size={16} /></a>
          </motion.div>
        </section>

        <section id="projects" className="section projects-section">
          <motion.div {...reveal} className="section-heading row-heading">
            <div><p className="eyebrow">Our work</p><h2>Built in the Field.<br /><em>Proven by Our Projects.</em></h2></div>
            <p>Photographs of completed CPS installations, organized by service so you can explore the work most relevant to your project.</p>
          </motion.div>
          <div className="filters" role="group" aria-label="Filter projects">
            {categories.map((item) => (
              <button type="button" className={category === item ? "active" : ""} onClick={() => setCategory(item)} key={item}>{item}</button>
            ))}
          </div>
          <motion.div layout className="project-grid">
            {filteredProjects.map((project) => {
              const originalIndex = media.projects.findIndex((item) => item.src === project.src);
              return (
                <motion.button
                  key={project.src}
                  layout
                  type="button"
                  className={`project-item ${project.aspect}`}
                  onClick={() => setLightbox(originalIndex)}
                  aria-label={`View ${project.title}`}
                >
                  <Image src={project.src} alt={`Completed ${project.category} project: ${project.title}`} fill width={1600} height={1200} loading="lazy" decoding="async" placeholder="blur" blurDataURL={media.imagePlaceholder} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                  <span><small>{project.category}</small><strong>{project.title}</strong><i><ArrowRight size={16} /></i></span>
                </motion.button>
              );
            })}
          </motion.div>
        </section>

        {lightbox !== null && (
          <div className="lightbox" role="dialog" aria-modal="true" aria-label="Project photograph" onClick={() => setLightbox(null)}>
            <button type="button" onClick={() => setLightbox(null)} aria-label="Close project photograph"><X /></button>
            <div onClick={(event) => event.stopPropagation()}>
              <Image src={media.projects[lightbox].src} alt={`Large view of ${media.projects[lightbox].title}`} fill width={1600} height={1200} loading="lazy" decoding="async" placeholder="blur" blurDataURL={media.imagePlaceholder} sizes="90vw" />
              <span>{media.projects[lightbox].category} — {media.projects[lightbox].title}</span>
            </div>
          </div>
        )}

        <section className="video-section">
          <motion.div {...reveal} className="video-heading">
            <p className="eyebrow light">CPS in action</p>
            <h2>See the Difference<br /><em>in Every Detail.</em></h2>
          </motion.div>
          <div className="video-grid">
            {media.videos.map((video, index) => (
              <motion.button key={video.src} {...reveal} type="button" className="video-card" onClick={() => setVideoOpen(index)}>
                <Image src={video.poster} alt={`Preview of Car Park Shading project video ${index + 1}`} fill width={1280} height={720} loading="lazy" decoding="async" placeholder="blur" blurDataURL={media.imagePlaceholder} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                <span><i><Play fill="currentColor" size={18} /></i><small>Project video {index + 1}</small></span>
              </motion.button>
            ))}
          </div>
        </section>

        {videoOpen !== null && (
          <div className="video-modal" role="dialog" aria-modal="true" aria-label="Project video" onClick={() => setVideoOpen(null)}>
            <button type="button" onClick={() => setVideoOpen(null)} aria-label="Close video"><X /></button>
            <div onClick={(event) => event.stopPropagation()}>
              <video controls autoPlay playsInline preload="metadata" poster={media.videos[videoOpen].poster}>
                <source src={media.videos[videoOpen].src} type="video/mp4" />
              </video>
            </div>
          </div>
        )}

        <section className="nationwide section">
          <motion.div {...reveal} className="nationwide-copy">
            <p className="eyebrow">Nationwide service</p>
            <h2>Local Expertise.<br /><em>Nationwide Reach.</em></h2>
            <p>Based in Mabopane / Rosslyn, Pretoria, we provide custom shade and shelter installations across all nine provinces.</p>
            <a className="text-link" href="#contact">Plan your installation <ArrowRight size={16} /></a>
          </motion.div>
          <motion.div {...reveal} className="map-panel" aria-label="Service coverage across South Africa">
            <div className="map-outline" aria-hidden="true" />
            <div className="province-grid">
              {["Gauteng", "Limpopo", "North West", "Mpumalanga", "Free State", "KwaZulu-Natal", "Northern Cape", "Eastern Cape", "Western Cape"].map((province) => <span key={province}>{province}</span>)}
            </div>
          </motion.div>
        </section>

        <section className="cta-section">
          <Image src={media.cta} alt="Premium outdoor shade enclosure by Car Park Shading" fill width={540} height={405} loading="lazy" decoding="async" placeholder="blur" blurDataURL={media.imagePlaceholder} sizes="100vw" />
          <div />
          <motion.div {...reveal}>
            <p className="eyebrow light">Start your project</p>
            <h2>Your Space Deserves<br /><em>Better Protection.</em></h2>
            <p>Let&apos;s design a shade solution that works for your property, business or project.</p>
            <div><a className="button button-gold" href="#contact">Request a free quote</a><a className="button button-outline" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Chat with our team</a></div>
          </motion.div>
        </section>

        <section id="contact" className="contact-section section">
          <motion.div {...reveal} className="contact-copy">
            <p className="eyebrow">Get in touch</p>
            <h2>Let&apos;s Build Something<br /><em>That Lasts.</em></h2>
            <p>Tell us about your project. Our team will help you find the right solution and provide a tailored quotation.</p>
            <div className="contact-details">
              <a href="tel:+27721040249"><Phone /><span><small>Phone / WhatsApp</small><strong>072 104 0249</strong></span></a>
              <div><MapPin /><span><small>Location</small><strong>Mabopane / Rosslyn, Pretoria</strong></span></div>
              <div><Truck /><span><small>Service coverage</small><strong>Nationwide installation</strong></span></div>
            </div>
          </motion.div>
          <motion.div {...reveal} className="form-wrap">
            {formStatus === "success" ? (
              <div className="form-success" role="status"><Check /><h3>WhatsApp opened.</h3><p>Send the prepared message in WhatsApp to complete your quote request.</p><button type="button" onClick={() => setFormStatus("idle")}>Send another request</button></div>
            ) : (
              <form onSubmit={submitQuote}>
                <div className="field-grid">
                  <label><span>Full name *</span><input name="name" required minLength={2} maxLength={100} placeholder="Your name" /></label>
                  <label><span>Phone number *</span><input name="phone" required minLength={7} maxLength={30} type="tel" placeholder="072 000 0000" /></label>
                  <label><span>Email address *</span><input name="email" required maxLength={254} type="email" placeholder="you@example.com" /></label>
                  <label><span>Service required *</span><select name="service" required value={selectedService} onChange={(event) => setSelectedService(event.target.value)}><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label>
                </div>
                <label><span>Project location *</span><input name="location" required minLength={2} maxLength={150} placeholder="Town or province" /></label>
                <label><span>Project description *</span><textarea name="description" required minLength={10} maxLength={3000} rows={5} placeholder="Tell us about the size, space and intended use..." /></label>
                {formStatus === "error" && <p className="form-error" role="alert">{formError}</p>}
                <button className="submit-button" type="submit" disabled={formStatus === "loading"}>{formStatus === "loading" ? "Submitting..." : "Submit quote request"}<ArrowRight size={17} /></button>
              </form>
            )}
          </motion.div>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div className="footer-brand"><Image src={media.logo} alt="Car Park Shading" width={78} height={78} loading="lazy" decoding="async" /><p>Premium, custom-manufactured shade and shelter solutions across South Africa.</p></div>
          <div><h3>Navigation</h3><a href="#home">Home</a><a href="#services">Services</a><a href="#about">About Us</a><a href="#projects">Our Projects</a><a href="#contact">Contact</a></div>
          <div><h3>Services</h3>{services.map((service) => <a href="#services" key={service.title}>{service.title}</a>)}</div>
          <div><h3>Contact</h3><a href="tel:+27721040249">072 104 0249</a><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a><p>Mabopane / Rosslyn<br />Pretoria, South Africa</p></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Car Park Shading. All Rights Reserved.</span><b>Shade Today. A Brighter Tomorrow.</b></div>
        <p className="footer-credit">Design &amp; hosted by{" "}
          <a href="https://sihleb.co.za" target="_blank" rel="noopener noreferrer">SihleB Digital Studio</a>
        </p>
      </footer>

      <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with Car Park Shading on WhatsApp">
        <Phone size={21} /><span>WhatsApp</span>
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Car Park Shading",
            telephone: "+27721040249",
            address: { "@type": "PostalAddress", addressLocality: "Pretoria", addressRegion: "Gauteng", addressCountry: "ZA" },
            areaServed: "South Africa",
          }),
        }}
      />
    </>
  );
}

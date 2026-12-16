const { useState, useEffect, useRef } = React;

const PHONE_HREF = "tel:+97317280083";
const PHONE = "+973 1728 0083";
const EMAIL = "support@deliverypointbh.com";
const MYDP = "https://mydp.deliverypointbh.com/login";
const WHATSAPP = "https://wa.me/97317280083";

const domestic = [
  { icon: "⚡", title: "Bullet Delivery", text: "Instant door-to-door service. Your shipment is transported in three hours or less.", tag: "3 hours or less", featured: true },
  { icon: "☀", title: "Same Day Delivery", text: "For orders you want delivered by the end of the day. Pick up before 12 PM and we deliver the same day.", tag: "Pick up before 12 PM" },
  { icon: "📅", title: "Next Day Delivery", text: "Our most cost-effective option, ideal for bulk deliveries and planned orders within 24 hours.", tag: "Pick up before 4 PM" },
  { icon: "🚚", title: "Dedicated Service", text: "Special requirements? We tailor the logistics to your needs, from schedule to vehicle." },
  { icon: "🧭", title: "Concierge Service", text: "A dedicated driver who handles errands and special tasks alongside standard delivery." },
];

const freight = [
  { icon: "🚛", title: "Land Freight", text: "PTL (part truckload), LTL (less than truckload) and FTL (full truckload), including temperature-controlled options." },
  { icon: "✈", title: "Air Freight", text: "Access to major global routes, so you can balance speed and cost for each shipment." },
  { icon: "🌊", title: "Sea Freight", text: "Secure container shipping to major ports worldwide, including consolidation for mixed loads." },
];

const solutions = [
  { icon: "📦", title: "Courier", text: "Send a package across the globe quickly. Choose the mode of transport that suits your deadline." },
  { icon: "🛡", title: "Customs Clearance", text: "We clear shipments through all Bahrain entry points, including the Causeway and the airport." },
  { icon: "🏭", title: "Storage & Warehousing", text: "A modern warehouse facility in the Kingdom to store your shipments before they go out." },
  { icon: "📍", title: "Last Mile Solutions", text: "Break bulk, distribution, express customs clearance and pick and pack, for lower costs and clearer tracking." },
  { icon: "⚙", title: "Fulfilment", text: "We manage the full cycle, from order placement and storage through to final delivery." },
  { icon: "🔁", title: "Reverse Logistics", text: "Returns and collections handled with the same care as outbound deliveries." },
];

const tickerItems = [
  "Bullet delivery", "Same day", "Next day", "Customs clearance", "Air freight",
  "Sea freight", "Land freight", "Warehousing", "Fulfilment", "Reverse logistics",
];

/* ---------- Animation building blocks (no libraries) ---------- */

// Fades/slides children in once they scroll into view.
function Reveal({ children, delay = 0, y = 40, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { el.classList.add("in"); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add("in"); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}s`, "--y": `${y}px` }}>
      {children}
    </div>
  );
}

// Words slide up one after another.
function SplitText({ text, className = "", delay = 0, stagger = 0.07 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="split-word" aria-hidden="true">
          <span className="split-inner" style={{ animationDelay: `${delay + i * stagger}s` }}>{word}</span>
          &nbsp;
        </span>
      ))}
    </span>
  );
}

function GradientText({ children, className = "" }) {
  return <span className={`gradient-text ${className}`}>{children}</span>;
}

// Connected particle field on a canvas.
function Particles({ color = "39,170,225", accent = "215,223,35" }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0, height = 0, particles = [], frame;

    const make = () => {
      const count = Math.min(90, Math.floor((width * height) / 16000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.6,
        c: Math.random() > 0.8 ? accent : color,
      }));
    };
    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width; height = rect.height;
      canvas.width = width * dpr; canvas.height = height * dpr;
      canvas.style.width = width + "px"; canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      make();
    };
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(${color},${(1 - d / 130) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        ctx.fillStyle = `rgba(${p.c},0.85)`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduce) frame = requestAnimationFrame(draw);
    };
    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); };
  }, [color, accent]);
  return <canvas ref={canvasRef} className="particles" aria-hidden="true" />;
}

// Card with a light that follows the cursor.
function SpotlightCard({ children, className = "", tone = "light" }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} className={`spot-card spot-${tone} ${className}`} onMouseMove={onMove}>
      {children}
    </div>
  );
}

// Button gently pulled toward the cursor.
function MagneticButton({ as = "a", className = "", children, ...props }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.28;
    const y = (e.clientY - r.top - r.height / 2) * 0.35;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => { ref.current.style.transform = "translate(0px, 0px)"; };
  return React.createElement(
    as,
    { ref, className: `magnetic ${className}`, onMouseMove: onMove, onMouseLeave: reset, ...props },
    children
  );
}

// Number counts up when scrolled into view.
function CountUp({ to, decimals = 0, suffix = "", duration = 2000 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const el = ref.current;
    let raf, started = false;
    const run = () => {
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        setValue(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) { started = true; run(); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);
  const text = decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString("en-US");
  return <span ref={ref}>{text}{suffix}</span>;
}

// Endless ticker.
function Marquee({ items, speed = 38 }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track" style={{ animationDuration: `${speed}s` }}>
        {loop.map((item, i) => (
          <span key={i} className="marquee-item">{item}<i className="marquee-dot" /></span>
        ))}
      </div>
    </div>
  );
}

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}


/* ---------- Glass-theme ambient layers ---------- */

// Soft drifting colour orbs behind everything.
function BackgroundOrbs() {
  return (
    <div className="bg-orbs" aria-hidden="true">
      <span /><span /><span /><span />
    </div>
  );
}

// Glow that trails the cursor (desktop only).
function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const el = ref.current;
    let x = window.innerWidth / 2, y = window.innerHeight / 2, tx = x, ty = y, raf;
    const move = (e) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move, { passive: true });
    loop();
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

// Panel that tilts toward the cursor and shows a moving glare.
function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateX(${-py * 9}deg) rotateY(${px * 11}deg) scale(1.015)`;
    ref.current.style.setProperty("--gx", `${(px + 0.5) * 100}%`);
    ref.current.style.setProperty("--gy", `${(py + 0.5) * 100}%`);
  };
  const reset = () => { ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)"; };
  return (
    <div ref={ref} className={`tilt ${className}`} onMouseMove={onMove} onMouseLeave={reset}>
      {children}
    </div>
  );
}

/* ---------- Page sections ---------- */

function Navbar() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const links = [
    ["About", "#about"], ["Domestic", "#domestic"], ["International", "#international"],
    ["Solutions", "#solutions"], ["Contact", "#contact"],
  ];
  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#top" className="nav-logo" aria-label="Delivery Point home">
          <img src="img/logo-white.png" alt="Delivery Point Logistics Services" />
        </a>
        <button className={`nav-toggle ${open ? "open" : ""}`} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={`nav-links ${open ? "show" : ""}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} className="nav-link" onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href={MYDP} target="_blank" rel="noopener" className="btn btn-ghost btn-sm">Track shipment</a>
          <a href="#contact" className="btn btn-brand btn-sm" onClick={() => setOpen(false)}>Get a quote</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />
      <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
      <Particles />
      <div className="container hero-content">
        <span className="eyebrow fade-up" style={{ animationDelay: "0s" }}>
          <i className="pulse-dot" /> Logistics across the Kingdom of Bahrain
        </span>

        <h1 className="hero-title">
          <SplitText text="Faster Than" delay={0.2} />
          <br />
          <span className="fade-blur" style={{ display: "inline-block", animationDelay: "0.7s" }}>
            <GradientText>What You Think.</GradientText>
          </span>
        </h1>

        <p className="lead fade-up" style={{ animationDelay: "1.1s" }}>
          Bullet, same-day and next-day delivery across Bahrain, plus freight, customs clearance and warehousing for businesses that need to move.
        </p>

        <div className="cta-row fade-up" style={{ animationDelay: "1.3s" }}>
          <MagneticButton href="#contact" className="btn btn-lime btn-lg">Request a free quote</MagneticButton>
          <MagneticButton href={MYDP} target="_blank" rel="noopener" className="btn btn-ghost btn-lg">Track your shipment</MagneticButton>
        </div>

        <div className="cutoffs">
          {[
            ["3 hrs", "Bullet delivery, door to door"],
            ["12 PM", "Same-day pickup cut-off"],
            ["4 PM", "Next-day pickup cut-off"],
          ].map(([big, small], i) => (
            <div key={big} className="cutoff fade-up" style={{ animationDelay: `${1.5 + i * 0.12}s` }}>
              <strong>{big}</strong>
              <span>{small}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-float glass fade-up" style={{ animationDelay: "1.8s" }} aria-hidden="true">
        <div className="float-top"><i className="pulse-dot" /> Live tracking</div>
        <strong>Bullet delivery · On the way</strong>
        <div className="float-bar"><span /></div>
        <small>Powered by MyDP</small>
      </div>

      <div className="scroll-cue fade-in" style={{ animationDelay: "2s" }} aria-hidden="true">
        <span />
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats" aria-label="Company figures">
      <div className="container stats-grid">
        <Reveal className="stat">
          <div className="num"><CountUp to={5000} suffix="+" /></div>
          <div className="label">Happy clients</div>
        </Reveal>
        <Reveal delay={0.1} className="stat">
          <div className="num"><CountUp to={4.5} decimals={1} suffix="M+" /></div>
          <div className="label">Shipments completed</div>
        </Reveal>
        <Reveal delay={0.2} className="stat">
          <div className="num">4.6<span className="star">★</span></div>
          <div className="label">Average customer rating</div>
        </Reveal>
        <Reveal delay={0.3} className="stat">
          <div className="num">2018</div>
          <div className="label">Locally founded in Bahrain</div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el || !imgRef.current) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh - r.top) / (vh + r.height), 0), 1);
      imgRef.current.style.transform = `translateY(${-8 + 16 * p}%)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="section" id="about" ref={sectionRef}>
      <div className="container split">
        <Reveal className="media-wrap">
          <TiltCard className="media">
            <img ref={imgRef} src="img/brand-panel.jpg" alt="Delivery Point brand artwork" loading="lazy" />
          </TiltCard>
          <div className="badge">
            <strong>Since 2018</strong>
            <span>Tubli, Kingdom of Bahrain</span>
          </div>
        </Reveal>
        <div>
          <Reveal><span className="kicker">About us</span></Reveal>
          <Reveal delay={0.1}><h2 className="section-title">A trusted logistics partner in Bahrain since 2018.</h2></Reveal>
          <Reveal delay={0.2}>
            <p className="lead-dark">Delivery Point Logistics Services was formally established in 2018 to give our strategic partners a dependable logistics solution, one that makes it simple to move their products and services.</p>
            <p className="lead-dark">We are a locally founded company. Our team of innovators and driven professionals manages a growing fleet built to meet rising demand, and we aim to make the complex world of logistics simpler for every client.</p>
          </Reveal>
          <ul className="checks">
            {[
              "Locally founded, with a team that knows the Kingdom",
              "Domestic delivery, international freight and customs in one place",
              "Real-time tracking through the MyDP client portal",
            ].map((t, i) => (
              <Reveal key={t} delay={0.3 + i * 0.1}>
                <li><span className="check">✓</span>{t}</li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Domestic() {
  return (
    <section className="section section-alt" id="domestic">
      <div className="container">
        <Reveal className="section-head center">
          <span className="kicker">Domestic delivery</span>
          <h2 className="section-title">Deliveries across the Kingdom, seven days a week.</h2>
          <p className="section-lead">Choose the speed that fits your shipment. Four packages cover everything from urgent parcels to bulk orders.</p>
        </Reveal>
        <div className="grid grid-3 grid-center">
          {domestic.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 0.1} className="grid-cell">
              <SpotlightCard tone={c.featured ? "dark" : "light"} className={`tile ${c.featured ? "tile-featured" : ""}`}>
                <div className="chip">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                {c.tag && <span className="tag">{c.tag}</span>}
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function International() {
  return (
    <section className="section" id="international">
      <div className="container split">
        <div>
          <Reveal><span className="kicker">International freight</span></Reveal>
          <Reveal delay={0.1}><h2 className="section-title">From Bahrain to the world. Your shipments, safe everywhere.</h2></Reveal>
          <Reveal delay={0.2}><p className="lead-dark">Inbound and outbound freight by land, air and sea, with secure handling from origin to destination.</p></Reveal>
          <div className="rows">
            {freight.map((f, i) => (
              <Reveal key={f.title} delay={0.1 * i}>
                <div className="row-item">
                  <div className="chip">{f.icon}</div>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="media-wrap" y={60}>
          <TiltCard className="media media-tall">
            <img src="img/brand-panel.jpg" alt="Delivery Point freight network visual" loading="lazy" />
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}

function Solutions() {
  return (
    <section className="section section-alt" id="solutions">
      <div className="container">
        <Reveal className="section-head center">
          <span className="kicker">Solutions</span>
          <h2 className="section-title">Logistics beyond the delivery.</h2>
          <p className="section-lead">Customs, storage and end-to-end fulfilment, managed by one partner.</p>
        </Reveal>
        <div className="grid grid-3">
          {solutions.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.1} className="grid-cell">
              <SpotlightCard className="tile">
                <div className="chip">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Track() {
  return (
    <section className="track">
      <div className="container track-inner">
        <Reveal>
          <span className="kicker">Client portal</span>
          <h3>Already shipping with us?</h3>
          <p>Log in to MyDP to follow your shipments in real time.</p>
        </Reveal>
        <Reveal delay={0.15}>
          <MagneticButton href={MYDP} target="_blank" rel="noopener" className="btn btn-lime btn-lg">Track or log in →</MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const onSubmit = (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const name = f.name.value.trim();
    const email = f.email.value.trim();
    const service = f.service.value;
    if (!name || !email || !service || !f.email.checkValidity()) {
      f.reportValidity();
      return;
    }
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Mobile: ${f.phone.value.trim() || "-"}`,
      `Service: ${service}`,
      "",
      f.message.value.trim(),
    ].join("\n");
    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(`Quote request: ${service} (${name})`)}` +
      `&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="section" id="contact">
      <div className="container split contact-grid">
        <div>
          <Reveal><span className="kicker">Get a quote</span></Reveal>
          <Reveal delay={0.1}><h2 className="section-title">Request a free quote.</h2></Reveal>
          <Reveal delay={0.2}><p className="lead-dark">Have a question about pricing or a service? Tell us what you need and we will come back with a clear, tailored solution.</p></Reveal>
          {[
            { href: PHONE_HREF, label: "Call us for any query", value: PHONE, icon: "📞" },
            { href: WHATSAPP, label: "Message us on WhatsApp", value: "Chat with our team", icon: "💬", external: true },
            { href: `mailto:${EMAIL}`, label: "Email", value: EMAIL, icon: "✉" },
          ].map((c, i) => (
            <Reveal key={c.label} delay={0.2 + i * 0.1}>
              <a className="direct" href={c.href} target={c.external ? "_blank" : undefined} rel={c.external ? "noopener" : undefined}>
                <span className="direct-icon">{c.icon}</span>
                <span>
                  <small>{c.label}</small>
                  <strong>{c.value}</strong>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <form className="quote-card" onSubmit={onSubmit}>
            <div className="form-grid">
              <label><span>Full name</span><input name="name" type="text" autoComplete="name" required /></label>
              <label><span>Email</span><input name="email" type="email" autoComplete="email" required /></label>
              <label><span>Mobile</span><input name="phone" type="tel" autoComplete="tel" /></label>
              <label>
                <span>Service</span>
                <select name="service" required defaultValue="">
                  <option value="" disabled>Choose a service</option>
                  <option>Domestic delivery</option>
                  <option>International freight</option>
                  <option>Customs clearance</option>
                  <option>Warehousing &amp; storage</option>
                  <option>Fulfilment</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="full">
                <span>Message</span>
                <textarea name="message" rows="4" placeholder="Tell us about your shipment: route, size, frequency, timing." />
              </label>
              <div className="full">
                <MagneticButton as="button" type="submit" className="btn btn-brand btn-block">Send request</MagneticButton>
                <p className="form-note">Opens your email app with your request addressed to our team.</p>
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <img className="footer-logo" src="img/logo-white.png" alt="Delivery Point Logistics Services" />
          <p>Locally founded logistics for businesses and individuals across Bahrain and beyond.</p>
          <p><a href="https://goo.gl/maps/zHrwZMbtmCbui4xV7" target="_blank" rel="noopener">Office W0469, Road 117, Block 701, Tubli, Kingdom of Bahrain</a></p>
          <p><a href={PHONE_HREF}>{PHONE}</a></p>
          <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <div className="socials">
            <a href="https://www.instagram.com/deliverypointbh/" target="_blank" rel="noopener" aria-label="Instagram">IG</a>
            <a href="https://linkedin.com/company/delivery-point-logistics-services" target="_blank" rel="noopener" aria-label="LinkedIn">in</a>
            <a href="https://www.facebook.com/DeliveryPointt.bh/" target="_blank" rel="noopener" aria-label="Facebook">f</a>
            <a href={WHATSAPP} target="_blank" rel="noopener" aria-label="WhatsApp">wa</a>
          </div>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li><a href="#domestic">Domestic delivery</a></li>
            <li><a href="#international">Air freight</a></li>
            <li><a href="#international">Sea freight</a></li>
            <li><a href="#international">Land freight</a></li>
            <li><a href="#solutions">Customs clearance</a></li>
          </ul>
        </div>
        <div>
          <h4>Solutions</h4>
          <ul>
            <li><a href="#solutions">Storage &amp; warehousing</a></li>
            <li><a href="#solutions">Last mile</a></li>
            <li><a href="#solutions">Fulfilment</a></li>
            <li><a href="#solutions">Reverse logistics</a></li>
          </ul>
        </div>
        <div>
          <h4>Quick links</h4>
          <ul>
            <li><a href="#about">About us</a></li>
            <li><a href="#domestic">Delivery speeds</a></li>
            <li><a href={MYDP} target="_blank" rel="noopener">Login to MyDP</a></li>
            <li><a href="#contact">Contact &amp; quotes</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Delivery Point Logistics Services. All rights reserved.</span>
        <span>Kingdom of Bahrain</span>
      </div>
    </footer>
  );
}

function App() {
  const barRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <BackgroundOrbs />
      <CursorGlow />
      <div className="progress" ref={barRef} aria-hidden="true" />
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="topbar">
        <div className="container topbar-inner">
          <div>
            <a href={PHONE_HREF}>{PHONE}</a>
            <span className="sep">|</span>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <div>
            <span>Tubli, Kingdom of Bahrain</span>
            <span className="sep">|</span>
            <a href={MYDP} target="_blank" rel="noopener">Login to MyDP</a>
          </div>
        </div>
      </div>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee items={tickerItems} />
        <Stats />
        <About />
        <Domestic />
        <International />
        <Solutions />
        <Track />
        <Contact />
      </main>
      <Footer />
      <a className="wa-float" href={WHATSAPP} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">wa</a>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

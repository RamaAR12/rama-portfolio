import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type PointerEvent } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ExternalLink,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sparkles,
  Sun,
  ArrowUp,
  X,
} from "lucide-react";
import { content, projectMedia, type Lang } from "@/content";

const gameTargets = [
  { id: "contrast", x: 14, y: 24 },
  { id: "alignment", x: 73, y: 18 },
  { id: "hierarchy", x: 48, y: 45 },
  { id: "consistency", x: 82, y: 73 },
  { id: "balance", x: 24, y: 76 },
] as const;

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "ar" || fromUrl === "en") return fromUrl;
  return localStorage.getItem("rama-lang") === "ar" ? "ar" : "en";
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Home() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = content[lang];
  const isAr = lang === "ar";
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("rama-theme") === "dark");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [gameStarted, setGameStarted] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [player, setPlayer] = useState({ x: 50, y: 84 });
  const [collectedTargets, setCollectedTargets] = useState<string[]>([]);
  const gameBoardRef = useRef<HTMLDivElement>(null);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastCollected = collectedTargets[collectedTargets.length - 1] as (typeof gameTargets)[number]["id"] | undefined;

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = isAr ? "rtl" : "ltr";
    document.title = t.meta.title;
    localStorage.setItem("rama-lang", lang);
    const url = new URL(window.location.href);
    if (isAr) url.searchParams.set("lang", "ar");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("rama-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHeaderScrolled(y > 24);
      if (Math.abs(y - lastY) > 6) {
        setHeaderHidden(window.innerWidth <= 800 && y > lastY && y > 160);
        lastY = y;
      }
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setShowBackToTop(window.scrollY > 560);
      setScrollProgress(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: 0.12 });
    document.querySelectorAll(".scroll-reveal").forEach((element) => observer.observe(element));
    return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);

  const playerRef = useRef(player);
  const glideTargetRef = useRef<{ x: number; y: number } | null>(null);
  const glideFrameRef = useRef(0);
  const clampPoint = (x: number, y: number) => ({ x: Math.min(94, Math.max(6, x)), y: Math.min(90, Math.max(10, y)) });

  const glideStep = () => {
    const target = glideTargetRef.current;
    const current = playerRef.current;
    if (!target) { glideFrameRef.current = 0; return; }
    const dx = target.x - current.x;
    const dy = target.y - current.y;
    const distance = Math.hypot(dx, dy);
    const speed = Math.max(1.2, Math.min(3, distance * 0.12));
    const arrived = distance <= speed;
    const next = arrived ? target : { x: current.x + (dx / distance) * speed, y: current.y + (dy / distance) * speed };
    playerRef.current = next;
    setPlayer(next);
    if (arrived) { glideTargetRef.current = null; glideFrameRef.current = 0; return; }
    glideFrameRef.current = requestAnimationFrame(glideStep);
  };

  const glideTo = (x: number, y: number) => {
    if (!gameStarted || gameWon) return;
    glideTargetRef.current = clampPoint(x, y);
    if (!glideFrameRef.current) glideFrameRef.current = requestAnimationFrame(glideStep);
  };

  const movePlayerBy = (dx: number, dy: number) => {
    const base = glideTargetRef.current ?? playerRef.current;
    glideTo(base.x + dx, base.y + dy);
  };

  useEffect(() => () => cancelAnimationFrame(glideFrameRef.current), []);

  const handleBoardPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.type === "pointermove" && (event.pointerType !== "mouse" || event.buttons !== 1)) return;
    if ((event.target as HTMLElement).closest(".game-start")) return;
    const rect = event.currentTarget.getBoundingClientRect();
    glideTo(((event.clientX - rect.left) / rect.width) * 100, ((event.clientY - rect.top) / rect.height) * 100);
  };

  const handleGameKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const key = event.key.toLowerCase();
    const moves: Record<string, { x: number; y: number }> = { arrowleft: { x: -6, y: 0 }, a: { x: -6, y: 0 }, arrowright: { x: 6, y: 0 }, d: { x: 6, y: 0 }, arrowup: { x: 0, y: -6 }, w: { x: 0, y: -6 }, arrowdown: { x: 0, y: 6 }, s: { x: 0, y: 6 } };
    const move = moves[key];
    if (!move || !gameStarted || gameWon) return;
    event.preventDefault();
    movePlayerBy(move.x, move.y);
  };

  useEffect(() => {
    if (!gameStarted || gameWon) return;
    const hit = gameTargets.find((target) => !collectedTargets.includes(target.id) && Math.abs(target.x - player.x) < 8 && Math.abs(target.y - player.y) < 8);
    if (hit) {
      const next = [...collectedTargets, hit.id];
      setCollectedTargets(next);
      if (next.length === gameTargets.length) setGameWon(true);
    }
  }, [player, collectedTargets, gameStarted, gameWon]);

  const startGame = () => { gameBoardRef.current?.focus({ preventScroll: true }); cancelAnimationFrame(glideFrameRef.current); glideFrameRef.current = 0; glideTargetRef.current = null; playerRef.current = { x: 50, y: 84 }; setGameStarted(true); setGameWon(false); setPlayer({ x: 50, y: 84 }); setCollectedTargets([]); };
  const goToTarget = (target: { x: number; y: number }) => { if (!gameStarted || gameWon) startGame(); else glideTo(target.x, target.y); };
  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setFormStatus("sending");
    try {
      const response = await fetch("https://formspree.io/f/xnpnngqz", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Form submission failed");
      form.reset();
      setFormStatus("success");
    } catch {
      setFormStatus("error");
    }
  };

  const formMessage = formStatus === "success" ? t.contact.success : formStatus === "error" ? t.contact.error : t.contact.idle;

  return (
    <main className="site-shell">
      <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${scrollProgress}%` }} /></div>
      <div className="grain" aria-hidden="true" />
      <header className={`site-header ${headerScrolled ? "is-scrolled" : ""} ${headerHidden && !menuOpen ? "is-hidden" : ""}`}>
        <a className="brand" href="#top" aria-label={t.meta.homeLabel}>
          <span className="brand-mark">RA</span>
          <span className="brand-word">{t.brand}</span>
        </a>
        <nav className={`desktop-nav ${menuOpen ? "mobile-nav-open" : ""}`} aria-label={t.nav.label}>
          <a href="#approach" onClick={() => setMenuOpen(false)}>{t.nav.about}</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>{t.nav.work}</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>{t.nav.contact}</a>
        </nav>
        <div className="header-actions">
          <a className="availability" href="mailto:ramraddadi8@gmail.com"><span />{t.availability}</a>
          <button className="language-toggle" onClick={() => setLang(isAr ? "en" : "ar")} aria-label={t.langToggle.aria} lang={isAr ? "en" : "ar"}>{t.langToggle.label}</button>
          <button className="theme-toggle" onClick={() => setDarkMode((current) => !current)} aria-label={darkMode ? t.theme.toLight : t.theme.toDark} title={darkMode ? t.theme.light : t.theme.dark}>{darkMode ? <Sun size={15} /> : <Moon size={15} />}</button>
          <button className="menu-toggle" aria-label={menuOpen ? t.menu.close : t.menu.open} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow reveal"><span className="eyebrow-dot" />{t.hero.eyebrow}</div>
          <h1 className="hero-title reveal reveal-delay-1">{t.hero.titleBefore}<em>{t.hero.titleEm}</em><br />{t.hero.titleAfter}<span className="hero-period">.</span></h1>
          <p className="hero-description reveal reveal-delay-2">{t.hero.description}</p>
          <div className="hero-actions reveal reveal-delay-3">
            <button className="button button-primary" onClick={() => scrollToId("work")}>{t.hero.explore} <ArrowDownRight className="flip-rtl" size={17} /></button>
            <a className="text-link" href="/assets/Rama-Alraddadi-CV.pdf" target="_blank" rel="noreferrer">{t.hero.resume} <ExternalLink className="flip-rtl" size={14} /></a>
          </div>
        </div>
        <div className="hero-orbit" aria-label={t.hero.orbitLabel}>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="orbit-core"><Sparkles size={20} /><strong>RA</strong><span>UI/UX DESIGNER</span></div>
          {(["top", "right", "bottom"] as const).map((position, index) => (
            <div className={`orbit-label orbit-label-${position}`} key={position}><i>0{index + 1}</i><span>{t.hero.principles[index].title}</span><small>{t.hero.principles[index].note}</small></div>
          ))}
        </div>
        <div className="hero-foot">
          <span>{t.hero.scroll}</span>
          <div className="scroll-line"><span /></div>
          <span>01 / 04</span>
        </div>
      </section>

      <section className="intro-section container-wide scroll-reveal" id="approach">
        <div className="section-kicker">{t.intro.kicker}</div>
        <div className="intro-grid">
          <h2>{t.intro.titleA}<br /><span>{t.intro.titleB}</span></h2>
          <div className="intro-copy">
            <p>{t.intro.body}</p>
            <div className="stat-row">{t.intro.stats.map((stat) => <div key={stat.value + stat.label[0]}><strong>{stat.value}</strong><span>{stat.label[0]}<br />{stat.label[1]}</span></div>)}</div>
          </div>
        </div>
      </section>

      <section className="experience-section container-wide scroll-reveal" id="experience">
        <div className="section-heading experience-heading"><div><div className="section-kicker">{t.experience.kicker}</div><h2>{t.experience.titleA}<br /><span>{t.experience.titleB}</span></h2></div><p className="section-note">{t.experience.note}</p></div>
        <div className="experience-list">{t.experience.items.map((item) => <div className="experience-row" key={item.company}><span className="experience-period">{item.period}</span><div><h3>{item.role}</h3><p className="experience-company">{item.company}</p><p className="experience-detail">{item.detail}</p></div></div>)}</div>
        <div className="skill-strip"><span className="skill-label">{t.experience.skillsLabel}</span><div className="skill-list">{t.experience.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
      </section>

      <section className="work-section container-wide scroll-reveal" id="work">
        <div className="section-heading">
          <div><div className="section-kicker">{t.work.kicker}</div><h2>{t.work.titleA}<br /><span>{t.work.titleB}</span></h2></div>
          <p className="section-note">{t.work.note}</p>
        </div>
        <div className="project-grid">
          {projectMedia.map((media, index) => {
            const project = t.work.projects[index];
            return (
              <a className={`project-card ${media.accent} scroll-reveal`} data-cta={t.work.viewCase} href={media.link} target="_blank" rel="noreferrer" key={media.number}>
                <div className="project-image-wrap"><img src={media.image} alt={`${project.title} — ${t.work.imageAlt}`} /><span className="project-number">{media.number}</span><span className="project-arrow"><ArrowUpRight className="flip-rtl" size={20} /></span></div>
                <div className="project-meta"><div><h3>{project.title}</h3><p>{project.subtitle}</p></div><span className="project-type">{project.type}</span></div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="game-section container-wide scroll-reveal" aria-label={t.game.sectionLabel}>
        <div className="game-header"><div><div className="section-kicker">{t.game.kicker}</div><h2>{t.game.titleA}<span>{t.game.titleB}</span></h2></div><div className="game-score"><span>{collectedTargets.length} / {gameTargets.length} {t.game.collected}</span><strong>{gameWon ? t.game.won : t.game.name}</strong></div></div>
        <div ref={gameBoardRef} onKeyDown={handleGameKey} onPointerDown={handleBoardPointer} onPointerMove={handleBoardPointer} className={`game-board ${gameStarted ? "is-live" : ""}`} tabIndex={0} aria-label={t.game.boardLabel}>
          <div className="game-grid-lines" aria-hidden="true" />
          <div className="game-instructions">{gameWon ? t.game.wonText : gameStarted && lastCollected ? <><strong>{t.game.targets[lastCollected]}</strong> · {t.game.notes[lastCollected]}</> : gameStarted ? t.game.live : t.game.idle}</div>
          <div className="game-player" style={{ left: `${player.x}%`, top: `${player.y}%` }}><span>RA</span></div>
          {gameTargets.map((target) => <button key={target.id} className={`game-target ${collectedTargets.includes(target.id) ? "is-collected" : ""}`} style={{ left: `${target.x}%`, top: `${target.y}%` }} onClick={() => goToTarget(target)} aria-label={`${t.game.collect} ${t.game.targets[target.id]}`}><span>{t.game.targets[target.id]}</span></button>)}
          {!gameStarted || gameWon ? <button className="game-start" onClick={startGame}>{gameWon ? t.game.again : t.game.start}<ArrowUpRight className="flip-rtl" size={17} /></button> : null}
        </div>
        <p className="game-helper">{t.game.helper}</p>
      </section>

      <footer className="site-footer container-wide scroll-reveal" id="contact">
        <div className="footer-top"><div className="section-kicker">{t.contact.kicker}</div><h2>{t.contact.titleA}<br /><a href="mailto:ramraddadi8@gmail.com">{t.contact.titleB}<span>.</span></a></h2></div>
        <div className="contact-form-intro"><span className="form-badge">{t.contact.badge}</span><p>{t.contact.intro}</p></div>
        <form className="contact-form" onSubmit={handleContactSubmit}>
          <div className="form-field"><label htmlFor="name">{t.contact.name}</label><input id="name" name="name" type="text" placeholder={t.contact.namePh} required /></div>
          <div className="form-field"><label htmlFor="email">{t.contact.email}</label><input id="email" name="email" type="email" dir="ltr" placeholder={t.contact.emailPh} required /></div>
          <div className="form-field form-field-wide"><label htmlFor="message">{t.contact.message}</label><textarea id="message" name="message" rows={4} placeholder={t.contact.messagePh} required /></div>
          <div className="form-submit-row"><button className="button button-primary" type="submit" disabled={formStatus === "sending"}>{formStatus === "sending" ? t.contact.sending : t.contact.send}<ArrowUpRight className="flip-rtl" size={17} /></button><span>{formMessage}</span></div>
          {formStatus === "success" ? <div className="form-success" role="status"><span>✓</span><div><strong>{t.contact.successTitle}</strong><small>{t.contact.successNote}</small></div></div> : null}
        </form>
        <div className="footer-bottom"><div className="footer-contact-block"><span className="footer-mini-label">{t.contact.getInTouch}</span><a className="footer-email" href="mailto:ramraddadi8@gmail.com"><Mail size={16} />ramraddadi8@gmail.com</a><a className="footer-phone" href="tel:+966561303056"><bdi dir="ltr">+966 56 130 3056</bdi> · {t.contact.location}</a></div><div className="footer-middle"><span className="footer-mini-label">{t.contact.findMe}</span><div className="socials"><a href="https://www.linkedin.com/in/rama-alraddadi-386870290" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href="https://www.behance.net/ramaraddadi" target="_blank" rel="noreferrer" aria-label="Behance"><span className="behance-icon">Bē</span></a></div></div><div className="footer-meta"><span className="footer-status"><span />{t.availability}</span><span className="copyright">{t.contact.copyright[0]}</span></div></div>
      </footer>
      <button className={`back-to-top ${showBackToTop ? "is-visible" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label={t.contact.topAria}><ArrowUp size={16} /><span>{t.contact.top}</span></button>
    </main>
  );
}

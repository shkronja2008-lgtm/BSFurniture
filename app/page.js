import Image from "next/image";
import Header from "./components/Header";
import Gallery from "./components/Gallery";
import Reveal from "./components/Reveal";
import {
  Armchair,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Hammer,
  Info,
  LayoutGrid,
  MapPin,
  PenTool,
  Phone,
  Ruler,
  Wardrobe,
} from "./components/icons";
import heroImg from "../public/images/hero.jpg";
import aboutImg from "../public/images/about.jpg";

const PHONE_DISPLAY = "+383 45 321 061";
const PHONE_HREF = "tel:+38345321061";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Rruga%20Xhelal%20Mitrovica%2C%20Prishtin%C3%AB%2010000";

const PILLARS = [
  {
    title: "Rehati",
    icon: <Armchair size={21} />,
    text: "Hapësira të qeta, me përmasa që ftojnë dhe sipërfaqe të këndshme për përdorim të përditshëm.",
  },
  {
    title: "Dizajn",
    icon: <PenTool size={21} />,
    text: "Linja të thjeshta, përmasa të balancuara dhe ngjyra të ngrohta që përputhen me shtëpinë tuaj.",
  },
  {
    title: "Funksionalitet",
    icon: <LayoutGrid size={21} />,
    text: "Çdo centimetër i menduar: ruajtje praktike, hapje të lehta dhe zgjidhje që ia lehtësojnë ditën.",
  },
];

const SVC_CUSTOM = [
  "Kuzhina dhe dollapë kuzhine",
  "Dollapë TV, rafte dhe njësi muri",
  "Tavolina pune dhe biblioteka",
  "Mobilje për dhoma gjumi dhe korridore",
];

const SVC_WARDROBE = [
  "Garderoba të integruara deri në tavan",
  "Dyer rrëshqitëse ose me hapje",
  "Sirtarë, rafte, shufra dhe ndarje të planifikuara",
  "Montim i rregullt dhe i pastër në shtëpinë tuaj",
];

const STEPS = [
  {
    title: "Kontakt",
    icon: <Phone size={20} />,
    text: "Na telefononi dhe tregoni shkurtimisht çfarë keni në mendje: dhoma, lloji i mobiljes dhe afati që synoni.",
  },
  {
    title: "Matje",
    icon: <Ruler size={20} />,
    text: "Marrim përmasat e sakta të hapësirës tuaj dhe shohim nga afër kushtet — muret, dyshemenë dhe instalimet.",
  },
  {
    title: "Dizajn",
    icon: <PenTool size={20} />,
    text: "Përgatisim zgjidhjen, materialet dhe përmasat, dhe i harmonizojmë me ju përpara se të nisë ndërtimi.",
  },
  {
    title: "Montim",
    icon: <Hammer size={20} />,
    text: "Ndërtojmë mobiljet në punishte dhe i montojmë në hapësirën tuaj, duke lënë gjithçka të rregullt pas vetes.",
  },
];

const FOOTER_LINKS = [
  { href: "#rreth-nesh", label: "Rreth nesh" },
  { href: "#sherbimet", label: "Shërbimet" },
  { href: "#galeria", label: "Galeria" },
  { href: "#si-funksionon", label: "Si funksionon" },
  { href: "#kontakti", label: "Kontakti" },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#permbajtja">
        Kalo te përmbajtja
      </a>

      <Header />
      <Reveal />

      <main id="permbajtja" tabIndex={-1}>
        {/* HERO */}
        <section className="hero" id="kreu" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div className="hero__copy">
              <p className="eyebrow">Karpenteria &amp; mobiljet sipas masës · Prishtinë</p>
              <h1 id="hero-title">
                Mobilje sipas <em>masës suaj</em>
              </h1>
              <p className="hero__lead">
                Nga kuzhinat dhe garderobat te dollapët dhe raftet — projektojmë dhe ndërtojmë
                mobilje që përshtaten saktësisht me hapësirën tuaj.
              </p>
              <div className="hero__cta">
                <a className="btn btn--primary" href={PHONE_HREF}>
                  <Phone size={19} /> Na telefononi
                </a>
                <a className="btn btn--ghost" href="#galeria">
                  Shiko galerinë <ArrowRight size={18} />
                </a>
              </div>
              <ul className="hero__meta">
                <li>15 vjet përvojë</li>
                <li>Prishtinë</li>
                <li>E Hënë – E Shtunë · 09:00 – 18:00</li>
              </ul>
            </div>

            <div className="hero__media" data-reveal>
              <div className="hero__frame">
                <Image
                  src={heroImg}
                  alt="Kuzhinë e ndritshme me dollapë lisi sipas masës dhe tavolinë druri — imazh ilustrues"
                  priority
                  sizes="(min-width: 1000px) 48vw, (min-width: 640px) 92vw, 100vw"
                />
              </div>
              <div className="hero__badge" aria-hidden="true">
                <strong>15</strong>
                <span>
                  vjet
                  <br />
                  përvojë
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* RRETH NESH */}
        <section className="section about" id="rreth-nesh" aria-labelledby="about-title">
          <div className="container about__grid">
            <div className="about__media" data-reveal>
              <div className="about__frame">
                <Image
                  src={aboutImg}
                  alt="Duart e një karpentieri duke planifikuar një dërrasë lisi në punishte — imazh ilustrues"
                  sizes="(min-width: 1000px) 42vw, 100vw"
                />
              </div>
            </div>

            <div className="about__copy">
              <div className="section-head" data-reveal>
                <p className="eyebrow">Rreth nesh</p>
                <h2 id="about-title">
                  15 vjet përvojë, <em>punë e bërë me kujdes</em>
                </h2>
                <p>
                  BS Furniture është një punishte karpenterie në Prishtinë me 15 vjet përvojë në
                  projektimin dhe ndërtimin e mobiljeve sipas masës.
                </p>
                <p>
                  Punojmë nga hapësira juaj drejt zgjidhjes: dëgjojmë si i përdorni dhomat tuaja
                  dhe mendojmë çdo detaj — nga përmasat dhe materialet deri te dorezat dhe
                  përfundimet. Rezultati është mobilje që bashkojnë rehatinë, dizajnin dhe
                  funksionalitetin.
                </p>
              </div>

              <ul className="pillars">
                {PILLARS.map((p, i) => (
                  <li
                    className="pillar"
                    key={p.title}
                    data-reveal
                    style={{ "--d": `${i * 90}ms` }}
                  >
                    <span className="pillar__icon" aria-hidden="true">
                      {p.icon}
                    </span>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SHERBIMET */}
        <section className="section services" id="sherbimet" aria-labelledby="services-title">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Shërbimet</p>
              <h2 id="services-title">
                Çfarë ndërtojmë <em>për ju</em>
              </h2>
              <p>
                Përqendrohemi te dy gjërat që bëjmë më mirë: mobiljet sipas masës dhe garderobat
                — nga matja e parë deri te montimi përfundimtar.
              </p>
            </div>

            <div className="services__grid">
              <article className="svc-card" data-reveal>
                <div className="svc-card__top">
                  <span className="svc-card__icon" aria-hidden="true">
                    <Ruler size={26} />
                  </span>
                  <span className="svc-card__num" aria-hidden="true">
                    01
                  </span>
                </div>
                <h3>Ndërtim mobiljesh sipas masës</h3>
                <p>
                  Projektojmë dhe ndërtojmë mobilje që përshtaten saktësisht me hapësirën tuaj —
                  në çdo dhomë, në çdo cep.
                </p>
                <ul className="svc-list">
                  {SVC_CUSTOM.map((x) => (
                    <li key={x}>
                      <Check size={17} /> {x}
                    </li>
                  ))}
                </ul>
                <span className="svc-card__tag">Sipas përmasave të hapësirës suaj</span>
              </article>

              <article className="svc-card svc-card--dark" data-reveal style={{ "--d": "110ms" }}>
                <div className="svc-card__top">
                  <span className="svc-card__icon" aria-hidden="true">
                    <Wardrobe size={26} />
                  </span>
                  <span className="svc-card__num" aria-hidden="true">
                    02
                  </span>
                </div>
                <h3>Ndërtim dhe montim garderobash</h3>
                <p>
                  Garderoba të menduara nga brenda jashtë, me hapësira që u përshtaten rrobave,
                  këpucëve dhe rutinës tuaj.
                </p>
                <ul className="svc-list">
                  {SVC_WARDROBE.map((x) => (
                    <li key={x}>
                      <Check size={17} /> {x}
                    </li>
                  ))}
                </ul>
                <span className="svc-card__tag">Nga matja deri te montimi</span>
              </article>
            </div>

            <div className="services__cta" data-reveal>
              <div className="services__cta-text">
                <strong>Keni një ide tjetër në mendje?</strong>
                <span>Çdo projekt fillon me një bisedë të shkurtër.</span>
              </div>
              <a className="btn btn--primary" href={PHONE_HREF}>
                <Phone size={19} /> Na telefononi
              </a>
            </div>
          </div>
        </section>

        {/* GALERIA */}
        <section className="section gallery" id="galeria" aria-labelledby="gallery-title">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Galeria</p>
              <h2 id="gallery-title">
                Shembuj idesh për <em>hapësirën tuaj</em>
              </h2>
              <p>
                Imazhet më poshtë janë shembuj ilustrues (jo projekte të realizuara) dhe tregojnë
                llojet e mobiljeve që mund të ndërtohen sipas masës suaj. Klikoni një imazh për
                ta zmadhuar.
              </p>
            </div>
            <Gallery />
          </div>
        </section>

        {/* SI FUNKSIONON */}
        <section className="section process" id="si-funksionon" aria-labelledby="process-title">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Si funksionon</p>
              <h2 id="process-title">
                Nga telefoni i parë <em>deri te montimi</em>
              </h2>
              <p>Katër hapa të thjeshtë, pa surpriza gjatë rrugës.</p>
            </div>

            <ol className="steps">
              {STEPS.map((s, i) => (
                <li className="step" key={s.title} data-reveal style={{ "--d": `${i * 90}ms` }}>
                  <div className="step__top">
                    <span className="step__num" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <span className="step__icon" aria-hidden="true">
                      {s.icon}
                    </span>
                  </div>
                  <h3>
                    <span className="sr-only">Hapi {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>

            <div className="process__cta" data-reveal>
              <div>
                <strong>Gati për hapin e parë?</strong>
                <span>Na telefononi dhe tregoni shkurtimisht idenë tuaj.</span>
              </div>
              <a className="btn btn--light" href={PHONE_HREF}>
                <Phone size={19} /> {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>

        {/* KONTAKTI */}
        <section className="section contact" id="kontakti" aria-labelledby="contact-title">
          <div className="container">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Kontakti</p>
              <h2 id="contact-title">
                Le të flasim për <em>projektin tuaj</em>
              </h2>
              <p>Na telefononi ose na vizitoni gjatë orarit të punës — jemi në Prishtinë.</p>
            </div>

            <div className="contact__grid">
              <div className="contact__card" data-reveal>
                <ul className="c-rows">
                  <li className="c-row">
                    <span className="c-row__icon" aria-hidden="true">
                      <Phone size={20} />
                    </span>
                    <div>
                      <p className="c-row__label">Telefon</p>
                      <p className="c-row__value">
                        <a className="c-phone" href={PHONE_HREF}>
                          {PHONE_DISPLAY}
                        </a>
                      </p>
                    </div>
                  </li>
                  <li className="c-row">
                    <span className="c-row__icon" aria-hidden="true">
                      <MapPin size={20} />
                    </span>
                    <div>
                      <p className="c-row__label">Adresa</p>
                      <p className="c-row__value">
                        Rruga Xhelal Mitrovica
                        <span className="c-row__sub">Prishtinë 10000, Kosovë</span>
                      </p>
                    </div>
                  </li>
                  <li className="c-row">
                    <span className="c-row__icon" aria-hidden="true">
                      <Clock size={20} />
                    </span>
                    <div>
                      <p className="c-row__label">Orari</p>
                      <p className="c-row__value">
                        E Hënë – E Shtunë: 09:00 – 18:00
                        <span className="c-row__sub">E Diel: Mbyllur</span>
                      </p>
                    </div>
                  </li>
                </ul>
                <a
                  className="btn btn--ghost contact__maps"
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin size={18} /> Hap në Google Maps <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="contact__cta" data-reveal style={{ "--d": "110ms" }}>
                <svg
                  className="contact__rings"
                  viewBox="0 0 320 320"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <circle cx="160" cy="160" r="150" />
                  <circle cx="160" cy="160" r="112" />
                  <circle cx="160" cy="160" r="76" />
                  <circle cx="160" cy="160" r="42" />
                </svg>
                <div>
                  <p className="contact__kicker">Telefonata e parë</p>
                  <a className="contact__phone" href={PHONE_HREF}>
                    {PHONE_DISPLAY}
                  </a>
                  <p className="contact__note">
                    Mjafton një telefonatë e shkurtër për të treguar çfarë keni në mendje —
                    pjesa tjetër ndërtohet hap pas hapi.
                  </p>
                </div>
                <div className="contact__cta-actions">
                  <a className="btn btn--light" href={PHONE_HREF}>
                    <Phone size={19} /> Telefononi tani
                  </a>
                  <span className="contact__addr">
                    <MapPin size={17} /> Rruga Xhelal Mitrovica, Prishtinë 10000
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <a href="#kreu" className="brand" aria-label="BS Furniture — kreu">
                <span className="brand__mark" aria-hidden="true">
                  BS
                </span>
                <span className="brand__text">
                  <span className="brand__name">BS Furniture</span>
                </span>
              </a>
              <p>
                Mobilje sipas masës, të ndërtuara me kujdes në Prishtinë. Karpenteria dhe punimi
                i drurit me 15 vjet përvojë.
              </p>
            </div>

            <nav className="footer__col" aria-label="Navigimi në fund të faqes">
              <h4>Navigimi</h4>
              <ul>
                {FOOTER_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer__col">
              <h4>Kontakti</h4>
              <ul>
                <li>
                  <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
                </li>
                <li>
                  Rruga Xhelal Mitrovica
                  <br />
                  Prishtinë 10000
                </li>
                <li>
                  E Hënë – E Shtunë
                  <br />
                  09:00 – 18:00
                </li>
              </ul>
            </div>
          </div>

          <p className="footer__demo" role="note">
            <Info size={18} />
            <span>
              <strong>Ky është një propozim demo dhe nuk është faqja zyrtare e BS Furniture.</strong>{" "}
              Fotografitë janë imazhe ilustruese (Shembull) dhe përmbajtja është përgatitur
              vetëm për këtë demo.
            </span>
          </p>

          <div className="footer__bottom">
            <span>© 2026 BS Furniture</span>
            <span>Prishtinë, Kosovë</span>
          </div>
        </div>
      </footer>
    </>
  );
}

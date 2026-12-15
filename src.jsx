import CourseVisual from "./CourseVisual";
import { Teaching, Reels } from "./Media";
import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  Menu,
  X,
  ChartCandlestick,
  GraduationCap,
  ShieldCheck,
  TrendingUp,
  BookOpen,
  Phone,
  MessageCircle,
  MapPin,
  Camera,
  Star,
  Plus,
  Minus,
  Images,
  Clapperboard,
  Check,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "@fontsource-variable/dm-sans/standard.css";
import "./style.css";
gsap.registerPlugin(ScrollTrigger);

const place = "https://share.google/BFDbH14GcohqM4tJP";
const instagram = "https://www.instagram.com/lt_share_market_classes/";
const phone = "917040740711";
const whatsapp = "https://wa.me/" + phone;
const nav = [
  "Home",
  "Our Courses",
  "About Us",
  "Reels",
  "Student Success",
  "Contact Us",
];
const slug = (s) => "#" + s.toLowerCase().replaceAll(" ", "-");
const courses = [
  [
    BookOpen,
    "Beginner Course",
    "Understand how shares trade on the NSE and BSE. Walk through a sample order from your watchlist to your portfolio.",
    ["Market terminology", "Demat accounts", "Order types"],
  ],
  [
    ChartCandlestick,
    "Technical Analysis",
    "Read a candlestick chart and mark the levels where buyers and sellers have stepped in before.",
    ["Candlestick patterns", "Support and resistance", "Price and volume"],
  ],
  [
    TrendingUp,
    "Advanced Trading",
    "Compare setups across timeframes and practise writing entry and exit rules for a simulated trade.",
    ["Trend analysis", "Strategy testing", "Trading journals"],
  ],
  [
    ShieldCheck,
    "Risk Management",
    "Use example trades to calculate position size and decide how much you are prepared to lose before entering.",
    ["Stop losses", "Risk and reward", "Position sizing"],
  ],
];
const googleReviews = 235;
const benefits = [
  [GraduationCap, courses.length, "Courses"],
  [
    ChartCandlestick,
    courses.flatMap((course) => course[3]).length,
    "Course topics",
  ],
  [Star, googleReviews, "Google reviews"],
  [BookOpen, "₹0", "Demo class fee"],
];
function Logo() {
  return (
    <a className="logo flex items-center" href="#home">
      <img width="55" height="38" src="/lt.svg" alt="LT" />
      <span>
        Share Market<b>Academy</b>
      </span>
    </a>
  );
}
function Rating() {
  return (
    <a
      className="rating inline-flex items-center"
      href={place}
      target="_blank"
      rel="noreferrer"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285f4"
          d="M23.5 12.3q0-1.2-.22-2.3H12v4.55h6.44a5.6 5.6 0 0 1-2.4 3.6l3.86 3c2.3-2.1 3.6-5.2 3.6-8.85"
        />
        <path
          fill="#34a853"
          d="M12 24q4.9 0 7.9-2.85l-3.86-3c-3.8 2.5-9.1.84-10.55-3.9l-4 3.1A12 12 0 0 0 12 24"
        />
        <path
          fill="#fbbc05"
          d="M5.49 14.25a7 7 0 0 1 0-4.5l-4-3.1a12 12 0 0 0 0 10.7z"
        />
        <path
          fill="#ea4335"
          d="M5.49 9.75C7 5 12.9 3 16.65 6.55l3.5-3.45A12 12 0 0 0 1.49 6.65z"
        />
      </svg>
      <strong>5.0</strong>
      <span className="flex gap-0.5 text-gold">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} size={16} fill="currentColor" />
        ))}
      </span>
      <span>{googleReviews} Google reviews</span>
    </a>
  );
}

function Inquiry({ course = "Help me choose" }) {
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const msg =
      "Hello LT Share Market Academy! My name is " +
      data.get("name").trim() +
      ". " +
      (data.get("intent") === "demo"
        ? "I would like to book a free demo. Please share available timings."
        : "I have a course inquiry.") +
      "\nCourse: " +
      data.get("course") +
      "\n" +
      data.get("message").trim();
    window.open(
      whatsapp + "?text=" + encodeURIComponent(msg),
      "_blank",
      "noopener,noreferrer",
    );
  }
  return (
    <form onSubmit={submit} className="grid gap-4">
      <label>
        Your name
        <input
          name="name"
          required
          pattern=".*\S.*"
          autoComplete="name"
          placeholder="Full name"
          maxLength={80}
        />
      </label>
      <label>
        I'm interested in
        <select name="intent">
          <option value="demo">Booking a free demo</option>
          <option value="info">Course inquiry</option>
        </select>
      </label>
      <label>
        Course
        <select name="course" defaultValue={course}>
          <option>Help me choose</option>
          {courses.map(([, name]) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <label>
        Message (optional)
        <textarea
          name="message"
          rows="2"
          maxLength={600}
          placeholder="Preferred timings or questions"
        />
      </label>
      <button className="btn">
        Continue to WhatsApp <ArrowUpRight />
      </button>
      <small>
        Send your message in WhatsApp. The academy will confirm availability
        there.
      </small>
    </form>
  );
}
const categories = [
  "All courses",
  "Market basics",
  "Technical analysis",
  "Advanced trading",
  "Risk management",
];
function App() {
  const [expand, setExpand] = useState(-1);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(0);
  const [search, setSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const matches = courses.map(([, name, desc, topics], i) => {
    const words = [
      categories[i + 1],
      name,
      desc,
      ...topics,
      i === 0 ? "stock market basics investing shares" : "",
      i === 1 ? "chart reading candlesticks" : "",
      i === 3 ? "stop loss" : "",
    ]
      .join(" ")
      .toLowerCase();
    return (
      (!filter || filter === i + 1) &&
      search
        .toLowerCase()
        .split(/\s+/)
        .every((word) => words.includes(word))
    );
  });
  function choose(n, keyword = "") {
    setFilter(n);
    setQuery(keyword);
    setSearch(keyword);
    setExpand(-1);
  }
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [filter, search, expand]);

  const [menu, setMenu] = useState(false),
    [active, setActive] = useState("Home"),
    [course, setCourse] = useState();
  const dialog = useRef();
  const demo = (name) => {
    setMenu(false);
    setCourse(name);
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  };
  useEffect(() => {
    if (!menu) return;
    const dismiss = (e) => {
      if (!e.target.closest("header")) setMenu(false);
    };
    const desktop = matchMedia("(min-width: 1024px)");
    const reset = () => setMenu(false);
    desktop.addEventListener("change", reset);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      desktop.removeEventListener("change", reset);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, [menu]);
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 40);
      setActive(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 2
          ? "Contact Us"
          : nav
              .filter(
                (n) =>
                  document.querySelector(slug(n)).getBoundingClientRect().top <=
                  innerHeight * 0.4,
              )
              .sort(
                (a, b) =>
                  document.querySelector(slug(b)).offsetTop -
                  document.querySelector(slug(a)).offsetTop,
              )[0] || "Home",
      );
    };
    update();
    window.addEventListener("scroll", update);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-copy > *", {
        y: 18,
        opacity: 0,
        stagger: 0.085,
        duration: 0.7,
        ease: "power3.out",
      });
      gsap.from(".art img", { opacity: 0, y: 16, duration: 0.8 });
      gsap.from(".chart,.signature", {
        opacity: 0,
        y: 12,
        stagger: 0.16,
        duration: 0.65,
        delay: 0.3,
      });
      gsap.utils.toArray(".reveal").forEach((el) =>
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          scrollTrigger: { trigger: el, start: "top 94%", once: true },
        }),
      );
    });
    return () => {
      media.revert();
      window.removeEventListener("scroll", update);
    };
  }, []);
  return (
    <>
      <header
        className={scrolled || menu ? "solid" : ""}
        onKeyDown={(e) => {
          if (e.key === "Escape") setMenu(false);
        }}
      >
        <div className="wrap flex items-center justify-between">
          <div onClick={() => setMenu(false)}>
            <Logo />
          </div>
          <nav id="navigation" className={menu ? "open" : ""}>
            {nav.map((n) => (
              <a
                key={n}
                href={slug(n)}
                aria-current={active === n ? "location" : undefined}
                onClick={() => {
                  setMenu(false);
                  if (n === "Our Courses") choose(0);
                }}
              >
                {n}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button className="btn" onClick={() => demo()}>
              Book free demo <ArrowUpRight />
            </button>
            <button
              aria-label="Toggle navigation"
              aria-controls="navigation"
              aria-expanded={menu}
              className="toggle"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main>
        <section id="home" className="hero relative overflow-hidden">
          <div className="wrap stage">
            <div className="hero-copy">
              <a href="#contact-us" className="location">
                <MapPin size={16} /> Thergaon, Pune
              </a>
              <h1>
                Learn stock
                <br />
                market trading
                <br />
                with <span>Lalit Thakur</span>
              </h1>
              <p>
                Build your trading skills with practical lessons, real charts
                and personal guidance in our Pune classroom.
              </p>
              <div className="actions">
                <button className="btn" onClick={() => demo()}>
                  Book free demo <ArrowUpRight />
                </button>
                <a href="#our-courses" onClick={() => choose(0)}>
                  Explore courses <ArrowRight />
                </a>
              </div>
              <Rating />
            </div>
            <Teaching />
          </div>
        </section>
        <section className="benefits" aria-label="Academy in numbers">
          <div className="wrap grid grid-cols-2 lg:grid-cols-4">
            {benefits.map(([Icon, value, label]) => (
              <div key={label} className="flex items-center">
                <Icon />
                <div>
                  <strong>{value}</strong>
                  <p>{label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="our-courses" className="wrap block-section">
          <div className="course-head">
            <div>
              <div className="eyebrow">Our courses</div>
              <h2>Stock market courses</h2>
            </div>{" "}
            <form
              role="search"
              className="course-search"
              onSubmit={(e) => {
                e.preventDefault();
                choose(0, query.trim());
                document.getElementById("our-courses").scrollIntoView();
              }}
            >
              <Search />
              <input
                type="search"
                placeholder="Search topics"
                aria-label="Search courses or topics"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button className="btn" aria-label="Search courses">
                <ArrowRight />
              </button>
            </form>
          </div>
          <div className="filters">
            {categories.map((label, i) => (
              <button
                key={label}
                aria-pressed={filter === i && !search}
                onClick={() => choose(i)}
              >
                {label}
              </button>
            ))}
          </div>
          {search && (
            <div role="status" className="results">
              {matches.filter(Boolean).length}{" "}
              {matches.filter(Boolean).length === 1 ? "result" : "results"} for
              “{search}”{" "}
              <button className="link" onClick={() => choose(0)}>
                Clear search <X />
              </button>
            </div>
          )}
          <div className="course-list">
            {courses.map(
              ([, name, desc, topics], i) =>
                matches[i] && (
                  <article key={name}>
                    <button
                      aria-expanded={expand === i}
                      onClick={() => setExpand(expand === i ? -1 : i)}
                    >
                      <CourseVisual index={i} />
                      <span className="title">
                        {name}
                        {expand === i ? <Minus /> : <Plus />}
                      </span>
                    </button>
                    {expand === i && (
                      <div className="details">
                        <p>{desc}</p>
                        {topics.map((t) => (
                          <span
                            className="flex items-center gap-2 mt-2"
                            key={t}
                          >
                            <Check size={16} />
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                    <button className="link" onClick={() => demo(name)}>
                      Book free demo <ArrowUpRight />
                    </button>
                  </article>
                ),
            )}
          </div>
        </section>
        <section id="about-us" className="band" aria-labelledby="mentor-name">
          <div className="wrap block-section mentor reveal">
            <figure className="mentor-portrait">
              <img
                loading="lazy"
                width="1086"
                height="1448"
                src="/lalit-mentor-retouched.png"
                alt="Lalit Thakur, mentor at LT Share Market Academy"
              />
            </figure>
            <div>
              <div className="eyebrow">Meet your mentor</div>
              <h2 id="mentor-name">Lalit Thakur</h2>
              <div className="experience">
                <small>Sample figures</small>
                <dl>
                  <div>
                    <dt>Trading experience</dt>
                    <dd>6 years</dd>
                  </div>
                  <div>
                    <dt>Teaching experience</dt>
                    <dd>5 years</dd>
                  </div>
                  <div>
                    <dt>Annual profit</dt>
                    <dd>₹1,20,000</dd>
                  </div>
                </dl>
              </div>
              <p>
                At LT Share Market Academy in Thergaon, Lalit teaches trading
                through practical chart exercises. You’ll work through a trade
                with him, from spotting a setup to deciding when to exit.
              </p>
              <p>
                His goal is for you to read charts independently, explain each
                decision and understand how much you’re risking.
              </p>
              <div className="flex flex-wrap items-center gap-6 mt-8">
                <button className="btn" onClick={() => demo()}>
                  Book free demo <ArrowUpRight />
                </button>
                <a className="link" href={instagram}>
                  Instagram <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
        </section>
        <Reels profile={instagram} />
        <section id="student-success" className="wrap block-section reveal">
          <div className="eyebrow">Student Success</div>
          <h2>What students say</h2>
          <Rating />
          <div className="grid md:grid-cols-3 gap-4 mt-9">
            {[
              "Lalit comes with thorough research and personal experience in share market.",
              "One of the best institution With affordable price and good teaching.",
              "Quality Of coaching is incredible .Very nice classes",
            ].map((q) => (
              <blockquote key={q}>
                “{q}”
                <a href={place} className="link">
                  Google review <ArrowUpRight />
                </a>
              </blockquote>
            ))}
          </div>
          <div className="flex flex-wrap gap-6 mt-9">
            {[
              [Images, "Student gallery", place],
              [Clapperboard, "Academy videos", place],
              [Camera, "Instagram Reels", instagram + "reels/"],
            ].map(([Icon, name, url]) => (
              <a key={name} className="link" href={url}>
                <Icon />
                {name}
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </section>
        <section id="contact-us" className="band">
          <div className="wrap block-section split reveal">
            <div>
              <div className="eyebrow">Contact us</div>
              <h2>Book a free demo</h2>
              <p>
                Ask about the next class or arrange a visit to our Thergaon
                classroom.
              </p>
              <div className="contact grid gap-5 mt-8">
                <a href={"tel:+" + phone}>
                  <Phone />
                  +91 70407 40711
                </a>
                <a href={whatsapp}>
                  <MessageCircle />
                  WhatsApp
                </a>
                <a href={instagram}>
                  <Camera />
                  @lt_share_market_classes
                </a>
                <a href="https://www.google.com/maps/search/?api=1&query=LT+Share+Market+Academy+Thergaon+Pune">
                  <MapPin />
                  <span>
                    Office 116, B Square Appartment, near Dange Chowk, Sainath
                    Nagar, Sector 34, Thergaon, Pimpri-Chinchwad, Maharashtra
                    411033
                    <b className="link mt-2">
                      Google Maps <ArrowUpRight />
                    </b>
                  </span>
                </a>
              </div>
            </div>
            <Inquiry />
          </div>
        </section>
      </main>
      <footer className="wrap flex flex-wrap justify-between items-center gap-5">
        <Logo />
        <small>
          For educational purposes only. Trading involves risk. Returns are not
          guaranteed.
        </small>
      </footer>
      <dialog
        ref={dialog}
        aria-label="Book a free demo"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className="dialog-head">
            <h2>Book a free demo</h2>
            <button aria-label="Close" onClick={() => dialog.current.close()}>
              <X />
            </button>
          </div>
          <Inquiry key={course} course={course} />
        </div>
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);

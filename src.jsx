import courses from "./courses.json";
import CourseVisual from "./CourseVisual";
import { Teaching, Reels, AcademyVideos } from "./Media";
import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Users,
  Languages,
  Headphones,
  Wallet,
  ArrowRight,
  Search,
  Menu,
  X,
  ChartCandlestick,
  GraduationCap,
  MessagesSquare,
  UserRoundCheck,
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
const batchLimit = 10;
const inclusions = [
  [
    GraduationCap,
    "Basic to advanced training",
    "Start with market basics and progress to trading strategies.",
  ],
  [
    TrendingUp,
    "Price action",
    "Study how price movements shape trading strategies.",
  ],
  [
    ChartCandlestick,
    "Unlimited practice",
    "Practise reading charts and testing your own strategies.",
  ],
  [
    MessagesSquare,
    "Live sessions",
    "Ask questions as your mentor walks through examples.",
  ],
  [Users, "Small batches", `Learn in a group of up to ${batchLimit} students.`],
  [
    Languages,
    "Three languages",
    "Choose Hindi, Marathi or English for your classes.",
  ],
  [
    BookOpen,
    "Study materials",
    "Review the lessons at home with the course materials.",
  ],
  [
    Wallet,
    "Free demat account",
    "Ask the academy how to open a free demat account.",
  ],
  [
    Headphones,
    "Lifetime support",
    "Get ongoing help after the course at no extra cost.",
  ],
  [
    UserRoundCheck,
    "Lifetime group membership",
    "Stay connected with the academy’s group after your classes end.",
  ],
];
const headOffice =
  "Office 131, Vision One Mall, above Decathlon, Bhumkar Chowk, Pimpri-Chinchwad, Pune, Maharashtra 411033";
const headOfficeMap =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(headOffice);
const fiveStarReviews = "250+";
const marketYears = 16;
const teachingYears = 7;
const benefits = [
  [GraduationCap, courses.length, "Courses"],
  [
    ChartCandlestick,
    courses.flatMap((course) => course.topics).length,
    "Course topics",
  ],
  [Star, fiveStarReviews, "5-star Google reviews"],
  [BookOpen, "₹0", "Demo class fee"],
];
function Logo() {
  return (
    <a className="logo flex items-center" href="#home">
      <img width="1586" height="992" src="/lt-academy.png" alt="" />
      <span>
        LT Share Market{" "}<b>Academy</b>
      </span>
    </a>
  );
}
function Rating() {
  return (
    <a
      className="rating inline-flex items-center"
      aria-label={`${fiveStarReviews} five-star Google reviews`}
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
      <strong>{fiveStarReviews}</strong>
      <span className="flex gap-0.5 text-gold" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} size={16} fill="currentColor" />
        ))}
      </span>
      <span>Google reviews</span>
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
          {courses.map(({ name }) => (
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
  ...new Set(courses.map((course) => course.category)),
];
const normalize = (text) =>
  text
    .toLowerCase()
    .replace(/-/g, " ")
    .replace(/\bchains\b/g, "chain");
function App() {
  const [expand, setExpand] = useState([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(0);
  const [search, setSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const requestedCard = useRef(null);
  const terms = normalize(search).split(/\s+/);
  const matches = courses.map(({ name, desc, topics, category }) => {
    const words = normalize([category, name, desc, ...topics].join(" "));
    return (
      (!filter || categories[filter] === category) &&
      terms.every((word) => words.includes(word))
    );
  });
  function choose(n, keyword = "") {
    setFilter(n);
    setQuery(keyword);
    setSearch(keyword);
    setExpand([]);
  }
  useEffect(() => {
    ScrollTrigger.refresh();
    if (requestedCard.current !== null) {
      const card = document.getElementById(`card-${requestedCard.current}`);
      requestedCard.current = null;
      card?.focus({ preventScroll: true });
      card?.scrollIntoView({ block: "nearest" });
    }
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
      gsap.from(".signature", {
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
                <MapPin size={16} /> Bhumkar Chowk, Pune
              </a>
              <h1>
                Learn stock
                <br />
                market trading
                <br />
                with <span>Lalit Thakur</span>
              </h1>
              <p>
                I’m Lalit Thakur. I’ve spent {marketYears} years in the stock market
                and {teachingYears} years teaching students how it works.
                I’ll show you how I read a chart, plan a trade and decide when to exit.
              </p>
              <ul className="hero-perks">
                <li><Check size={16} /> Unlimited practice</li>
                <li><Check size={16} /> Lifetime support</li>
              </ul>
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
            <Teaching batchLimit={batchLimit} />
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
          {!filter && !search ? (
            <ul className="course-directory" aria-label="All courses">
              {courses.map(({ id, name, category }, i) => (
                <li key={id}>
                  <button
                    onClick={() => {
                      requestedCard.current = i;
                      choose(categories.indexOf(category));
                    }}
                  >
                    {name}
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="course-list" id="course-topics">
              {courses.map(
                ({ id, name, desc, topics }, i) =>
                  matches[i] && (
                    <article
                      className="course-card"
                      id={`card-${i}`}
                      tabIndex={-1}
                      key={name}
                      aria-labelledby={`course-${i}`}
                    >
                      <div className="course-intro">
                        <CourseVisual id={id} />
                        <div>
                          <h3 className="title" id={`course-${i}`}>
                            {name}
                          </h3>
                          <p className="course-summary">{desc}</p>
                        </div>
                      </div>
                      <div className="course-actions">
                        <button
                          className="topics-toggle"
                          aria-expanded={expand.includes(i)}
                          aria-controls={`lessons-${i}`}
                          onClick={() =>
                            setExpand((open) =>
                              open.includes(i)
                                ? open.filter((id) => id !== i)
                                : [...open, i],
                            )
                          }
                        >
                          {expand.includes(i) ? (
                            <Minus size={16} />
                          ) : (
                            <Plus size={16} />
                          )}
                          {expand.includes(i)
                            ? "Hide topics"
                            : `View ${topics.length} topics`}
                        </button>
                        <button className="link" onClick={() => demo(name)}>
                          Book free demo <ArrowUpRight size={16} />
                        </button>
                      </div>
                      <ul
                        className="details"
                        id={`lessons-${i}`}
                        hidden={!expand.includes(i)}
                      >
                        {topics.map((topic) => (
                          <li key={topic}>
                            <Check size={16} />
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ),
              )}
            </div>
          )}
          <div className="inclusions">
            <h2>What’s included</h2>
            <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {inclusions.map(([Icon, title, description]) => (
                <li key={title} className="flex gap-4">
                  <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <dl className="partners">
              <div>
                <dt>Official partners</dt>
                <dd>Geojit Financial and JM Financial</dd>
              </div>
              <div>
                <dt>Mutual fund partners</dt>
                <dd>Prudent.com and Nivesh.com</dd>
              </div>
            </dl>
          </div>
        </section>
        <section id="about-us" className="band" aria-labelledby="mentor-name">
          <div className="wrap block-section mentor reveal">
            <figure className="mentor-portrait">
              <img
                loading="lazy"
                width="1274"
                height="1235"
                src="/lalit-mentor-navy.png"
                alt="Lalit Thakur, founder and mentor at LT Share Market Academy"
              />
            </figure>
            <div>
              <div className="eyebrow">Founder &amp; mentor</div>
              <h2 id="mentor-name">Lalit Thakur</h2>
              <div className="experience">
                <dl>
                  <div>
                    <dt>Market experience</dt>
                    <dd>{marketYears} years</dd>
                  </div>
                  <div>
                    <dt>Teaching experience</dt>
                    <dd>{teachingYears} years</dd>
                  </div>
                  <div>
                    <dt>Students per batch</dt>
                    <dd>Up to {batchLimit}</dd>
                  </div>
                </dl>
              </div>
              <p>
                Lalit Thakur founded LT Share Market Academy to make financial
                education accessible to beginners, aspiring traders and investors.
                He has passed the NISM Mutual Fund Certification Examination.
              </p>
              <p>
                In class, Lalit asks students to read a chart, explain their
                decisions and identify the risks before planning a trade. These
                exercises help students build discipline and make informed
                decisions on their own.
              </p>
              <blockquote className="founder-vision">
                <h3>Lalit’s vision</h3>
                <p>
                  “To make financial education accessible to everyone and help
                  individuals become more knowledgeable, confident and responsible
                  market participants.”
                </p>
              </blockquote>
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
              [Clapperboard, "Academy videos", "#academy-videos"],
              [Camera, "Instagram Reels", instagram + "reels/"],
            ].map(([Icon, name, url]) => (
              <a key={name} className="link" href={url}>
                <Icon />
                {name}
                <ArrowUpRight />
              </a>
            ))}
          </div>
          <AcademyVideos />
        </section>
        <section id="contact-us" className="band">
          <div className="wrap block-section split reveal">
            <div>
              <div className="eyebrow">Contact us</div>
              <h2>Book a free demo</h2>
              <p>
                Ask about the next batch, a free demat account or a visit to the
                head office.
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
                <a href={headOfficeMap}>
                  <MapPin />
                  <span>
                    <strong>Head office</strong>
                    <br />
                    {headOffice}
                    <b className="link mt-2">
                      Google Maps <ArrowUpRight />
                    </b>
                  </span>
                </a>
              </div>
              <div className="branches mt-6 border-t border-green-900/15 pt-5">
                <h3>Planned branches</h3>
                <p>
                  Makhamalabad, Nashik and Nigdi, PCMC. Contact the head office
                  for opening dates.
                </p>
              </div>
            </div>
            <Inquiry />
          </div>
        </section>
      </main>
      <footer className="wrap flex flex-wrap justify-between items-center gap-5">
        <div>
          <Logo />
          <small className="block mt-3">
            Learn Before You Invest. Invest in Knowledge First.
          </small>
        </div>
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

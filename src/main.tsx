import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import { Theme } from "@astryxdesign/core/theme";
import { Button } from "@astryxdesign/core/Button";
import { HStack } from "@astryxdesign/core/HStack";
import { themes, defaultThemeSlug } from "./astryx-themes";
import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";
import { createRoot } from "react-dom/client";
import { useReducedMotion, MotionConfig } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Play,
  ArrowUpRight,
  MapPin,
  X,
  ChevronLeft,
  Box,
  Search,
  Plus,
  ChevronRight,
  Download,
} from "lucide-react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Agenda from "./Agenda";
import { address, place, phase, start, tracks, faq } from "./event";

import "@fontsource-variable/geist/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./style.css";
gsap.registerPlugin(ScrollTrigger, useGSAP);
import { Orbit } from "./Orbit";
import { Lineup } from "./Lineup";
const url = z
  .url({ protocol: /^https$/, hostname: /^(?:[a-z0-9-]+\.)*unstop\.com$/i })
  .safeParse(import.meta.env.VITE_REGISTRATION_URL).data;
const Moon = lazy(() => import("./Moon"));
const CampusMap = lazy(() => import("./CampusMap"));
const Cosmos = lazy(() => import("./Cosmos"));
const Scene = lazy(() => import("./Scene"));
import { Fallback } from "./Fallback";
const map = encodeURIComponent(place + ", " + address);
const links = [
  "About",
  "Competitions",
  "Tracks",
  "Agenda",
  "Speakers",
  "Workshops",
  "Venue",
  "FAQ",
];
import { sessions, registrationCloses } from "./event";
import { Competitions } from "./Competitions";

const pages = [...links, "Register", "Highlights"];
const page = location.pathname.split("/")[1].toLowerCase();
const currentPage = pages.findIndex((label) => label.toLowerCase() === page);
const home = currentPage < 0;
const next = pages[currentPage + 1];
const oldLink = location.hash.slice(1);
if (home && pages.some((label) => label.toLowerCase() === oldLink))
  location.replace("/" + oldLink + "/");
if (home && sessions.some((s) => s.id === oldLink))
  location.replace("/agenda/" + location.hash);
if (!home)
  document.title = pages[currentPage] + " | 2nd Global AI Summit 2027 | GLA University";
const trackModels = [1, 0, 2];
const initialTrack = new URLSearchParams(location.search).get("event") ?? "";


const film = "https://www.youtube.com/watch?v=Q7ZwhAjYbd0";
const winners = [
  ["Human Capital", "Blackbox Warrior", "GLA University, Greater Noida"],
  [
    "Safe & Trusted AI",
    "Codecatalysts",
    "Galgotias College of Engineering and Technology",
  ],
  ["AI for Social Good", "CTRL Win", "Galgotias University"],
];
function Highlights() {
  const photos = [
    ["/recap/demo.jpg", "Participants demonstrating a project during the first summit"],
    ["/recap/team.jpg", "Teams at their hackathon desks at GLA Greater Noida"],
  ];
  const [frame, select] = useState(0);
  const lightbox = useRef<HTMLDialogElement>(null);
  function flip() { select(i => 1 - i); }
  return (
    <section id="highlights" aria-labelledby="recap-title">
      <div className="archive">
        <div className="dateline">
          <span>First Global AI Summit</span>
          <time dateTime="2026-01-24">24 &ndash; 25 January 2026</time>
        </div>
        <h2 id="recap-title">
          AI Summit 1 <em>highlights</em>
        </h2>
        <div className="filmstrip">
          <a
            href={film}
            target="_blank"
            rel="noreferrer"
            aria-label="Watch GLA University’s hackathon film on YouTube"
          >
            <img
              loading="lazy"
              src="/recap/team.jpg"
              alt="Students at their hackathon desks at GLA Greater Noida"
            />
            <span>
              <Play size={17} fill="currentColor" /> Watch the recap{" "}
              <ArrowUpRight size={16} />
            </span>
          </a>
          <div className="runtime">
            <strong>
              24<span>h</span>
            </strong>
            <span>
              National AI
              <br />
              Hackathon
            </span>
          </div>
          <figure>
            <button onClick={() => lightbox.current?.showModal()}>
              <img loading="lazy" src={photos[0][0]} alt={photos[0][1]} />
              <span>View photos <Plus size={18} /></span>
            </button>
          </figure>
        </div>
        <dialog className="photoViewer" aria-label="First summit photos" ref={lightbox}
          onKeyDown={e => { if (["ArrowLeft","ArrowRight"].includes(e.key)) flip(); }}>
          <button className="close" aria-label="Close photos" onClick={() => lightbox.current?.close()}><X /></button>
          <img key={frame} src={photos[frame][0]} alt={photos[frame][1]} />
          <button onClick={flip} aria-label="Previous photo"><ChevronLeft /></button>
          <output aria-live="polite">0{frame + 1} / 02</output>
          <button onClick={flip} aria-label="Next photo"><ChevronRight /></button>
        </dialog>
        <div className="recapStory">
          <h3>From an idea to a demo in one night.</h3>
          <div>
            <p>
              More than 900 students from at least 45 institutions joined the
              hackathon at GLA Greater Noida. Teams spent the night building
              prototypes, then showed the judges what worked.
            </p>
            <p>
              Alongside the hackathon, speakers debated how to make AI safer and
              put it to work for the public good. Students also pitched their
              own AI projects.
            </p>
            <a
              href="https://www.linkedin.com/feed/update/urn%3Ali%3Aactivity%3A7422511254516232192/"
              target="_blank"
              rel="noreferrer"
            >
              Read the event report <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="podium">
          <h3>Hackathon winners</h3>
          <ul>
            {winners.map(([track, team, college]) => (
              <li key={track}>
                <span>{track}</span>
                <strong>{team}</strong>
                <span>{college}</span>
              </li>
            ))}
          </ul>
          <a href={film} target="_blank" rel="noreferrer">
            Full results and footage by GLA University{" "}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Countdown() {
  const [now, tick] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => tick(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const current =
    sessions.find((s) => !s.tentative && s.from <= now && s.to > now);
  if (current) return <p>LIVE · {current.title}</p>;
  const left = Math.max(0, Math.floor((start - now) / 1000));
  return phase(now) === "before" ? (
    <div className="count" aria-label="Time until 8 am IST on 30 January 2027">
      {["Days", "Hours", "Minutes", "Seconds"].map((label, i) => (
        <div key={label}>
          {String(
            Math.floor(left / [86400, 3600, 60, 1][i]) % [10000, 24, 60, 60][i],
          ).padStart(2, "0")}
          <span>{label}</span>
        </div>
      ))}
    </div>
  ) : (
    <p>
      {phase(now) === "during"
        ? "LIVE · See today’s agenda"
        : "Thank you for joining us!"}
    </p>
  );
}
function Logo() {
  return (
    <a
      className="logo"
      href="/"
      aria-label="GLA University, Greater Noida Campus home"
    >
      <i />
      <div>
        GLA UNIVERSITY<span>GREATER NOIDA CAMPUS</span>
      </div>
    </a>
  );
}
function Pass() {
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { name: "", track: tracks[0][0] } });
  const { name, track } = watch();
  function download() {
    const c = document.createElement("canvas");
    c.width = 1100;
    c.height = 600;
    const g = c.getContext("2d")!;
    g.fillStyle = "#060919";
    g.fillRect(0, 0, 1100, 600);
    g.globalCompositeOperation = "screen";
    const image = document.querySelector<HTMLImageElement>(".pass-art img")!;
    const side = Math.min(image.naturalWidth, image.naturalHeight);
    if (side)
      g.drawImage(
        image,
        image.naturalWidth * 0.5 - side / 2,
        (image.naturalHeight - side) / 2,
        side,
        side,
        560,
        0,
        600,
        600,
      );
    g.globalCompositeOperation = "source-over";
    const fade = g.createLinearGradient(560, 0, 720, 0);
    fade.addColorStop(0, "#060919");
    fade.addColorStop(1, "#06091900");
    g.fillStyle = fade;
    g.fillRect(560, 0, 160, 600);
    [
      "GLA UNIVERSITY  /  2ND GLOBAL AI SUMMIT",
      "30 JAN — 01 FEB 2027",
      name.trim(),
      track,
      "PREVIEW  /  NOT VALID FOR ENTRY",
    ].forEach((t, i) => {
      g.fillStyle = i === 2 ? "white" : "#95cfff";
      g.font = "bold " + [30, 23, 52, 28, 25][i] + "px Arial";
      g.fillText(t, 52, [90, 144, 300, 362, 530][i], 530);
    });
    const a = document.createElement("a");
    a.href = c.toDataURL();
    a.download = "summit-preview.png";
    a.click();
  }
  return (
    <form className="passForm" onSubmit={handleSubmit(download)}>
      <small>Preview only · No admission</small>
      <h3>Personalize your pass</h3>
      <p>Make a souvenir. Your details stay on this device.</p>
      <label>
        Display name
        <input
          {...register("name", {
            validate: (v) =>
              z.string().trim().min(1).max(42).safeParse(v).success,
          })}
          maxLength={42}
          required
        />
      </label>
      {errors.name && <p role="alert">Enter a display name.</p>}
      <label>
        Competition or Hackathon track
        <select {...register("track")}>
          <option>Agentathon</option>
          {tracks.map(([t]) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <Button
        variant="primary"
        type="submit"
        label="Download preview"
        icon={<Download size={18} />}
      />
    </form>
  );
}
function SiteIndex() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState(currentPage + 1);
  const scenes = ["/horizon.webp", "/edition/about.webp", "/models/scout.png", "/edition/1.webp", "/portrait.webp", "/edition/speakers.webp", "/edition/workshops.webp", "/edition/venue.webp", "/edition/faq.webp", "/horizon.webp", "/recap/team.jpg"];
  return <>
    <button className="indexTrigger" aria-label="Menu" aria-haspopup="dialog"
      onClick={() => { setPreview(currentPage + 1); dialog.current?.showModal(); }}>
      <span>Menu</span><i />
    </button>
    <dialog className="siteIndex" ref={dialog} aria-label="Summit menu" data-lenis-prevent>
      <button className="dismiss" aria-label="Close menu" onClick={() => dialog.current?.close()}><X /></button>
      <figure aria-hidden="true">
        <img key={preview} alt="" src={scenes[preview]} />
      </figure>
      <ol>
        {["Home", ...pages].map((label, i) =>
          <li key={label}>
            <a href={i ? "/" + label.toLowerCase() + "/" : "/"}
              aria-current={currentPage + 1 === i ? "page" : undefined}
              onMouseEnter={() => setPreview(i)} onFocus={() => setPreview(i)}>
              <small>{String(i).padStart(2,"0")}</small>{label}<ArrowUpRight />
            </a>
          </li>
        )}
      </ol>
    </dialog>
  </>;
}
function App() {
  const [track, filter] = useState(
      sessions.some(s => s.programme === initialTrack) ? initialTrack : "",
    ),
    [modal, show] = useState(false),
    [toast, note] = useState(""),
    [maps, load] = useState(false),
    [visible, see] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null),
    reduce = !!useReducedMotion();
  const [newYear, setNewYear] = useState(false);
  const [orbitDay, setOrbitDay] = useState(0);
  const [study, changeStudy] = useState(0);
  const model = trackModels[study];
  const [inspect, setInspect] = useState(false);
  const [question, ask] = useState("");
  const matches = faq.filter(pair => pair.join(" ").toLowerCase().includes(question.trim().toLowerCase()));
  const swipe = useRef<number | null>(null);
  function advance(step: number) {
    changeStudy(i => (i + step + tracks.length) % tracks.length);
  }
  const [inAbout, showGlobe] = useState(false);
  const [inTracks, trackVisible] = useState(false);

  const journey = useRef(0);
  const scroll = useRef<Lenis | null>(null);
  function revealRecap() {
    const link = document.querySelector<HTMLAnchorElement>(".openRecap")!;
    if (scroll.current) {
      scroll.current.scrollTo("bottom", {
        duration: 1.25,
        onComplete: () => link.focus({ preventScroll: true }),
      });
    } else {
      link.scrollIntoView({ block: "center" });
      link.focus({ preventScroll: true });
    }
  }
  const [entering, enter] = useState<number | null>(null);
  useEffect(() => {
    if (!entering) return;
    // The button owns navigation. Normal scrolling only reveals the archive.
    const timer = window.setTimeout(
      () => location.assign("/about/"),
      reduce ? 0 : 1680,
    );
    const reset = () => {
      clearTimeout(timer);
      enter(null);
    };
    window.addEventListener("pagehide", reset);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pagehide", reset);
    };
  }, [entering, reduce]);
  const [gpu, can] = useState(false);
  useEffect(() => {
    if (!home && !["about", "tracks", "competitions"].includes(page)) return;
    const match = matchMedia(
      "(min-width: 360px) and (prefers-reduced-motion: no-preference)",
    );
    const observer = new IntersectionObserver(([entry]) =>
      trackVisible(entry.isIntersecting),
    );
    const globe = new IntersectionObserver(([entry]) =>
      showGlobe(entry.isIntersecting),
    );
    if (page === "about") globe.observe(document.querySelector(".photo")!);
    if (page === "tracks") observer.observe(document.getElementById("tracks")!);
    function detect() {
      can(
        match.matches &&
          navigator.hardwareConcurrency >= 4 &&
          !!document.createElement("canvas").getContext("webgl2"),
      );
    }
    if (home && matchMedia("(pointer: coarse)").matches) {
      window.addEventListener("pointerdown", detect, {
        once: true,
        passive: true,
      });
      window.addEventListener("keydown", detect, { once: true });
    } else detect();
    match.addEventListener("change", detect);
    return () => {
      globe.disconnect();
      observer.disconnect();
      window.removeEventListener("pointerdown", detect);
      window.removeEventListener("keydown", detect);
      match.removeEventListener("change", detect);
    };
  }, []);
  useEffect(() => {
    function onScroll() {
      document.body.classList.toggle("scrolled", page === "highlights" || scrollY > 48);
      see(!document.hidden);
    }
    onScroll();
    document.addEventListener("visibilitychange", onScroll);
    const watcher = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: onScroll,
    });
    return () => {
      document.removeEventListener("visibilitychange", onScroll);
      watcher.kill();
    };
  }, []);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
  }, [modal]);
  useEffect(() => {
    const t = setTimeout(() => note(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);
  useGSAP(
    () => {
      if (reduce) return;
      const l = new Lenis({
        anchors: true,
        lerp: 0.14,
        prevent: (n) => n.tagName === "DIALOG",
      });

      scroll.current = l;
      const frame = (t: number) => l.raf(t * 1000);
      gsap.ticker.add(frame);
      l.on("scroll", ScrollTrigger.update);
      // Opening sessions or answers moves every following reveal.
      const layout = new ResizeObserver(() => ScrollTrigger.refresh());
      layout.observe(document.querySelector("main")!);
      let cleanupSky: (() => void) | undefined;
      const sky = document.querySelector<HTMLElement>(".landscape");
      if (sky) {
        gsap.fromTo(sky, {"--pan": 1}, {
          "--pan": "1.16",
          ease: "none",
          scrollTrigger: {trigger: sky, start: "top top", end: "bottom top", scrub: true},
        });
        const motes = document.createElement("canvas");
        motes.setAttribute("aria-hidden", "true");
        motes.className = "sparks";
        sky.append(motes);
        const context = motes.getContext("2d")!;
        const field = Array.from({length: 95}, () => ({
          x: Math.random(), y: Math.random(), z: Math.random(), phase: Math.random() * 6.28,
        }));
        let x = 0, y = 0, dx = 0, dy = 0;
        const point = (e: PointerEvent) => {
          x = e.clientX / innerWidth - 0.5;
          y = e.clientY / innerHeight - 0.5;
        };
        const drift = (t: number) => {
          if (scrollY > sky.offsetHeight || document.hidden) return;
          const w = motes.clientWidth, h = motes.clientHeight;
          if (w !== motes.width || h !== motes.height) {
            motes.width = w;
            motes.height = h;
          }
          dx += (x - dx) * 0.045;
          dy += (y - dy) * 0.045;
          context.clearRect(0, 0, w, h);
          context.fillStyle = "aliceblue";
          context.shadowBlur = 6;
          context.shadowColor = "lightskyblue";
          for (const p of field) {
            const speed = 0.1 + p.z * p.z;
            const life = (p.y + t * speed * 0.09) % 1;
            const px = w * (0.3 + p.x * 0.75) + speed * (dx * 74 + Math.sin(p.phase + t * 0.6) * 22);
            const py = (1 - life) * h + speed * (dy * 70 - scrollY * 0.24);
            context.globalAlpha = Math.sin(life * Math.PI) * (0.42 + 0.28 * Math.sin(p.phase + t * 2));
            context.fillRect(px, py, 0.8 + speed, 0.8 + speed * 1.8);
          }
        };
        gsap.ticker.add(drift);
        sky.addEventListener("pointermove", point);
        // The route owns this effect, including changes to the motion preference.
        cleanupSky = () => {
          gsap.ticker.remove(drift);
          sky.removeEventListener("pointermove", point);
          motes.remove();
        };
      }
      if (page === "register")
        gsap.fromTo(
          ".pass-art",
          { rotateY: -38, rotateX: 12, rotateZ: -15 },
          {
            rotateY: 8,
            rotateX: 0,
            rotateZ: -5,
            scrollTrigger: {
              trigger: "#register",
              start: "top bottom",
              end: "center center",
              scrub: true,
            },
          },
        );
      if (home) {
        // Keep the shader and the reveal on the same reversible scroll timeline.
        const reveal = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        gsap.set(".memory, .openRecap", { autoAlpha: 0 });
        reveal
          .fromTo(journey, { current: 0 }, { current: 0.76, duration: 1 }, 0)
          .to(".departure", { autoAlpha: 0, scale: 1.13, duration: 0.29 }, 0)
          .to(".console", { autoAlpha: 0, duration: 0.2 }, 0)
          .to(
            ".cosmos picture",
            { scale: 3.4, opacity: 0.16, duration: 0.72 },
            0,
          )
          .fromTo(
            ".recapGate",
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.28 },
            0.26,
          )
          .fromTo(
            ".recapCopy",
            { scale: 0.68, y: 35 },
            { scale: 1, y: 0, duration: 0.48, ease: "power2.out" },
            0.27,
          )
          .fromTo(
            ".memory",
            { scale: 0.3, autoAlpha: 0 },
            { scale: 1, autoAlpha: 1, duration: 0.46, ease: "power2.out" },
            0.41,
          )
          .fromTo(
            ".openRecap",
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.19 },
            0.49,
          );
        gsap.from(".mission > *", {
          y: 22,
          opacity: 0,
          duration: 0.74,
          stagger: 0.09,
          ease: "power3.out",
        });
      } else if (page === "highlights") {
        gsap.fromTo(
          ".filmstrip img",
          { scale: 1.19 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".filmstrip",
              start: "top bottom",
              end: "center center",
              scrub: true,
            },
          },
        );
        gsap.from(".podium li", {
          y: 26,
          opacity: 0,
          stagger: 0.09,
          duration: 0.52,
          ease: "power2.out",
          scrollTrigger: { trigger: ".podium", start: "top 92%", once: true },
        });
      } else {
        gsap.from(
          "main section:not(#tracks) h2, main section > p, main .days, main .ticket-space",
          {
            y: 42,
            opacity: 0,
            rotateX: -12,
            transformPerspective: 800,
            duration: 0.76,
            stagger: 0.07,
            ease: "power3.out",
          },
        );
        gsap.utils
          .toArray<HTMLElement>(".listing, .trackRail button")
          .forEach((el, i) => {
            gsap.from(el, {
              x: 36,
              opacity: 0,
              duration: 0.6,
              delay: Math.min(i, 4) * 0.055,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 96%",
                toggleActions: "play none none reverse",
              },
            });
          });
      }
      return () => {
        cleanupSky?.();
        layout.disconnect();
        gsap.ticker.remove(frame);

        scroll.current = null;
        l.destroy();
      };
    },
    { dependencies: [reduce], revertOnUpdate: true },
  );
  const [closed, closeEvent] = useState(phase(Date.now()) === "after");
  const [applicationsClosed, closeApplications] = useState(Date.now() >= registrationCloses);
  useEffect(() => {
    const timer = setInterval(
      () => {
        closeEvent(phase(Date.now()) === "after");
        closeApplications(Date.now() >= registrationCloses);
      },
      1000,
    );
    return () => clearInterval(timer);
  }, []);
  const registerLink = closed ? "/highlights/" : "/register/";
  return (
    <Theme theme={themes[defaultThemeSlug]} mode="dark">
      <MotionConfig reducedMotion={reduce ? "always" : "never"}>
        <div
          data-page={home ? "home" : page}
          className={"site" + (reduce ? " still" : "")}
        >
          <a href={home ? "/about/" : "#content"} className="skip">
            {home ? "Skip introduction" : "Skip to content"}
          </a>
          <header>
            <div className="bar">
              <div className="summitBrand">
                <Logo />
                <svg
                  className="clubMark"
                  role="img"
                  aria-label="Synapse AI Club"
                  viewBox="42 74 1170 1020"
                >
                  <defs>
                    <filter id="clubAlpha" colorInterpolationFilters="sRGB">
                      <feColorMatrix
                        type="matrix"
                        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  4 4 4 0 -.14"
                      />
                    </filter>
                  </defs>
                  <image
                    href="/synapse.png"
                    width="1254"
                    height="1254"
                    filter="url(#clubAlpha)"
                  />
                </svg>
              </div>
              <nav aria-label="Summit">
                {["About", "Competitions", "Tracks", "Agenda", "Venue"].map((t) => (
                  <a
                    key={t}
                    aria-current={page === t.toLowerCase() ? "page" : undefined}
                    href={"/" + t.toLowerCase() + "/"}
                  >
                    {t}
                  </a>
                ))}
              </nav>
              <HStack gap={3} vAlign="center" className="tools">
                <a
                  href={registerLink}
                  className="registerLink"
                  aria-current={registerLink === "/" + page + "/" ? "page" : undefined}
                >
                  {closed ? "Recap" : "Register"} <ArrowUpRight size={17} />
                </a>
                <SiteIndex />
              </HStack>
            </div>
          </header>
          <main id="content" tabIndex={-1}>
            {!home && (
              <h1 className="sr-only">
                {pages[currentPage]} | 2nd Global AI Summit 2027 | GLA University
              </h1>
            )}
            {home && (
              <>
                <div id="home" data-year={newYear ? "2027" : "2026"} className={entering ? "entering" : undefined}>
                  {entering && (
                    <div className="entryCue" role="status">
                      <span aria-hidden="true">20<i><b>26</b><b>27</b></i></span>
                      <strong>Explore the summit</strong>
                    </div>
                  )}
                  <section className="flight" aria-label="Summit introduction">
                    <div className="cosmos">
                      <picture>
                        <source
                          media="(max-aspect-ratio: 101/100)"
                          srcSet="/portrait.webp"
                        />
                        <img alt="" src="/horizon.webp" fetchPriority="high" />
                      </picture>
                      {!reduce && gpu && (
                        <Fallback>
                          <Suspense fallback={null}>
                            <Cosmos
                              active={visible}
                              newYear={newYear}
                              started={entering}
                              journey={journey}
                            />
                          </Suspense>
                        </Fallback>
                      )}
                    </div>
                    <article className="departure">
                      <div className="mission">
                        <p>
                          <time dateTime="2027-01-30">30 Jan 2027</time>
                          <svg viewBox="0 0 65 12" aria-hidden="true">
                            <path d="M0 6H63M57 1L63 6 57 11" />
                          </svg>
                          <time dateTime="2027-02-01">01 Feb 2027</time>
                        </p>
                        <h1 aria-label="2nd Global AI Summit 2027 | GLA University">Global AI Summit<sup>2</sup></h1>
                        <a href="/venue/">
                          <MapPin size={16} /> GLA University, Greater Noida Campus
                        </a>
                        <HStack gap={3} vAlign="center" className="heroLinks">
                          <a
                            href="/about/"
                            onClick={(e) => {
                              if (
                                reduce ||
                                e.ctrlKey ||
                                e.metaKey ||
                                e.shiftKey ||
                                e.altKey ||
                                e.button !== 0
                              )
                                return;
                              e.preventDefault();
                              if (entering) return;
                              enter(performance.now());
                            }}
                          >
                            {entering ? "Entering…" : "Enter the summit"}{" "}
                            <ArrowRight size={19} />
                          </a>
                          <Button
                            size="lg"
                            href="/agenda/"
                            label="View agenda"
                            endContent={<ArrowUpRight size={17} />}
                          />
                        </HStack>
                      </div>
                    </article>
                    <footer className="console">
                      <Countdown />
                      <button
                        type="button"
                        className="recapLink"
                        onClick={revealRecap}
                      >
                        <ArrowDown size={16} /> Scroll for recap
                      </button>
                      <button className="yearSwitch" type="button" role="switch"
                        aria-label="Show the sunrise" aria-checked={newYear}
                        title={newYear ? "Return to the night sky" : "Switch to sunrise"}
                        onClick={() => setNewYear(!newYear)}>
                        <span>Night</span><i aria-hidden="true" /><span>Dawn</span>
                      </button>
                    </footer>
                    <div className="recapGate">
                      <img className="memory" src="/recap/team.jpg" alt="" />
                      <div className="recapCopy">
                        <span>24 &ndash; 25 January 2026</span>
                        <h2>AI Summit 1</h2>
                        <a className="openRecap" href="/highlights/">
                          View highlights <ArrowUpRight size={19} />
                        </a>
                      </div>
                      <img className="memory" src="/recap/demo.jpg" alt="" />
                    </div>
                  </section>
                </div>
              </>
            )}
            {page === "highlights" && <Highlights />}
            {page === "competitions" && <Competitions gpu={gpu && !reduce} />}
            {page === "about" && (
              <>
              <section id="about" className="landscape" tabIndex={-1}>
                {gpu && !reduce && <Fallback><Suspense fallback={null}><Moon /></Suspense></Fallback>}
                <article>
                  <small className="label">2nd Global AI Summit &nbsp; / &nbsp; 2027</small>
                  <h2>Three days.<br />Two <em>challenges.</em></h2>
                  <p>Build an AI agent in eight hours or join the 30-hour Hackathon. Meet the speakers at two panels and a guest lecture at GLA University, Greater Noida.</p>
                  <div className="exploreLinks">
                    <a href="/competitions/">
                      Compare events <ArrowUpRight size={17} />
                    </a>
                    <a href="/agenda/">
                      View agenda <ArrowUpRight size={17} />
                    </a>
                  </div>
                </article>
              </section>
              <section className="itinerary">
                <article>
                  <small className="label">30 Jan – 1 Feb &nbsp; / &nbsp; 2027</small>
                  <h2>At a glance</h2>
                  {["Agentathon & opening", "Hackathon kickoff", "Finals & awards"].map((name, i) =>
                    <a className="listing" href={"/agenda/#" + ["agent-kickoff","hack-start","final"][i]} key={name}
                      onPointerEnter={() => setOrbitDay([0, 1, 3][i])} onFocus={() => setOrbitDay([0, 1, 3][i])}>
                      <time>{["30 Jan","31 Jan","01 Feb"][i]}</time>{name}<ArrowUpRight size={18} />
                    </a>)}
                </article>
                <div className="photo" aria-hidden="true">
                  {inAbout && gpu && !reduce ? (
                    <Fallback>
                      <Suspense fallback={null}>
                        <Scene index={-1} day={orbitDay} />
                      </Suspense>
                    </Fallback>
                  ) : (
                    <img alt="" loading="lazy" src="/globe.png" />
                  )}
                </div>
              </section>
              <section className="fieldNotes">
                <small className="label">Organisers</small>
                <h3>GLA University, Greater Noida</h3>
                <p>The Department of Computer Engineering and Applications and E-Cell form the organising committee. The summit theme, co-organiser, partners and sponsors are coming soon.</p>
                <p>The first edition ran for two days with a 24-hour Hackathon. This year adds a full day, the Agentathon and a scored jury mentoring round.</p>
                <a className="link" href="/highlights/">First summit highlights <ArrowUpRight size={17} /></a>
              </section>
              </>
            )}
            {page === "tracks" && (
              <section id="tracks" aria-label="Summit tracks">
                <article className="trackIntro" aria-live="polite" key={study}>
                  <small className="label">Hackathon tracks &nbsp; / &nbsp; 0{study + 1} of 03</small>
                  <h2 className={"subject subject" + study}>AI with <em>{tracks[study][0].slice(8)}</em></h2>
                  <p>{tracks[study][1]}</p>
                  <HStack gap={4} vAlign="center" className="trackActions">
                    <a className="primary" href="/agenda/?event=Hackathon">
                      Hackathon agenda <ArrowUpRight size={17} />
                    </a>
                    <button onClick={() => setInspect(!inspect)} aria-pressed={inspect}>
                      <Box size={19} /> {inspect ? "Show artwork" : gpu && !reduce ? "Explore in 3D" : "View model"}
                    </button>
                  </HStack>
                </article>
                <figure className="artifact"
                  onTouchStart={e => { swipe.current = e.touches[0].clientX; }}
                  onTouchEnd={e => {
                    if (inspect || swipe.current === null) return;
                    const delta = e.changedTouches[0].clientX - swipe.current;
                    if (Math.abs(delta) > 55) advance(delta < 0 ? 1 : -1);
                  }}>
                  <Orbit />
                  {inspect ? (
                    <article className="model" key={study}>
                      <img src={"/models/track-" + model + ".png"} alt="" />
                      {inTracks && gpu && !reduce && (
                        <Fallback>
                          <Suspense fallback={null}>
                            <Scene index={model} />
                          </Suspense>
                        </Fallback>
                      )}
                    </article>
                  ) : (
                    <img key={study} src={"/edition/" + model + ".webp"} alt="" fetchPriority="high" />
                  )}
                  {inspect && <figcaption>
                    {["Classification","Data retrieval","Motion control"][study]}
                    {gpu && !reduce && " · Drag to rotate"}
                  </figcaption>}
                </figure>
                <nav className="trackRail" aria-label="Choose a track"
                  onKeyDown={e => {
                    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                      e.preventDefault();
                      const i = (study + (e.key === "ArrowLeft" ? -1 : 1) + tracks.length) % tracks.length;
                      changeStudy(i);
                      e.currentTarget.querySelectorAll<HTMLButtonElement>("[aria-pressed]")[i].focus();
                    }
                  }}>
                  <button aria-label="Previous track" onClick={() => advance(-1)}><ChevronLeft /></button>
                  {tracks.map(([name], i) => (
                    <button key={name} aria-label={name} aria-pressed={study === i} onClick={() => changeStudy(i)}>
                      <img src={"/edition/" + trackModels[i] + ".webp"} alt="" />
                      <b>{name}</b>
                    </button>
                  ))}
                  <button aria-label="Next track" onClick={() => advance(1)}><ChevronRight /></button>
                </nav>
              </section>
            )}
            {page === "agenda" && (
              <Agenda track={track} setTrack={filter} notify={note} />
            )}
            {(page === "speakers" || page === "workshops") && (
              <Lineup page={page} />
            )}
            {page === "venue" && (
              <section id="venue" className="landscape" data-zoomed={maps}>
                <div className="earthPlate">
                  <div className="atlas">
                    <button className="beacon" disabled={maps} onClick={() => load(true)} aria-label="Zoom to GLA University, Greater Noida Campus">
                      <span>GLA University<small>Greater Noida Campus</small></span>
                    </button>
                  </div>
                </div>
                <article>
                  <small className="label"><MapPin size={16} /> Knowledge Park II &nbsp; / &nbsp; India</small>
                  <h2>Greater<br /><em>Noida</em></h2>
                  <h3>{place}</h3>
                  <p>{address}</p>
                  <p>Room 403 hosts the main stage. The Hackathon runs in Test Centers 1 and 2, with extra mentoring in Rooms 401, 402 and 405. Agentathon room assignments are coming soon.</p>
                  <div className="actions">
                    <a className="primary" href={"https://www.google.com/maps/dir/?api=1&destination=" + map + "&destination_place_id=ChIJFZNX3fHBDDkRi8HhN-DFG3Q"}>
                      Get directions <ArrowUpRight size={17} />
                    </a>
                    <button onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(address);
                        note("Address copied");
                      } catch { note("Copy unavailable"); }
                    }}>Copy address</button>
                  </div>
                </article>
                <div className="campus">
                  {maps && <div className="mapViewport" data-lenis-prevent>
                    <Suspense fallback={<span role="status">Locating campus…</span>}>
                      <CampusMap reduce={reduce}/>
                    </Suspense>
                  </div>}
                  <button className="mapToggle" aria-expanded={maps} onClick={() => load(!maps)}>
                    <MapPin size={17} /> {maps ? "Back to orbit" : "Zoom to campus"}
                  </button>
                </div>
              </section>
            )}
            {page === "faq" && (
              <section id="faq">
                <article className="observatory">
                  <small className="label">Visitor guide &nbsp; / &nbsp; FAQ</small>
                  <h2>Questions<br /><em>& answers</em></h2>
                </article>
                <article className="answers">
                  <label><Search size={18} />
                    <input type="search" aria-label="Search questions" placeholder="Search questions" value={question} onChange={e => ask(e.target.value)} />
                  </label>
                  {matches.map(([q, a]) => (
                    <details key={q} name="questions">
                      <summary>{q}<Plus size={21} /></summary>
                      <p>{a}</p>
                      {q.includes("Delhi") && <a className="link" href="/venue/">Campus directions <ArrowUpRight size={16} /></a>}
                    </details>
                  ))}
                  {!matches.length && <p role="status">No matches. <button className="link" onClick={() => ask("")}>Show all questions</button></p>}
                </article>
              </section>
            )}
            {page === "register" && (
              <section id="register">
                <div>
                  <small className="label">Registration &nbsp; / &nbsp; Unstop</small>
                  <h2>{closed ? "Thank you." : applicationsClosed ? "Entries closed" : <>Team<br /><em>registration</em></>}</h2>
                  <p>Choose one competition per participant. Apply with three members for the Agentathon or two to three for the Hackathon.</p>
                  <p>Applications run from 20 December 2026 to 25 January 2027 at 11:59 pm IST. Hackathon teams must submit a Round 1 PPT by the same deadline.</p>
                  <p>Selected teams are announced on 28 January. Confirm by noon IST on 29 January for the Agentathon or 30 January for the Hackathon.</p>
                  {!applicationsClosed && !url && <p>Unstop registration link coming soon.</p>}
                  <div className="actions">
                    {url && !applicationsClosed && (
                      <a className="primary" href={url}>
                        Register on Unstop <ArrowUpRight />
                      </a>
                    )}
                    <a href="/competitions/" className="link">Rules and prizes <ArrowUpRight size={17} /></a>
                    <button className="primary" onClick={() => show(true)}>
                      Preview my pass
                    </button>
                    <a
                      className="link"
                      href={
                        "https://wa.me/?text=" +
                        encodeURIComponent(
                          "2nd Global AI Summit 2027 | GLA University · 30 Jan – 1 Feb 2027 " +
                            location.origin,
                        )
                      }
                    >
                      Share on WhatsApp <ArrowUpRight />
                    </a>
                  </div>
                </div>
                <div className="ticket-space">
                  <button
                    className="pass-art"
                    onPointerMove={e => {
                      if (reduce || e.pointerType !== "mouse") return;
                      const r = e.currentTarget.getBoundingClientRect();
                      const x = (e.clientX-r.left)/r.width - 0.5;
                      const y = 0.5 - (e.clientY-r.top)/r.height;
                      e.currentTarget.style.rotate = `${y} ${x} 0 ${Math.hypot(x,y) * 19}deg`;
                    }}
                    onPointerLeave={e => { e.currentTarget.style.rotate = ""; }}
                    onClick={() => show(true)}
                    title="Personalize a souvenir"
                  >
                    <span>GLA UNIVERSITY &nbsp; / &nbsp; GREATER NOIDA</span>
                    <strong>
                      GLOBAL AI
                      <br />
                      SUMMIT 2
                    </strong>
                    <img src="/horizon.webp" alt="" />
                    <span>30 JAN — 01 FEB 27</span>
                    <em>PREVIEW · NOT FOR ENTRY</em>
                  </button>
                </div>
              </section>
            )}
          </main>
          {!home && (
            <footer>
              <a href="/">GLOBAL AI SUMMIT<sup>2</sup></a>
              <a href="https://www.gla.ac.in/">© GLA University</a>
              <a href={next ? "/" + next.toLowerCase() + "/" : "/"}>
                <small>{next ? "Next" : "Back to"}</small> {next || "Home"} <ArrowRight size={20} />
              </a>
            </footer>
          )}
          <dialog
            ref={dialog}
            aria-label="Preview pass"
            onClose={() => show(false)}
          >
            <button
              aria-label="Close"
              className="close"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            {modal && <Pass />}
          </dialog>
          {toast && <aside role="status">{toast}</aside>}
        </div>
      </MotionConfig>
    </Theme>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

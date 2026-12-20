import { Button } from "@astryxdesign/core/Button";
import { useEffect, useState } from "react";
import { Bookmark, ChevronDown, Link2, Search } from "lucide-react";
import { motion } from "motion/react";
import { calendar, dates, days, sessions } from "./event";
const savedKey = "summit-2027-saved";
function savedSessions() {
  try {
    const ids = new Set(localStorage.getItem(savedKey)?.split(","));
    return sessions.filter(s => ids.has(s.id)).map(s => s.id);
  } catch {
    return [];
  }
}
export default function Agenda({
  track,
  setTrack,
  notify,
}: {
  track: string;
  setTrack: (s: string) => void;
  notify: (s: string) => void;
}) {
  const [day, setDay] = useState(() =>
    Math.min(days.length - 1, Math.max(0, Math.floor((Date.now() - Date.parse(days[0] + "T00:00:00+05:30")) / 86400000))),
  );
  const [saved, save] = useState(savedSessions);
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === savedKey || event.key === null) save(savedSessions());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const [mine, only] = useState(false),
    [query, search] = useState(""),
    [type, kind] = useState("");
  function reset() {
    search("");
    kind("");
    only(false);
    setTrack("");
  }
  useEffect(() => {
    if (track && !mine) {
      setDay(current => sessions.some(s => s.day === current && s.programme === track)
        ? current : sessions.find(s => s.programme === track)?.day ?? 0);
    }
  }, [track, mine]);
  const [pending, setPending] = useState("");
  useEffect(() => {
    if (!pending) return;
    const el = document.getElementById(pending);
    if (el instanceof HTMLDetailsElement) {
      el.open = true;
      el.scrollIntoView({ block: "center" });
      setPending("");
    }
  }, [pending, day]);
  useEffect(() => {
    function deep() {
      const item = sessions.find((s) => "#" + s.id === location.hash);
      if (item) {
        reset();

        setDay(item.day);
        setPending(item.id);
      }
    }
    deep();
    window.addEventListener("hashchange", deep);
    return () => window.removeEventListener("hashchange", deep);
  }, []);
  const [now, tick] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => tick(Date.now()), 15000);
    return () => clearInterval(id);
  }, []);
  const upcoming = sessions.find((s) => !s.tentative && s.from > now);
  const shown = sessions.filter(
    (s) =>
      (mine ? saved.includes(s.id) : day === s.day) &&
      (!track || track === s.programme) &&
      (!type || type === s.type) &&
      [s.title, s.room, s.programme, s.detail].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section id="agenda">
      <article className="programHead" data-day={day}>
        <small className="label">30 Jan — 1 Feb 2027 &nbsp; / &nbsp; IST</small>
        <h2>Summit agenda</h2>
        <p>All times in India Standard Time. Select a session for details and calendar links.</p>
      </article>
      <div className="days">
        {dates.map((d, i) => (
          <button
            key={d}
            aria-pressed={!mine && i === day}
            onClick={() => {
              only(false);
                if (track && !sessions.some(s => s.day === i && s.programme === track)) setTrack("");
              setDay(i);
            }}
          >
            Day 0{i + 1}
            <span>{d}</span>
          </button>
        ))}
        <button aria-pressed={mine} onClick={() => { reset(); only(!mine); }}>
          <Bookmark size={16} /> My schedule ({saved.length})
        </button>
      </div>

          <div className="filters">
            <label>
              <Search size={18} />
              <input
                placeholder="Search sessions"
                aria-label="Search sessions"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
            </label>
            <select
              aria-label="Programme"
              value={track}
              onChange={(e) => setTrack(e.target.value)}
            >
              <option value="">All events</option>
              {["Summit", "Agentathon", "Hackathon"].map(name => <option key={name}>{name}</option>)}
            </select>
            <select
              aria-label="Type"
              value={type}
              onChange={(e) => kind(e.target.value)}
            >
              <option value="">All formats</option>
              {Array.from(new Set(sessions.map(s => s.type))).map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <Button label="Reset" onClick={reset} variant="ghost" />
          </div>
          <motion.div
            key={String(mine) + day}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 1 }}
          >
            {shown.map((s) => {
              const marked = saved.includes(s.id),
                links = calendar(s);
              return (
                <div className="session" key={s.id}>
                  <details id={s.id}>
                    <summary>
                      <strong>
                        {mine && dates[s.day] + " · "}
                        {s.time}{s.until && " – " + s.until}{s.overnight && " (+1 day)"}
                        {s.tentative ? " · Provisional" : s.from <= now && now < s.to ? " · LIVE" : s === upcoming ? " · Up next" : ""}
                      </strong>
                      <div>
                        {s.title}
                        <p>
                          {s.programme} · {s.room}
                        </p>
                      </div>
                      <ChevronDown />
                    </summary>
                    <p>{s.detail}</p>
                    <div className="flex flex-wrap gap-5 my-4">
                      <a
                        className="link"
                        download={s.id + ".ics"}
                        href={links.ics}
                      >
                        Download .ics
                      </a>
                      <a
                        className="link"
                        href={links.google}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Google Calendar
                      </a>
                      <button
                        onClick={async () => {
                          try {
                            await navigator.clipboard.writeText(location.origin + "/agenda/#" + s.id);
                            notify("Link copied");
                          } catch {
                            notify("Copy unavailable");
                          }
                        }}
                      >
                        <Link2 size={17} /> Copy link
                      </button>
                    </div>
                  </details>
                  <button
                    aria-label={(marked ? "Remove from schedule: " : "Save ") + s.title}
                    aria-pressed={marked}
                    onClick={() => {
                      const next = marked
                        ? saved.filter((id) => id !== s.id)
                        : [...saved, s.id];
                      save(next);
                      try {
                        localStorage.setItem(savedKey, next.join(","));
                        notify(marked ? "Session removed" : "Saved to My schedule");
                      } catch {
                        notify("Changed for this visit only");
                      }
                    }}
                  >
                    <Bookmark fill={marked ? "currentColor" : "none"} />
                  </button>
                </div>
              );
            })}
            {!shown.length && (
              <p>
                {mine
                  ? saved.length ? "No saved sessions match your filters." : "Bookmark a session to see it here."
                  : "No matching sessions for this day. Try another day or reset the filters."}
              </p>
            )}
          </motion.div>
    </section>
  );
}

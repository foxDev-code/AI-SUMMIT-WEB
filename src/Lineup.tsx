import { Orbit } from "./Orbit";
import { sessions, dates } from "./event";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
type Speaker = {
  name: string;
  role: string;
  photo: string;
  bio: string;
  linkedin: string;
  sessionId: string;
};
export const speakers: Speaker[] = [];
export const sponsors: { name: string; logo: string; tier: string }[] = [];
export const gallery: { src: string; caption: string }[] = [];
export const workshops: {
  title: string;
  instructor: string;
  details: string;
  sessionId: string;
}[] = [];
export function Lineup({ page }: { page: string }) {
  const talks = page === "speakers";
  const [person, pick] = useState<Speaker>(),
    [index, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  function move(n: number) {
    select((i) => (i + n + gallery.length) % gallery.length);
  }
  return (
    <>
      <div className="lineup">
        {page === "speakers" && (
          <section id="speakers">
            <small className="label">Talks & panels</small>
            <h2>Speakers</h2>
            {speakers.length ? (
              <div className="tiles">
                {speakers.map((s) => (
                  <button
                    key={s.name}
                    onClick={() => {
                      pick(s);
                      dialog.current?.showModal();
                    }}
                  >
                    <img src={s.photo} alt="" loading="lazy" />
                    {s.name}
                    <span>{s.role}</span>
                  </button>
                ))}
              </div>
            ) : (
              <>
                <p>Two panels and a guest lecture in Room 403. Speaker names, panelists, moderators and topics are coming soon.</p>
                <figure className="artifact">
                  <Orbit />
                  <img src="/edition/speakers.webp" alt="" />
                </figure>
              </>
            )}
          </section>
        )}
        {page === "workshops" && (
          <section id="workshops" className="landscape">
            <small className="label">Workshops &nbsp; / &nbsp; Greater Noida</small>
            <h2>Workshops</h2>
            {workshops.length ? (
              workshops.map((w) => (
                <a
                  className="track"
                  key={w.sessionId}
                  href={"/agenda/#" + w.sessionId}
                >
                  <span>↗</span>
                  <h3>{w.title}</h3>
                  <p>
                    {w.instructor} · {w.details}
                  </p>
                </a>
              ))
            ) : (
              <>
                <p>
                  Workshop details are coming soon. Explore the Agentathon and Hackathon in the meantime.
                </p>
                <a className="primary" href="/competitions/">Compare competitions <ArrowUpRight size={17} /></a>
              </>
            )}
          </section>
        )}
        {talks && (
          <section className="programList">
            <small className="label">In Room 403 · All times IST</small>
            {sessions.filter(s => s.type === "Panel" || s.type === "Lecture").map(s =>
              <a className="listing" key={s.id} href={"/agenda/#" + s.id}>
                <time>{dates[s.day].split(", ")[1]}</time>
                {s.title}
                <small>{s.time} – {s.until}</small>
                <ArrowUpRight size={19} />
              </a>
            )}
          </section>
        )}
      </div>
      {!!sponsors.length && (
        <section>
          <h2>Sponsors</h2>
          <div className="tiles">
            {sponsors.map((s) => (
              <div key={s.name}>
                <img src={s.logo} loading="lazy" alt={s.name} />
                {s.tier}
              </div>
            ))}
          </div>
        </section>
      )}
      {!!gallery.length && (
        <section>
          <h2>Summit gallery</h2>
          <div className="tiles">
            {gallery.map((g, i) => (
              <button
                key={g.src}
                onClick={() => {
                  pick(undefined);
                  select(i);
                  dialog.current?.showModal();
                }}
              >
                <img src={g.src} alt={g.caption} loading="lazy" />
              </button>
            ))}
          </div>
        </section>
      )}
      <dialog
        aria-label={person?.name || "Gallery"}
        ref={dialog}
        onKeyDown={(e) => {
          if (!person && e.key === "ArrowLeft") move(-1);
          if (!person && e.key === "ArrowRight") move(1);
        }}
      >
        <button onClick={() => dialog.current?.close()}>Close ×</button>
        {person ? (
          <>
            <h3>{person.name}</h3>
            <p>{person.bio}</p>
            <a className="link" href={person.linkedin}>
              LinkedIn
            </a>{" "}
            ·{" "}
            <a
              href={"/agenda/#" + person.sessionId}
              onClick={() => dialog.current?.close()}
            >
              View session
            </a>
          </>
        ) : (
          gallery.length > 0 && (
            <>
              <img src={gallery[index].src} alt={gallery[index].caption} />
              <p>{gallery[index].caption}</p>
              <div className="actions">
                <button onClick={() => move(-1)}>Previous</button>
                <button onClick={() => move(1)}>Next</button>
              </div>
            </>
          )
        )}
      </dialog>
    </>
  );
}

import { ArrowUpRight, ChevronDown, Hand, Layers3 } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Fallback } from "./Fallback";
import { Orbit } from "./Orbit";

const MachineScene=lazy(()=>import("./MachineScene"));
const events = [
  {name:"Agentathon", date:"30 January", hours:8, size:"3 members", teams:50, capacity:"150 participants",
    jury:5, selection:"First 50 teams", prizes:["₹11,000","₹7,500","₹5,000"],pool:"₹23,500",
    brief:"Get the problem at kickoff. Build a working AI agent and show the jury what it can do by evening."},
  {name:"Hackathon", date:"31 January – 1 February", hours:30, size:"2–3 members", teams:70, capacity:"Up to 210 participants",
    jury:15, selection:"Round 1 PPT review and waiting list", prizes:["₹31,000","₹21,000","₹11,000"],pool:"₹63,000",
    brief:"Build through the night in AI with Cyber, Cloud or IoT. Refine your project with a mentor, then give a three-minute demo."},
];

function Stage({robot,gpu}:{robot:boolean;gpu:boolean}) {
  const stage = useRef<HTMLElement>(null);
  const [active, setActive]=useState(false);
  const [loaded, setLoaded]=useState(false);
  const [action, act]=useState(0);
  useEffect(()=>{
    const observe=new IntersectionObserver(([entry])=>{
      setActive(entry.isIntersecting);
      if(entry.isIntersecting) setLoaded(true);
    });
    observe.observe(stage.current!);
    return ()=>observe.disconnect();
  },[]);
  return <figure className="machine" ref={stage}>
    <Orbit />
    <img alt="" loading={robot?"eager":"lazy"} src={robot?"/models/scout.png":"/models/chip.png"} />
    {gpu && loaded && <Fallback>
      <Suspense fallback={null}>
        <MachineScene robot={robot} active={active} action={action} />
      </Suspense>
    </Fallback>}
    <figcaption>
      <small>Drag to rotate</small>
      <button type="button" onClick={()=>act(robot?performance.now():action>0?-1:1)}>
        {robot ? <Hand size={16}/> : <Layers3 size={16}/>}
        {robot?"Wave hello":action>0?"Assemble chip":"Separate layers"}
      </button>
    </figcaption>
  </figure>
}

function Challenge({index,gpu,children}:{index:number;gpu:boolean;children:ReactNode}) {
  const e=events[index];
  return <section className="challenge" id={e.name.toLowerCase()} aria-labelledby={"event-"+index}>
    <Stage robot={index===0} gpu={gpu}/>
    <article>
      <small className="label">{e.date} 2027 / {e.hours}&nbsp;hours</small>
      <h2 id={"event-"+index}>{e.name}</h2>
      <p>{e.brief}</p>
      <dl className="entryFacts">
        <dt>Team size</dt><dd>{e.size}</dd>
        <dt>Capacity</dt><dd>{e.teams} teams · {e.capacity}</dd>
        <dt>Selection</dt><dd>{e.selection}</dd>
        <dt>Jury</dt><dd>{e.jury} members</dd>
      </dl>
      <nav className="exploreLinks" aria-label={e.name+" links"}>
        <a href="/register/">Registration <ArrowUpRight size={17}/></a>
        <a href={index?"/tracks/":"/agenda/?event=Agentathon"}>{index?"Hackathon tracks":"Agentathon schedule"} <ArrowUpRight size={17}/></a>
      </nav>
      <aside className="winnings" aria-label={e.name+" prizes"}>
        <h3>{e.pool} <small>prize pool</small></h3>
        <ol>{e.prizes.map((prize,i)=><li key={prize}><small>{["First","Second","Third"][i]} prize</small>{prize}</li>)}</ol>
      </aside>
      {index===1 && <p className="ranking">Hackathon prize ranking by theme or overall is pending confirmation.</p>}
      {children}
    </article>
  </section>
}

export function Competitions({gpu=false}:{gpu?:boolean}) {
  return (
    <article id="competitions">
      <nav className="chooseEvent" aria-label="Jump to competition">
        <strong>Choose one event.</strong>
        <a href="#agentathon">Agentathon <ChevronDown size={15}/></a>
        <a href="#hackathon">Hackathon <ChevronDown size={15}/></a>
      </nav>
      <Challenge index={0} gpu={gpu}>
      <details>
        <summary>Brief and submission<ChevronDown /></summary>
        <p>Check in from 8 to 10 am on Saturday. Competition rooms are coming soon. At 10:20 am in Room 403, the organisers reveal the problem statement and rules. Build an AI agent for that problem.</p>
        <p>The faculty review is for feedback. Submit a working agent or demo, source code, a description and your tools list. Late submissions are rejected. The final cutoff is coming soon.</p>
        <a className="link" href="/agenda/?event=Agentathon">Agentathon schedule <ArrowUpRight size={17} /></a>
      </details>
      <details>
        <summary>Judging<ChevronDown /></summary>
        <p>Each team has about 2½ minutes for its demo. Judges score out of 50. Your score is the average from your room’s jury. The top three teams across both rooms win.</p>
        <p>Proposed criteria are idea and use case (25%), agent design and technical build (25%), working demo (20%), usefulness and impact (20%) and presentation (10%). Demo and agent design break ties first, followed by a decision from the jury head and faculty lead.</p>
      </details>
      </Challenge>
      <Challenge index={1} gpu={gpu}>
      <details>
        <summary>Brief and submission<ChevronDown /></summary>
        <p>Submit your Round 1 PPT on Unstop by 25 January at 11:59 pm IST. Choose AI with Cyber, AI with Cloud or AI with IoT. Detailed problem statements are coming soon.</p>
        <p>Check in on Sunday from 8 to 9:30 am. Building starts at 10 am. The first faculty review gives feedback and all teams continue. Three judges mentor each team during the scored round. The first checkpoint is at 6:30 pm.</p>
        <p>Stop coding at 11 am on Monday. Submit your GitHub link, README, description and tools list. Late submissions are rejected. The 30-hour format includes evaluation. The exact competition end time is pending confirmation.</p>
        <a className="link" href="/agenda/?event=Hackathon">Hackathon schedule <ArrowUpRight size={17} /></a>
      </details>
      <details>
        <summary>Judging<ChevronDown /></summary>
        <p>Five judges in each of three zones evaluate the final projects. Prepare a three-minute demo followed by two minutes of questions. The mentor and final rounds count equally. The mentor scoring scale is pending confirmation.</p>
        <p>Proposed criteria are innovation (25%), implementation and demo (25%), theme relevance and AI use (20%), impact (20%) and presentation (10%). Ties go to the higher final-round average, then the higher mentor-round average, then to the jury head and faculty lead.</p>
      </details>
      </Challenge>
      <section className="sharedRules">
      <p>Each participant may enter only one competition. Winners complete a details form for payment within three to five days, subject to applicable tax.</p>
      <details>
        <summary>Rules for both events<ChevronDown /></summary>
        <p>Bring a photo ID for each team member, sign the one-event declaration and wear your event ID. Build original work during the event. Plagiarism and pre-built projects can lead to disqualification. Jury members score independently and skip teams they know.</p>
        <p>Follow official announcements for any time changes. Report equipment problems or concerns to a volunteer. Medical and safety concerns go directly to the event leads.</p>
        <a href="/faq/" className="link">Meals, overnight arrangements and more <ArrowUpRight size={17} /></a>
      </details>
      </section>
    </article>
  );
}

import type { ReactNode } from "react";
import { cloths } from "../lib/kanga.ts";
import { skyColour, skyGradient, toCss } from "../lib/sky.ts";
import Kanga from "./kanga";
import Loom from "./loom";
import SkyWindow from "./sky-window";

const LINKEDIN = "https://www.linkedin.com/in/daniel-o-529011166";
const GITHUB = "https://github.com/254Odeke";

/** The page runs through one day. Each chapter starts at the sky colour where the last one ended. */
const sky = {
  morning: toCss(skyColour(1, 50)),
  midMorning: toCss(skyColour(25, 60)),
  noon: toCss(skyColour(70, 85)),
  lateAfternoon: toCss(skyColour(25, 6)),
  sunset: toCss(skyColour(1, 4)),
};
const NIGHT = "#0a1c33";
const fade = (...colours: string[]) => ({ background: `linear-gradient(${colours.join(", ")})` });

const loves = [
  ["community", "Community"],
  ["justice", "Justice"],
  ["art", "Art"],
  ["technology", "Technology"],
  ["science", "Science"],
] as const;

const articles = [
  "Using Structured Community Dialogues to Address FGM in Kenya",
  "Demystifying Bodily Autonomy and Integrity",
  "Fighting HIV & AIDS Requires More",
  "Engage Young People to Amplify Their Voices",
];

const results = [
  ["26 Staff", "are moving from spreadsheets and paper to one Dynamics 365 system I designed at NAYA. Payroll already runs on it, and the rest goes live in January 2027."],
  ["$3,000 to $0", "is what happened to NAYA's yearly software and hosting bill once I moved it to Microsoft non-profit grants."],
  ["60% Less", "network downtime for 150 staff at Kenya's State Department for Labour, after I locked down device and network settings."],
  ["65 to 110", "daily visitors to the Kenya High Commission's website in New Delhi, after I redesigned it and hardened its security."],
];

const path = [
  ["2025 to now", "Solutions Architect, before that IT Systems Consultant", "NAYA, Nairobi"],
  ["2023 to 2024", "ICT Intern, Presidential Digital Talent Programme", "ICT Authority, Kenya"],
  ["2024", "Graduate Trainee", "Oracle"],
  ["2022 to 2025", "Co-Founder, CTO and COO", "Hela Financial"],
  ["2022", "Web Administrator", "Kenya High Commission, New Delhi"],
  ["2018 to 2022", "B.Tech Computer Science and Engineering, First Class", "JNTU Anantapur, India"],
  ["2013 to 2017", "BSc Physics", "University of Eldoret, Kenya"],
];

/** Fixed star positions, so the server and browser draw the same sky. */
const stars = Array.from({ length: 90 }, (_, i) => ({
  x: (i * 61.803) % 100,
  y: (i * 38.197 * 1.7) % 100,
  r: 0.6 + ((i * 7) % 5) * 0.25,
}));

function Saying({ of }: { of: keyof typeof cloths }) {
  return (
    <p className="saying">
      <span lang="sw">{cloths[of].saying}</span>
      <br />
      {cloths[of].meaning}
    </p>
  );
}

function Chapter({ id, title, children }: { id: keyof typeof cloths; title: string; children: ReactNode }) {
  return (
    <div className="chapter wrap">
      <div className="hung">
        <Kanga cloth={cloths[id]} id={`${id}-large`} width={720} height={500} />
      </div>
      <div>
        <h2>{title}</h2>
        <Saying of={id} />
        {children}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#community">
        Skip to Content
      </a>
      <header className="hero" style={{ background: skyGradient(50) }}>
        <nav className="wrap" aria-label="Main">
          <strong>Daniel Odeke</strong>
          <span>
            <a href={LINKEDIN}>LinkedIn</a>
            <a href={GITHUB}>GitHub</a>
          </span>
        </nav>
        <div className="wrap pitch">
          <h1>I speak up for young people, then build the systems that serve them</h1>
          <p>Solutions architect, writer and physicist in Nairobi.</p>
          <a className="button" href="#contact">
            Work with Me
          </a>
        </div>
        <div className="line">
          {loves.map(([id, title]) => (
            <a key={id} href={`#${id}`} className={`cloth ${id}`} aria-label={title}>
              <Kanga cloth={cloths[id]} id={`${id}-small`} width={260} height={364} />
            </a>
          ))}
          <img src="/daniel-odeke.png" width={400} height={423} alt="Daniel Odeke in a navy suit, blue tie and glasses, smiling" />
        </div>
      </header>

      <main>
        <section id="community" style={fade(sky.morning, sky.midMorning)}>
          <Chapter id="community" title="Community">
            <p>
              My first job was in a cyber café in Malaba, on the Ugandan border, helping people send emails and print
              documents. I still like that part of the work best: sitting beside someone until the computer makes sense.
            </p>
            <p>
              At university in India I started and led the International Students Association. In Nairobi I trained 57
              government staff to use their devices safely, and I now work for the Network for Adolescent and Youth of
              Africa (NAYA).
            </p>
          </Chapter>
        </section>

        <section id="justice" style={fade(sky.midMorning, sky.noon)}>
          <div className="wrap brief">
            <div>
              <h2>Justice</h2>
              <Saying of="justice" />
              <p>
                In March 2013 I was an election observer in Busia. Ten years later I began writing about the health and
                rights of young Kenyans: 23 opinion articles so far, seven of them in national dailies.
              </p>
              <p>
                I also sent the government comments on its Digital Health Act regulations. I asked for clearer consent,
                stronger protection of patient data and a plan for the first hours after a breach.
              </p>
            </div>
            <div className="hung">
              <Kanga cloth={cloths.justice} id="justice-large" width={720} height={500} />
            </div>
            <div className="articles">
              <h3>Some of What I&apos;ve Written</h3>
              <ul>
                {articles.map((title) => (
                  <li key={title}>{title}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="art" style={fade(sky.noon, sky.lateAfternoon)}>
          <div className="wrap">
            <div className="art-intro">
              <div>
                <h2>Art</h2>
                <Saying of="art" />
              </div>
              <p>
                The cloths on this page are drawn after the kanga, which East Africans wear, give and hang on the wall.
                Each one has a border, a centre and a saying, so it is a picture and a message at once. I wrote these in
                code. One can be yours.
              </p>
            </div>
            <Loom />
          </div>
        </section>

        <section id="technology" style={fade(sky.lateAfternoon, sky.sunset)}>
          <Chapter id="technology" title="Technology">
            <p>
              I design systems for organisations that can&apos;t afford to waste money, and I stay until their staff can
              run them. I work mostly with Dynamics 365, Microsoft 365 and Azure, and write C#, TypeScript, Python and SQL.
            </p>
            <p>
              <a href="https://254odeke.github.io/header-check/">Header Check</a> is a small tool I made to show which
              security protections a website is missing. <a href={`${GITHUB}/header-check`}>Its code is open</a>.
            </p>
          </Chapter>
          <div className="wrap">
            <dl className="results">
              {results.map(([figure, text]) => (
                <div key={figure}>
                  <dt>{figure}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <h3 className="path-title">Where I&apos;ve Been</h3>
            <ol className="path">
              {path.map(([when, role, where]) => (
                <li key={role}>
                  <span>{when}</span>
                  <strong>{role}</strong>
                  <span>{where}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="dusk" style={fade(sky.sunset, "#e58a5b", "#8d4a63", "#2f2f56", NIGHT)} />

        <section id="science" className="night">
          <svg className="stars" aria-hidden="true">
            {stars.map(({ x, y, r }) => (
              <circle key={x} cx={`${x}%`} cy={`${y}%`} r={r} fill="#fff6e6" />
            ))}
          </svg>
          <Chapter id="science" title="Science">
            <p>
              Physics came first. After my degree I worked at Moi Teaching and Referral Hospital, supporting the machine
              that treats cancer with radiation and helping to keep its staff and patients safe.
            </p>
          </Chapter>
          <div className="wrap reveal">
            <div>
              <h3>You Have Just Scrolled Through a Day</h3>
              <p>
                The page began in the morning and ended here. I didn&apos;t pick those daytime colours by eye. They are
                calculated from Rayleigh scattering: air scatters blue light far more than red, so a high sun gives a blue
                sky and a low one lets the red through.
              </p>
              <p>Move the sun and the same equation draws the sky again.</p>
            </div>
            <SkyWindow />
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="dawn" style={fade(NIGHT, "#2f4a7a", "#e9a98a", sky.morning)} />
        <div className="close" style={fade(sky.morning, sky.noon)}>
          <div className="wrap">
            <h2>Tomorrow Needs Building</h2>
            <p>
              If you are working on something that should serve people better, I would like to hear about it. I speak
              English and Kiswahili, get by in Telugu and am learning German.
            </p>
            <a className="button" href={LINKEDIN}>
              Message Me on LinkedIn
            </a>
            <p className="small">
              This site sets no cookies and collects nothing. <a href={`${GITHUB}/254odeke.github.io`}>Read its code</a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

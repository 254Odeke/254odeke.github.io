import type { ReactNode } from "react";
import { cloths } from "../lib/kanga.ts";
import { writing } from "../lib/writing.ts";
import Kanga from "./kanga";
import Loom from "./loom";
import { ArtScene, PhysicsScene, TechnologyScene } from "./scenes";
import SkyWindow from "./sky-window";

const LINKEDIN = "https://www.linkedin.com/in/daniel-o-529011166";
const GITHUB = "https://github.com/254Odeke";

const loves = [
  ["community", "Community"],
  ["justice", "Justice"],
  ["art", "Art"],
  ["technology", "Technology"],
  ["science", "Science"],
] as const;

const budgets = [
  ["Nairobi County", "2023 to 2025", "I campaigned for 10% more for health in the 2023/24 budget, and 15% more in the 2024/25 proposal."],
  ["Kenya", "2025", "I reviewed the national Budget Policy Statement and set out the gaps in health, debt and county funding."],
  ["Nairobi County", "2025", "I compared the county's health plans year by year. NAYA's memorandum to the County Assembly showed that the HIV testing money came to about 200 shillings a person, too little to pay for a test."],
];

const change = [
  [PhysicsScene, "Physics", "Sunlight can pump clean water and keep the lights on in a clinic. My own physics went into protecting cancer patients and hospital staff around radiation."],
  [TechnologyScene, "Technology", "A phone can bring a health worker, a lesson or a market closer to home. At a community organisation in Busia, I led the team that used its records to find orphans and vulnerable children who needed support."],
  [ArtScene, "Art", "A mural, a song or a poem gets people talking, and that talk is where new policy starts. It keeps a cause alive long after the meeting ends."],
] as const;

const forms = [
  ["Poetry", "People repeat a good line long after they have forgotten the report."],
  ["Music", "Eric Wainaina's \u201cNchi ya Kitu Kidogo\u201d had a whole country singing about bribery."],
  ["Protest", "A chant and a hand-painted placard can put a question to power that a letter can't."],
  ["Social Art", "Murals, theatre and cloth reach people who will never open a policy document."],
];

const results = [
  ["26 Staff", "are moving from spreadsheets and paper to one Dynamics 365 system I designed at NAYA. Payroll already runs on it, and the rest goes live in January 2027."],
  ["$3,000 to $0", "is what happened to NAYA's yearly software and hosting bill once I moved it to Microsoft non-profit grants."],
  ["60% Less", "network downtime for 150 staff at Kenya's State Department for Labour, after I locked down device and network settings."],
  ["65 to 110", "daily visitors to the Kenya High Commission's website in New Delhi, after I redesigned it and hardened its security."],
];

const path = [
  ["2025 to Now", "Solutions Architect, Before That IT Systems Consultant", "NAYA, Nairobi"],
  ["2023 to 2024", "ICT Intern, Presidential Digital Talent Programme", "ICT Authority, Kenya"],
  ["2024", "Graduate Trainee", "Oracle"],
  ["2022 to 2025", "Co-Founder, CTO and COO", "Hela Financial"],
  ["2022", "Web Administrator", "Kenya High Commission, New Delhi"],
  ["2018 to 2022", "B.Tech Computer Science and Engineering, First Class", "JNTU Anantapur, India"],
  ["2013 to 2017", "BSc Physics", "University of Eldoret, Kenya"],
];

function Chapter({ id, title, flip, children }: { id: keyof typeof cloths; title: string; flip?: boolean; children: ReactNode }) {
  return (
    <div className={flip ? "chapter wrap flip" : "chapter wrap"}>
      <Kanga cloth={cloths[id]} id={`${id}-large`} width={720} height={500} />
      <div>
        <h2>{title}</h2>
        <p className="saying">
          <span lang="sw">{cloths[id].saying}</span>
          <br />
          {cloths[id].meaning}
        </p>
        {children}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#purpose">
        Skip to Content
      </a>
      <nav className="glass" aria-label="Main">
        <strong>Daniel Odeke</strong>
        <span className="chapters">
          {loves.map(([id, title]) => (
            <a key={id} href={`#${id}`}>
              {title}
            </a>
          ))}
        </span>
        <a className="button" href="#contact">
          Build Together
        </a>
      </nav>

      <header className="hero">
        <div className="wrap pitch">
          <img className="portrait" src="/daniel-odeke.png" width={400} height={423} alt="Daniel Odeke, smiling, in a navy suit and glasses" />
          <h1>I Speak Up for Young People, Then Build the Systems That Serve Them</h1>
          <p>Solutions Architect, Budget Advocate, Writer and Physicist in Nairobi</p>
          <a className="button" href="#contact">
            Karibu, Let&apos;s Build Together
          </a>
          <a className="button glass" href="#writing">
            Read My Writing
          </a>
        </div>
        <div className="line">
          {loves.map(([id, title]) => (
            <a key={id} href={`#${id}`} className={`cloth ${id}`} aria-label={title}>
              <Kanga cloth={cloths[id]} id={`${id}-small`} width={364} height={280} />
            </a>
          ))}
        </div>
      </header>

      <main>
        <section id="purpose">
          <div className="wrap">
            <h2>Technology Should Leave People Better Off</h2>
            <p>
              That is how I judge my own work: by whether a community is healthier, safer or better heard because of it,
              and whether it lasts after I leave. I bring three things to that.
            </p>
            <div className="change">
              {change.map(([Picture, title, text]) => (
                <article key={title} className="glass">
                  <Picture />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="community">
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

        <section id="justice">
          <Chapter id="justice" title="Justice" flip>
            <p>
              In March 2013 I was an election observer in Busia. Ten years later I began writing about the health and
              rights of young Kenyans, and reading the budgets that decide whether those rights are paid for.
            </p>
            <p>
              I also sent the government comments on its Digital Health Act regulations. I asked for clearer consent,
              stronger protection of patient data and a plan for the first hours after a breach.
            </p>
          </Chapter>

          <div className="wrap">
            <div className="glass panel budget">
              <div>
                <h3>Following the Money</h3>
                <p>A promise to young people is only real once it has a budget line, so I read the budgets.</p>
                <figure>
                  <figcaption>Mombasa County Health Budget, 2020/21</figcaption>
                  <div className="split" aria-hidden="true">
                    <span />
                    <span />
                  </div>
                  <p>
                    <strong>91%</strong> went on running costs and <strong>9%</strong> on development. I wrote the
                    three-year analysis that shows it.
                  </p>
                </figure>
              </div>
              <ul>
                {budgets.map(([place, when, text]) => (
                  <li key={text}>
                    <h4>
                      {place} <span>{when}</span>
                    </h4>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass panel" id="writing">
              <h3>What I&apos;ve Written</h3>
              <p>
                23 opinion articles since 2023: seven in national newspapers and 16 for NAYA. The first was on bodily
                autonomy.
              </p>
              <div className="topics">
                {writing.map(({ topic, pieces }) => (
                  <div key={topic}>
                    <h4>{topic}</h4>
                    <ul>
                      {pieces.map(({ title, where, href }) => (
                        <li key={title}>
                          {href ? <a href={href}>{title}</a> : title} <span>{where}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div>
                  <h4>Also in Print</h4>
                  <ul>
                    <li>
                      Two more articles <span>The Standard</span>
                    </li>
                    <li>
                      One more article <span>The Sunday Standard</span>
                    </li>
                    <li>
                      One article <span>Business Daily</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="art">
          <Chapter id="art" title="Art">
            <p>
              The art I love speaks up. Poetry, music, protest and social art let a community say what is wrong, and
              picture something better. I write opinion pieces for the same reason.
            </p>
            <dl className="forms">
              {forms.map(([form, text]) => (
                <div key={form}>
                  <dt>{form}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </Chapter>
          <div className="wrap speak">
            <h3>Say It on a Kanga</h3>
            <p>
              The kanga belongs here too. East African women have long let its printed words say what they could not say
              aloud, politics included. Now it&apos;s your turn.
            </p>
            <Loom />
          </div>
        </section>

        <section id="technology">
          <Chapter id="technology" title="Technology" flip>
            <p>
              I build technology for organisations that serve people, so more of their time and money reaches the
              community. I stay until their own staff can run it. I work mostly with Dynamics 365, Microsoft 365 and Azure, and write C#, TypeScript, Python and SQL.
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
            <div className="glass panel">
              <h3>Where I&apos;ve Been</h3>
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
          </div>
        </section>

        <section id="science">
          <Chapter id="science" title="Science">
            <p>
              Physics came first. After my degree I worked at Moi Teaching and Referral Hospital, supporting the machine
              that treats cancer with radiation and helping to keep its staff and patients safe.
            </p>
            <p>
              It also explains the sky behind these words. Its blue is calculated from Rayleigh scattering: air scatters
              blue light far more than red, so a high sun gives a blue sky and a low one lets the red through.
            </p>
            <SkyWindow />
          </Chapter>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>Karibu, Let&apos;s Build Together</h2>
          <p>
            Karibu means welcome. If you are working on something that should serve people better, in any field, I would
            like to hear about it. I speak English and Kiswahili, get by in Telugu and am learning German.
          </p>
          <a className="button" href={LINKEDIN}>
            Say Hello on LinkedIn
          </a>
          <a className="button glass" href={GITHUB}>
            See My Code on GitHub
          </a>
          <p className="small">
            This site sets no cookies and collects nothing. <a href={`${GITHUB}/254odeke.github.io`}>Read Its Code</a>
          </p>
        </div>
      </footer>
    </>
  );
}

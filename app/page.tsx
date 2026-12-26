import Hero from "./hero";

const work = [
  {
    figure: "26 Staff",
    title: "One System Instead of Spreadsheets and Paper",
    text: "At the Network for Adolescent and Youth of Africa (NAYA) I'm replacing QuickBooks, Excel payroll, paper leave forms and emailed budgets with Dynamics 365 Business Central. Payroll already runs on it. The rest goes live in January 2027.",
  },
  {
    figure: "$3,000 to $0",
    title: "A Year of Software, Paid for by Grants",
    text: "I moved NAYA onto Microsoft non-profit grants for Microsoft 365, Dynamics 365 and Azure, which ended its yearly spend on software, licences and hosting.",
  },
  {
    figure: "60% Less",
    title: "Network Downtime in a Government Department",
    text: "Kenya's State Department for Labour had 150 staff whose device and network settings kept changing. I locked the configurations, and handled about 250 support tickets a month.",
  },
  {
    figure: "65 to 110",
    title: "Daily Visitors to a High Commission",
    text: "For the Kenya High Commission in New Delhi I redesigned the website around visas, passports and forms, moved it to HTTPS and hardened it against common attacks.",
  },
];

const path = [
  ["2025 to now", "Solutions Architect, previously IT Systems Consultant", "NAYA, Nairobi"],
  ["2023 to 2024", "ICT Intern, Presidential Digital Talent Programme", "ICT Authority, Kenya"],
  ["2024", "Graduate Trainee", "Oracle"],
  ["2022 to 2025", "Co-Founder, CTO and COO", "Hela Financial, a remittance start-up"],
  ["2022", "Web Administrator", "Kenya High Commission, New Delhi"],
  ["2018 to 2022", "B.Tech Computer Science and Engineering, First Class", "JNTU Anantapur, India"],
  ["2013 to 2017", "BSc Physics", "University of Eldoret, Kenya"],
];

const tools = [
  ["Business Systems", "Dynamics 365 Business Central, Microsoft 365, SharePoint, Power Automate, Oracle APEX"],
  ["Cloud", "Azure App Service and Virtual Machines, Oracle Cloud Infrastructure"],
  ["Code", "TypeScript, Next.js, C#, .NET, Blazor, Python, SQL, MongoDB"],
  ["Security", "Identity and access management, HSTS, Content Security Policy, data protection"],
];

export default function Home() {
  return (
    <>
      <Hero />
      <main className="wrap">
        <section id="work">
          <h2>Work</h2>
          <ul className="work">
            {work.map((item) => (
              <li key={item.title}>
                <strong>{item.figure}</strong>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="project">
          <div>
            <h2>Header Check</h2>
            <p>
              A small open-source tool in Next.js and TypeScript. Paste a website&apos;s response headers and it shows
              which browser protections are missing and how to add them. I used to do this by hand.
            </p>
            <p className="links">
              <a className="button" href="https://254odeke.github.io/header-check/">
                Try It
              </a>
              <a href="https://github.com/254Odeke/header-check">Read the Code</a>
            </p>
          </div>
          <pre aria-label="Example of the tool's output">
            {`Strict-Transport-Security   Improve
Content-Security-Policy     Improve
Clickjacking Protection     Pass
X-Content-Type-Options      Missing`}
          </pre>
        </section>

        <section>
          <h2>Path</h2>
          <ol className="path">
            {path.map(([when, role, where]) => (
              <li key={role}>
                <span>{when}</span>
                <h3>{role}</h3>
                <p>{where}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>Tools I Use</h2>
          <dl>
            {tools.map(([group, list]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="about">
          <h2>Away from Systems</h2>
          <p>
            I have written 23 opinion articles on young people&apos;s health policy, seven of them in Kenyan national
            dailies. I captained my university football team twice. I speak English and Kiswahili, and I&apos;m learning
            German.
          </p>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <h2>Get in Touch</h2>
          <p>
            The best way to reach me is <a href="https://www.linkedin.com/in/daniel-o-529011166">LinkedIn</a>. The code
            for this site is <a href="https://github.com/254Odeke/254odeke.github.io">on GitHub</a>.
          </p>
        </div>
      </footer>
    </>
  );
}

/* Made-up jobs for the demo board. Companies, people and numbers are invented.
 * Each posting is written in a different shape, the way real postings arrive:
 *   ul   — headings and proper lists
 *   br   — lines separated by line breaks, bullets typed as "* " or emoji
 *   blob — one long paragraph with everything run together
 */
(() => {
const md = (shape, text) => {
  const lines = text.trim().split('\n').map((l) => l.trim());
  if (shape === 'blob') return `<p>${lines.filter(Boolean).join(' ')}</p>`;
  if (shape === 'br') return lines.map((l) => (l.startsWith('## ') ? `<strong>${l.slice(3)}</strong>` : l)).join('<br>');
  let html = '';
  let ul = false;
  for (const l of lines) {
    if (l.startsWith('- ')) { if (!ul) { html += '<ul>'; ul = true; } html += `<li>${l.slice(2)}</li>`; continue; }
    if (ul) { html += '</ul>'; ul = false; }
    if (!l) continue;
    html += l.startsWith('## ') ? `<p><strong>${l.slice(3)}</strong></p>` : `<p>${l}</p>`;
  }
  return ul ? `${html}</ul>` : html;
};

window.DEMO_JOBS = [
{
  id: '4300000001', t: 'Software Engineer II, Web Media', c: 'Halcyon Cloud', l: 'Prague (Remote)', when: '1 hour ago', n: 9, mode: 'Remote',
  easy: false, early: true, viewed: true, promoted: false, alumni: 85, salary: '', seniority: 'Mid-Senior level',
  d: md('ul', `
## Overview
The Live Media team at Halcyon Cloud builds the voice and video layer behind Halcyon Meet and our browser-based collaboration suite. Every day our code carries millions of calls across browsers, operating systems and networks that range from fibre to a train in a tunnel.
We work across the whole modern web platform: browser media APIs, WebRTC, TypeScript application frameworks, performance work, telemetry, automated testing and cross-browser compatibility. We partner closely with browser vendors and product teams to move the platform forward and keep calls dependable at scale.
As a <strong>Software Engineer II</strong>, you will design, build, test and run web capabilities for real-time media. You will own well-defined feature areas, contribute to technical designs and deliver high-quality work on your own, with experienced engineers around you when you need them. It is a role for someone who wants to go deep on web technologies, real-time communication, media processing, reliability and performance.
At Halcyon we care about how we work as much as what we ship: we hire for curiosity, we write things down, and we expect everyone to make the people around them better.
## Responsibilities
- Work with product managers, designers and other engineers to understand what users need and shape solutions for a set of web media features.
- Design and build reliable, maintainable and fast features using TypeScript, browser APIs and WebRTC.
- Write technical design documents that cover dependencies, integration points, test strategy, telemetry and operations, with limited oversight.
- Own reasonably sized components, learn their architecture and investigate and fix issues independently.
- Build automated unit, integration, end-to-end and cross-browser tests so features keep working as browsers change.
- Use telemetry, performance measurements and customer signals to judge success, catch regressions and improve reliability.
- Break larger deliverables into small steps, estimate them, communicate progress and deliver on time.
- Take part in code and design reviews, and help newer engineers on the team.
- Take part in the team's operational work, including monitoring, incident investigation and restoring affected features.Ability to meet Halcyon, customer and government security screening requirements where they apply.
## Qualifications
Required Qualifications:
- Bachelor's degree in Computer Science or a related technical field AND experience writing production code in a language such as C, C++, C#, Java, JavaScript or Python
- OR equivalent experience.
Other Requirements
This role requires passing the Halcyon Cloud background check when you join and every two years after that.
Preferred Qualifications
- 3+ years designing, building, testing and debugging software features.
- Experience building applications or libraries with JavaScript or TypeScript and modern web APIs.
- Good habits with source control, code review, automated testing, debugging, telemetry and documentation.
- Experience with automated end-to-end or cross-browser test suites.
- Confidence using AI-assisted development tools to get engineering work done.
- Familiarity with WebRTC and browser media APIs.
- Understanding of web performance and browser profiling tools.
- Some experience with WebAssembly.
#web #typescript #webrtc #webassembly
The typical base pay range for this role in Czechia is Kč 950,000.00 - Kč 1,700,000.00 per year. Some roles are also eligible for a bonus and other benefits.
This position will be open for at least 5 days and we review applications on a rolling basis until it is filled.
Halcyon Cloud is an equal opportunity employer. All qualified applicants will be considered for employment without regard to age, ancestry, citizenship, colour, gender identity or expression, genetic information, immigration status, marital status, medical condition, national origin, disability, political affiliation, veteran status, race, ethnicity, religion, sex, sexual orientation or any other characteristic protected by local law. If you need an adjustment during the application process, tell us and we will make it.
`),
},
{
  id: '4300000002', t: 'Applied AI Engineer, Coding Agents', c: 'Meridian AI', l: 'Madrid (Hybrid)', when: '1 hour ago', n: 31, mode: 'Hybrid',
  easy: true, early: true, viewed: false, promoted: true, alumni: 10, salary: '€95K/yr - €130K/yr', seniority: 'Mid-Senior level',
  d: md('ul', `
## About The Team
Meridian's Applied Engineering team helps companies turn frontier models into production systems they can trust. For software organisations, that means bringing coding agents into the whole development lifecycle: planning, writing, testing, reviewing and shipping code.
We work side by side with engineering leaders and hands-on developers. We find the workflows where agents make the biggest difference, build them, measure them and help teams scale what works. What we learn in the field goes straight back into our products and models.
## About The Role
As an Applied AI Engineer focused on coding agents, you will partner with leading engineering organisations to design, build and deploy AI systems that change how their software gets made. You will take ideas all the way from choosing the right workflow, through prototypes and evaluation, to production rollout and broad adoption.
You will build agent workflows, integrations, automations and evaluation harnesses, very often using our agents in your own day-to-day work. You will help customers make sound decisions about model behaviour, tool use, developer environments, security, reliability and cost, and you will make sure deployments lead to measurable gains rather than impressive demos.
This role is based in our Madrid office. We work in a hybrid model with 3 days a week in the office, and we offer relocation assistance to new team members.
## In This Role, You Will
- Work with engineering leaders and developers to find high-value uses for coding agents and turn them into architectures, plans and clear success criteria.
- Design, build and deploy AI-assisted workflows that improve how teams plan, write, test, review, debug and release software.
- Write code every week: prototypes, evaluation harnesses, reference implementations and integrations.
- Help customers move from promising experiments to reliable production workflows and sustained adoption.
- Design systematic evaluations of coding agents using realistic engineering tasks, automated graders and developer feedback.
- Make good technical calls across models, tools, environments, observability, latency, cost, safety and security.
- Reproduce hard failures, test hypotheses and drive blockers to resolution.
- Run deep dives and hands-on workshops that help engineering teams adopt new workflows safely.
- Turn what you see in the field into clear product proposals and model feedback for our research and product teams.
## You'll Thrive In This Role If You
- Have taken software or AI systems from prototype to production in demanding environments; backgrounds in applied ML, forward-deployed engineering, developer tooling or solutions engineering all fit.
- Can point to substantial work of your own in code, architecture, evaluation or production engineering, not only programme management.
- Write excellent Python and are comfortable across modern development environments; TypeScript is a plus.
- Use AI coding tools every day and have a strong point of view on where they help and where they do not.
- Know how to evaluate AI systems with representative tasks, automated checks and production signals.
- Communicate clearly with engineers, security teams and executives alike.
- Bring high agency and strong judgement to ambiguous, fast-moving situations.
- Speak English and Spanish fluently.
## About Meridian
Meridian AI is a research and product company building AI systems that are useful, reliable and safe. We are a team of researchers, engineers and operators who believe the best way to make AI safe is to ship it carefully and learn from real use.
We are an equal opportunity employer and do not discriminate on the basis of race, religion, colour, national origin, sex, sexual orientation, age, veteran status, disability, genetic information or any other legally protected characteristic.
Background checks are carried out in line with applicable law. Qualified applicants with arrest or conviction records will be considered in line with local fair-chance rules. We are happy to provide reasonable adjustments to applicants with disabilities.
`),
},
{
  id: '4300000003', t: 'Staff Product Engineer, Energy Marketplace', c: 'Voltstream', l: 'London (Remote)', when: '2 hours ago', n: 47, mode: 'Remote',
  easy: false, early: false, viewed: false, promoted: true, alumni: 0, salary: '', seniority: 'Senior',
  d: md('br', `
📈 Who We Are:

We're rebuilding how businesses buy clean power. No middlemen, no hidden fees: businesses connect directly with solar and wind generators, and every unit of energy can be traced back to where it came from.

We're a 160-person team of engineers, data scientists, energy experts and customer champions. We now supply more than 3,000 businesses across 7,000 sites and have returned over £60m to customers and generators.

We think of ourselves as a technology company solving energy, not an energy company that happens to write software.

🚀 The Role

We're hiring Product Engineers at Staff and Senior Staff level across our three product areas: Buy, Sell and Partner Platform.

A Product Engineer here is handed a problem, not a ticket. You sit with the account managers, partners and customers who live with the problem, work out what to build, build it, and stay with it after launch until you can show it moved the number.

This is a hands-on technical leadership role, not a people-management one.

📆 In your first 12 months, you might:

Run discovery calls yourself and turn what you hear into a clear problem to solve.
Decide what to build and what to leave out, then design and ship it without waiting for a spec.
Ship work that moves a named business metric, and stay with it until the number moves.
Take a partner integration from pilot to production.
Mentor engineers around you and share what you learn across the company.

🛠️ Responsibilities

Own discovery: work directly with the commercial team, partners and customers to find the real problem.
Turn problems into outcomes: decide what to build, then design and ship it yourself.
Be accountable for the number: own the business and user metrics your work is meant to move.
Make the hard calls: balance speed against robustness, and understand the commercial risk of each choice.
Raise the bar: mentor engineers and lift technical standards across the team.

✅ Requirements

Must-Haves

Proven technical leadership at Senior or Staff level, with real evidence of leading complex, ambiguous work to business impact.
Comfort working without a spec, with clear examples of shipping something important without being told how.
Experience talking directly to customers and commercial teams in discovery and feedback sessions.
Sound commercial judgement and comfort being the technical voice in front of leadership, partners and investors.
A hands-on, player-coach approach and comfort in our stack: Python, TypeScript, AWS serverless (Lambda, API Gateway, DynamoDB, EventBridge) and event-driven architectures.

Desirable

Experience in energy, fintech or another regulated, high-stakes domain.
Forward-deployed, solutions or customer-facing engineering experience.
API, integration and multi-tenant platform design.
Taking a 0 to 1 product into production.

🎁 Benefits & Perks

Stock options so everyone owns part of the mission.
25 days holiday plus public holidays, and your birthday off.
Remote first, with clear core hours and no internal meetings on Friday afternoons.
Up to GBP1,000 a year for your home setup and GBP120 a month for wellbeing.

🤝 Interview Process

Intro call with our Talent team.
Conversation with the hiring manager.
Technical interview with the team.
Values interview with people from across the company.

We welcome applications from people of all backgrounds, especially those under-represented in tech and energy. If you're excited about this role but don't tick every box, we'd still love to hear from you.

Compensation Range: £140K - £200K
`),
},
{
  id: '4300000004', t: 'Python Software Engineer, Options Strategy', c: 'Kestrel Quant', l: 'Dublin (Hybrid)', when: '2 hours ago', n: 22, mode: 'Hybrid',
  easy: false, early: true, viewed: false, promoted: false, alumni: 3, salary: '', seniority: 'Mid-Senior level',
  d: md('br', `
## Overview

At Kestrel Quant, technologists shape how we trade. We build fast, reliable systems for some of the most demanding and latency-sensitive markets in the world.

Our Python engineers build, maintain and support the research environments our quantitative researchers use every day. We keep improving them so they are stable, fast and easy to use.

## Job Summary

* Join the Options strategy development team
* Maintain and keep improving the Python platform researchers use to work with our trading systems and analyse data quickly
* Work with traders, quantitative researchers and other strategy developers to bring new trading ideas to production
* Work with very large datasets and run production-quality data pipelines

## What We're Looking For

* A degree in Computer Science or another science or technical field
* Experience with distributed, message-based systems and server-side development, with a record of shipping
* Strong Python, including the scientific stack (NumPy, pandas)
* Experience across the full development life cycle in an agile team
* Willingness to learn new technologies and propose new solutions
* The ability to manage your own work and look for ways to improve how the team works
* Clear communication with researchers and engineers
* Attention to detail and calm when priorities change
* Willingness to help deploy and support production software

## It Would Be Great If You Also Know About

* Key ideas in finance and trading and what they mean for system design
* Linux and Windows, and networking basics
* Web services and front-end frameworks
* Java, C# or another object-oriented language
* Statistics
* CI/CD pipelines, automated testing and source control
* Relational and NoSQL databases

## Equal Opportunity Statement

We're committed to building a diverse and inclusive workplace. We encourage candidates from all backgrounds to apply and are happy to provide reasonable adjustments during the hiring process.

## About Kestrel Quant

Kestrel Quant is a quantitative trading firm built on scientific rigour and curiosity. Researchers, engineers and traders work closely together to design and run systematic strategies, applying machine learning to large datasets to find insights we can act on.

If you're a recruiting agency and want to partner with us, please contact talent@kestrel-quant.example. CVs sent without a signed agreement are not eligible for a fee.
`),
},
{
  id: '4300000005', t: 'Technology Graduate Programme – Software Engineer (Python)', c: 'Quill Markets', l: 'Sofia (Hybrid)', when: '3 hours ago', n: 64, mode: 'Hybrid',
  easy: false, early: true, viewed: false, promoted: true, alumni: 0, salary: '', seniority: 'Entry level',
  d: md('ul', `
## About the programme
Our two-year Technology Graduate Programme puts you on real engineering teams from week two. You will complete four six-month rotations across trading, risk, data platform and developer tooling, with a mentor and a buddy in every team.
You will write production Python, take part in code reviews and on-call rotations with support, and present your work to the wider engineering group at the end of each rotation.
## What you will do
- Build and test services that price, risk-check and settle trades
- Pair with senior engineers on design and code reviews
- Improve the tools and pipelines other engineers rely on every day
- Present what you built and what you learned at the end of each rotation
## Who we are looking for
- A degree in computer science, mathematics, physics or a related field, graduating in 2025 or 2026
- Some Python, from study, internships or projects of your own
- Curiosity about markets and how trading systems work
- Clear written and spoken English
## Good to know
The programme starts in September 2026 in our Sofia office, three days a week on site. We are not able to offer visa sponsorship for this programme, so you will need the right to work in Bulgaria.
## What we offer
- A competitive graduate salary and annual bonus
- Learning budget and certification support
- Private health insurance and a sports card
- Relocation support within the EU
`),
},
{
  id: '4300000006', t: 'Associate – Software Engineering, Wealth Platform', c: 'Orbital Pay', l: 'Birmingham (On-site)', when: '3 hours ago', n: 18, mode: 'On-site',
  easy: false, early: false, viewed: false, promoted: false, alumni: 3, salary: '£55K/yr - £68K/yr', seniority: 'Associate',
  d: md('ul', `
## The team
Wealth Platform runs the systems behind our clients' portfolios: valuations, statements, transfers and the adviser workspace used by 1,200 advisers across the UK.
We are a team of twelve engineers working in small squads with weekly releases. We care about correctness above all, because every number we show is someone's savings.
## Your role
- Build Java and Kotlin services on our internal cloud platform
- Improve the reliability and speed of overnight valuation and statement jobs
- Work with product and operations to remove manual steps from client journeys
- Take part in on-call one week in eight, with clear runbooks and support
## Requirements
- 2+ years of professional experience with Java or Kotlin
- SQL and experience with message queues such as Kafka or RabbitMQ
- Security clearance (SC) or the ability to obtain it, as you will work with regulated client data
- Comfort working in our Birmingham office five days a week
## Nice to have
- Experience in financial services or another regulated industry
- Spring Boot and event-driven architecture
## Benefits
- 27 days holiday plus bank holidays
- Pension with up to 10% employer contribution
- Annual bonus and share save scheme
`),
},
{
  id: '4300000007', t: 'Backend Engineer (Go)', c: 'Parcelly', l: 'Remote, EU', when: '4 hours ago', n: 22, mode: 'Remote',
  easy: true, early: true, viewed: false, promoted: false, alumni: 0, salary: '€75K/yr - €95K/yr', seniority: 'Mid-Senior level',
  d: md('ul', `
## About Parcelly
We move more than a million parcels a day across 14 European countries. Our routing services decide where each parcel goes next, in under 50 milliseconds, and our carriers and customers notice when we get it wrong.
We are a fully remote company of 90 people, 35 of them engineers. We meet twice a year in person and write almost everything down.
## What you will do
- Design and build Go services that handle 20,000 requests a second at peak
- Own your services in production, including on-call one week in six
- Improve tracing, alerting and dashboards so incidents are short and rare
- Work with data scientists to bring better routing models into production
- Review code and help shape our engineering practices
## What you bring
- 4+ years of backend development, including 2+ years with Go
- PostgreSQL and Kafka or another message queue
- Experience running services on Kubernetes or a similar platform
- Comfort writing clear English for a remote, asynchronous team
## Nice to have
- Logistics, marketplace or routing experience
- Experience with gRPC and protocol buffers
## What we offer
- Fully remote within the EU, with a home office budget of €1,500
- 30 days of holiday
- Two company offsites a year
- Equity in a profitable, growing company
`),
},
{
  id: '4300000008', t: 'Data Engineer', c: 'Lumen Grid', l: 'Amsterdam (Hybrid)', when: '5 hours ago', n: 40, mode: 'Hybrid',
  easy: false, early: false, viewed: true, promoted: false, alumni: 4, salary: '€70K/yr - €85K/yr', seniority: 'Mid-Senior level',
  d: md('blob', `
Lumen Grid balances solar and wind power across the Dutch grid, and every forecast we make starts with data you will own. We are a team of 60 people, half of them engineers and scientists, working from a canal-side office in Amsterdam two days a week.
About the role: You will design and run the pipelines that bring weather data, grid measurements and market prices together, and you will make sure our forecasting models always see fresh, correct data.
What you will do: • Build batch and streaming pipelines with Python, Airflow and Kafka • Model data so analysts and scientists can trust it • Monitor data quality and fix problems before anyone notices • Cut cloud costs where it makes sense • Work with forecasting scientists to bring new data sources into production.
Requirements: • 3+ years with Python and SQL • Airflow or Dagster in production • Experience with a cloud data warehouse such as BigQuery or Snowflake • Clear communication in English.
Nice to have: • Experience in the energy sector • Kafka or another streaming platform • dbt.
What we offer: • A salary between €70K and €85K • 28 days of holiday • A €1,000 learning budget • A role where your work directly helps put more renewable energy on the grid.
`),
},
{
  id: '4300000009', t: 'Full-stack Developer', c: 'Kettle & Co', l: 'Lisbon (Hybrid)', when: '6 hours ago', n: 12, mode: 'Hybrid',
  easy: true, early: true, viewed: false, promoted: true, alumni: 0, salary: '€45K/yr - €60K/yr', seniority: 'Associate',
  d: md('br', `
☕ Who we are
Kettle & Co is a small studio building booking and loyalty software for independent cafés and bakeries in Portugal and Spain. Over 900 shops use us every morning.

🧑‍💻 What you'll do
You'll build features across our Rails back end and React front end, talk to café owners when they need help, and ship something every week. There are no tickets from above here: you'll help decide what we build next.

✅ What we're looking for
2+ years of web development
Ruby or Python, and React
Care for small details and real users
English; Portuguese or Spanish is a bonus

🎁 Perks
✅ Free coffee, obviously
✅ 4-day week in August
✅ €800 yearly learning budget
✅ Two days a week in our Lisbon studio
`),
},
{
  id: '4300000010', t: 'Frontend Engineer, Design Systems', c: 'Harbor Data', l: 'Dublin (Remote)', when: '7 hours ago', n: 51, mode: 'Remote',
  easy: true, early: false, viewed: false, promoted: true, alumni: 0, salary: '€80K/yr - €100K/yr', seniority: 'Mid-Senior level',
  d: md('ul', `
## Overview
Harbor Data makes analytics tools for shipping and logistics companies. More than 400 operations teams use our dashboards to plan routes, track containers and spot delays before they happen.
You will own the component library behind every screen we ship, working with two designers and eight product engineers who use it every day.
## Responsibilities
- Build accessible, well-tested React components and document them
- Work with designers on tokens, theming and dark mode
- Measure and improve page speed across the product
- Help product engineers adopt new components and retire old ones
- Review front-end code across the company
## Requirements
- 3+ years with React and TypeScript
- Real care for accessibility and the details of interaction
- Experience building or maintaining a component library or design system
- Fully remote within the EU, with occasional trips to Dublin
## Nice to have
- Storybook, visual regression testing
- Data visualisation with D3 or similar
## Benefits
- Remote first with a €1,200 setup budget
- 25 days of holiday plus Irish public holidays
- Health insurance for you and your family
`),
},
];
})();

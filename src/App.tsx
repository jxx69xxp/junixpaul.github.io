import { useState } from 'react'
import type { ReactNode } from 'react'
import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'

const EMAIL = 'tjunpaulian@gmail.com'
const GITHUB = 'https://github.com/jxx69xxp'
const LINKEDIN = 'https://www.linkedin.com/in/junpaul-ian-taga-an-6a5aba142/'

// The hero's "books" are the side projects; each opens to a short write-up
const PROJECTS: NonNullable< EliasProps['books'] > = [
  {
    label: 'Latest project',
    title: 'Basa',
    coverLines: ['Basa'],
    topics: ['PWA', 'Speech', 'Offline'],
    art: 'sunrise',
    colors: { cover: '#f8dccb', type: '#171412', spine: '#ff9f80' },
    chapter: 'Reading practice',
    chapterTitle: 'Read it aloud',
    text: 'A reading-practice app for early-grade learners, with leveled lessons in English, Tagalog and Bisaya and word-by-word speech checking. It works offline, so rural schools can sync scores later.'
  },
  {
    label: 'Side project',
    title: 'Paws',
    coverLines: ['Paws'],
    topics: ['React Native', 'Expo', 'SQLite'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#a3c8de' },
    chapter: 'Budgeting app',
    chapterTitle: 'iOS and Android',
    text: 'A budgeting app with expense tracking, receipt scanning, an in-app assistant, budgets and goals, a debt-free date, and offline use with cloud backup.'
  },
  {
    label: 'Side project',
    title: 'GanttFlow',
    coverLines: ['Gantt', 'flow'],
    topics: ['Frappe', 'ERPNext', 'Next.js'],
    art: 'path',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#b4a6d8' },
    chapter: 'ERPNext app',
    chapterTitle: 'Plans on one chart',
    text: 'A Gantt chart planner inside Frappe/ERPNext that shows tasks, timelines and dependencies on one chart.'
  },
  {
    label: 'Side project',
    title: 'Tuloy',
    coverLines: ['Tuloy'],
    topics: ['Flutter', 'Dart', 'PostgreSQL'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#8fb59a' },
    chapter: 'Hotel app',
    chapterTitle: 'Guest, staff and admin',
    text: 'A multilingual hotel app with room booking, payments, service requests, QR table ordering, guest chat, loyalty points and Wi-Fi access.'
  }
]

// Full stack per project, from the resume (the hero book covers only fit three topics)
const PROJECT_STACK: Record< string, string[] > = {
  Basa: ['JavaScript', 'Supabase', 'Speech Recognition', 'Offline PWA', 'Meta MMS text-to-speech'],
  Paws: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Supabase', 'ML Kit'],
  GanttFlow: ['Frappe', 'ERPNext', 'Next.js', 'PostgreSQL'],
  Tuloy: ['Flutter', 'Dart', 'PostgreSQL']
}

const STACK = ['Python', 'Frappe / ERPNext', 'REST APIs', 'GraphQL', 'React', 'Vue.js', 'React Native', 'Flutter', 'MariaDB', 'Firebase', 'DragonPay', 'PayMongo', 'Docker']

const WELA = 'Wela School Systems'
const CDO = 'Cagayan de Oro City'

const JOBS = [
  {
    when: 'Apr 2025 — Present', where: CDO, title: 'Lead Senior Developer', co: 'Livro Systems Inc.',
    points: [
      'Develop and maintain a full school management system using Python, Frappe/ERPNext, React.js, and Vue.js, covering enrollment, grading, billing, online payments, accounting, and HRIS.',
      'Write Python backend logic and REST APIs on Frappe/ERPNext for integrations with external services.',
      'Integrate DragonPay and PayMongo payment gateways with webhooks and automated payment confirmation for online tuition and fee collection.',
      'Diagnose and resolve production issues across APIs, databases, billing, and payments.',
      'Lead a team of 6 developers and 2 QA engineers, reviewing code and coordinating testing before each release.',
      'Translate client requests into technical requirements, sprint plans, and development tasks.'
    ]
  },
  {
    when: 'Aug 2023 — Apr 2025', where: CDO, title: 'Product Owner', co: WELA, promoted: true,
    points: [
      'Led the modernization of a legacy platform, migrating from Frappe v11 to v15 and rebuilding the frontend in Vue.js.',
      "Maintained the legacy version for existing clients during the new system's development and rollout.",
      'Converted business requirements into detailed user stories, acceptance criteria, and development tasks.',
      'Facilitated sprint planning and story-point estimation, and prioritized the backlog by client impact and build effort.'
    ]
  },
  {
    when: 'Aug 2021 — Aug 2023', where: CDO, title: 'Senior Developer', co: WELA, promoted: true,
    points: [
      'Developed school management modules in Python and Frappe/ERPNext, with React.js frontends.',
      'Implemented backend logic, frontend interfaces, and system integrations across the web and mobile platform.',
      'Reviewed code and mentored developers on feature planning and implementation.',
      'Worked with product and business teams to scope and estimate new features.'
    ]
  },
  {
    when: 'Aug 2017 — Aug 2021', where: CDO, title: 'Web Developer', co: WELA,
    points: [
      'Developed cross-platform mobile apps for the school management platform with React Native, Flutter, and Firebase, integrated with Frappe/ERPNext.',
      'Extended and maintained web applications with React.js, JavaScript, Python, and Frappe/ERPNext as an early member of the startup team.',
      'Delivered a student photo management and school ID processing system.',
      'Connected the web and mobile apps to shared data through GraphQL and backend integrations.'
    ]
  },
  {
    when: 'Jan 2017 — Mar 2017', where: CDO, title: 'Developer Intern', co: 'Yahshua Systech',
    points: ['Tested and improved mobile applications for company projects, focusing on performance, functionality, and usability.']
  }
]

const SKILLS: Array< [string, string[]] > = [
  ['Backend', ['Python', 'Frappe', 'ERPNext', 'REST APIs', 'GraphQL']],
  ['Frontend', ['JavaScript', 'React.js', 'Vue.js', 'HTML5', 'CSS3', 'Progressive Web Apps (PWA)']],
  ['Mobile', ['React Native', 'Expo', 'Flutter', 'Dart', 'Ionic']],
  ['Databases', ['MySQL', 'MariaDB', 'SQLite']],
  ['Backend services', ['Firebase']],
  ['Payment integrations', ['DragonPay', 'PayMongo', 'Webhooks']],
  ['Development tools', ['Git', 'GitHub', 'Docker', 'Linux']],
  ['Testing', ['Playwright', 'k6']],
  ['Additional technologies', ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase']],
  ['AI-assisted development', ['Claude Code', 'ChatGPT', 'Codex', 'Cursor']],
  ['Methodologies', ['Agile', 'Scrum', 'Code Review', 'Sprint Planning']],
  ['Languages', ['English (professional)', 'Filipino (native)', 'Cebuano (native)']]
]

const CopyEmail = () => {
  const [label, setLabel] = useState('Copy email')

  const copy = () =>
    navigator.clipboard.writeText(EMAIL).then(
      () => { setLabel('Copied'); setTimeout(() => setLabel('Copy email'), 1800) },
      () => setLabel('Select it and press Ctrl+C')
    )

  return <button className='btn' type='button' onClick={copy}>{label}</button>
}

const Section = ({ id, n, title, children }: { id: string; n: string; title: string; children: ReactNode }) => (
  <section className='sec' id={id}>
    <div className='in sec-grid'>
      <div><span className='label'>{n}</span><h2>{title}</h2></div>
      {children}
    </div>
  </section>
)

export default function App() {
  return (
    <>
      <a className='skip' href='#about'>Skip to content</a>

      <Elias
        brand={{ name: 'Junpaul', href: '#top' }}
        navLinks={{
          left: [
            { label: 'About', href: '#about' },
            { label: 'Work', href: '#work' }
          ],
          right: [
            { label: 'Experience', href: '#experience' },
            { label: 'Skills', href: '#skills' }
          ]
        }}
        navCta={{ label: 'Contact', href: '#contact' }}
        navStatus={{ label: 'Based in', detail: 'Cagayan de Oro' }}
        name={{ first: 'Junpaul', last: 'Taga-an' }}
        intro={{
          roles: ['Full-Stack Developer', 'Team lead'],
          headline: ['Building software', 'schools and teams', 'use every day.'],
          description: 'Nine-plus years building web and mobile apps in Python and JavaScript, on Frappe/ERPNext with React and Vue.'
        }}
        portrait={{ src: `${import.meta.env.BASE_URL}portrait.png`, width: 640, height: 679, alt: 'Junpaul Ian O. Taga-an, smiling, in glasses and a white polo shirt' }}
        books={PROJECTS}
        bookCard={{ href: '#work', open: 'Open', close: 'Close and show the next project', folio: '1' }}
        letter={{
          eyebrow: 'A letter to the next team',
          greeting: 'Dear next team,',
          stamp: 'Seal & ship',
          postmark: 'Shipping',
          seal: 'J',
          sealing: 'Sealed for the next sprint',
          messages: [
            'I will write backend logic and APIs the next developer can read.',
            'I will review every change and test it before it ships.',
            'I will chase production issues down to the root cause.',
            'I will turn client requests into clear tasks and sprint plans.'
          ],
          counter: 'Note'
        }}
        socialLinks={[
          { label: 'LinkedIn', href: LINKEDIN },
          { label: 'GitHub', href: GITHUB },
          { label: 'Email', href: `mailto:${EMAIL}` }
        ]}
      />

      <div className='strip' aria-hidden='true'>
        <div className='track'>
          {[...STACK, ...STACK].map((s, i) => <span key={i}>{s}</span>)}
        </div>
      </div>

      <div className='page'>
        <Section id='about' n='01' title='About'>
          <div className='about rise'>
            <p>Hi, I'm Junpaul, a Full-Stack Developer with 9+ years of experience building and maintaining web and mobile applications in Python and JavaScript.</p>
            <p>I specialize in backend development, REST APIs and payment integrations on Frappe/ERPNext, with frontends in React.js and Vue.js. I've modernized legacy systems, resolved production issues, and worked closely with product, QA and business teams.</p>
            <p>I earned my IT degree at Bukidnon State University in 2017. That August I joined Wela School Systems as an early member of the startup team, and grew from web developer to senior developer to product owner. Today I'm the Lead Senior Developer at Livro Systems Inc. in Cagayan de Oro City, where I lead a team of 6 developers and 2 QA engineers building a full school management system.</p>
            <div className='does'>
              <div><h3>Backend</h3><p>Python, Frappe/ERPNext and REST APIs, with DragonPay and PayMongo payment integrations and webhooks.</p></div>
              <div><h3>Frontend &amp; mobile</h3><p>React.js and Vue.js on the web, and React Native and Flutter on iOS and Android.</p></div>
              <div><h3>Team lead</h3><p>Code review, testing before each release, and turning client requests into sprint plans.</p></div>
            </div>
            <div className='stats'>
              <div><b>9+</b><span>Years building web and mobile apps</span></div>
              <div><b>8</b><span>People on my team: 6 developers, 2 QA</span></div>
              <div><b>2</b><span>Payment gateways integrated</span></div>
            </div>
          </div>
        </Section>

        <Section id='work' n='02' title='Selected work'>
          <div>
            <ul className='projects'>
              {PROJECTS.map(p => {
                const href = `${GITHUB}/${{ Basa: 'basa', Paws: 'GasTador' }[p.title] ?? p.title}`

                return (
                  <li className='proj rise' key={p.title}>
                    <a href={href}>
                      <h3>{p.title} <span className='arrow'>↗</span></h3>
                      <span className='year'>{p.chapter}</span>
                      <p>{p.text}</p>
                      <div className='chips'>{PROJECT_STACK[p.title].map(t => <i key={t}>{t}</i>)}</div>
                    </a>
                  </li>
                )
              })}
            </ul>
            <p className='more'><a href={GITHUB}>More of my code on GitHub ↗</a></p>
          </div>
        </Section>

        <Section id='experience' n='03' title='Experience'>
          <ol className='jobs'>
            {JOBS.map(j => (
              <li className='job rise' key={j.when}>
                <div className='when'>{j.when}<span className='loc'>{j.where}</span></div>
                <div>
                  <h3>{j.title} {j.promoted && <span className='promo'>Promoted</span>} <span className='co'>· {j.co}</span></h3>
                  <ul className='pts'>{j.points.map(p => <li key={p}>{p}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id='education' n='04' title='Education & certifications'>
          <div className='edu'>
            <ol className='jobs'>
              <li className='job rise'><div className='when'>2017<span className='loc'>Malaybalay City</span></div><div><h3>Bachelor of Science in Information Technology</h3><p>Bukidnon State University</p></div></li>
              <li className='job rise'><div className='when'>May 2026<span className='loc'>Valid until May 2029</span></div><div><h3>Cybersecurity Incident Management Training</h3><p>Pineda Cybersecurity</p><p className='cred'>Credential ID <code>fe013700-ea81-4a8e-a8f4-30c4ab7f2056</code></p></div></li>
              <li className='job rise'><div className='when'>Certification<span className='loc'>Coursera</span></div><div><h3>Product Owner: Communications &amp; Stakeholder Management</h3><p>SkillUp EdTech · <a href='https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~8H9IT3K7N900/CERTIFICATE_LANDING_PAGE~8H9IT3K7N900.jpeg'>View certificate ↗</a></p><p className='cred'>Credential ID <code>8H9IT3K7N900</code></p></div></li>
            </ol>
          </div>
        </Section>

        <Section id='skills' n='05' title='Skills'>
          <div className='skills rise'>
            {SKILLS.map(([h, items]) => (
              <div key={h}><h3>{h}</h3><ul>{items.map(s => <li key={s}>{s}</li>)}</ul></div>
            ))}
          </div>
        </Section>

        <Section id='contact' n='06' title='Contact'>
          <div className='contact rise'>
            <h2 className='big'>Let's talk.</h2>
            <p>Have a product idea, a team that needs a hand, or a question about something I've built? I'd be glad to hear from you. Email is the best way to reach me, or you can call or text.</p>
            <div className='mail'><code>{EMAIL}</code><CopyEmail /></div>
            <p className='phone'>Phone <code>+63 926 480 3604</code></p>
            <div className='socials'><a href={LINKEDIN}>LinkedIn ↗</a><a href={GITHUB}>GitHub ↗</a></div>
          </div>
        </Section>
      </div>

      <footer><div className='in'><span>© 2026 Junpaul Ian O. Taga-an</span><span>Cagayan de Oro City, Philippines</span></div></footer>
    </>
  )
}

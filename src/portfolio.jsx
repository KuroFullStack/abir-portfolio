import React, { useState, useEffect } from 'react';
import {
  Github, Instagram, Linkedin, Mail, Download, ArrowUpRight,
  Menu, X, Terminal, Camera, Cpu, Server
} from 'lucide-react';
import NeofetchCard from './components/NeofetchCard';

/*
  Abir Hossain — Portfolio
  Minimal / modern, black theme, multi-page (dev-priority).
  Signature: viewfinder corner-brackets (a camera frame + a code bracket),
  plus a mono terminal voice that nods to the "Kuro / KuroFullStack" handle.

  TO CUSTOMIZE:
   - Put your resume at  public/AbirHossainResume.pdf  (matches RESUME below)
   - Confirm each repo URL in `devProjects` matches your live repos
   - Update the LinkedIn URL in `socials`
*/

const GITHUB = 'https://github.com/KuroFullStack';
const INSTAGRAM = 'https://instagram.com/abir.pictures';
const LINKEDIN = 'https://www.linkedin.com/in/abir-hossain-871210205/';
const EMAIL = 'abirh1198@gmail.com';
const RESUME = '/AbirHossainResume.pdf'; // place this PDF in your project's public/ folder

// --- Instagram feed (Behold.so) ---
// Your JSON feed ID is filled in below, so the page pulls your latest posts
// live and auto-updates as you publish (once daily on Behold's free tier).
// If the live fetch is ever unavailable, it falls back to SEED_POSTS so the
// grid always shows real photos. To swap accounts, replace this ID with the
// one from your Behold dashboard (the last path segment of your JSON feed URL).
const BEHOLD_FEED_ID = '7fLtav5oQoiEWcFHAceS';

// Real posts baked in from the feed: render instantly and act as a fallback
// if the live fetch is ever blocked. Behold-hosted URLs, so they don't expire.
const SEED_POSTS = [
  { id: '18185180098371976', src: 'https://hop.behold.pictures/eyJ1IjoiYWZwb1c0T2VXa1I2cG40Sm00MlV6NXpLNDZ4MiIsImYiOiI3Zkx0YXY1b1FvaUVXY0ZIQWNlUyIsInAiOiIxODE4NTE4MDA5ODM3MTk3NiIsImgiOiI2aWlobjEifQ.jpg?class=originalLarge', link: 'https://www.instagram.com/p/DV4CjZTjxPV/', type: 'CAROUSEL_ALBUM', caption: 'Presenting the Fontaine Twins!! These are my lovely friends cosplaying Lyney and Lynette. Fun fact this was my first ever photoshoot I ever did.' },
  { id: '18091345195670955', src: 'https://hop.behold.pictures/eyJ1IjoiYWZwb1c0T2VXa1I2cG40Sm00MlV6NXpLNDZ4MiIsImYiOiI3Zkx0YXY1b1FvaUVXY0ZIQWNlUyIsInAiOiIxODA5MTM0NTE5NTY3MDk1NSIsImgiOiIxbmNmOW1vIn0.jpg?class=originalLarge', link: 'https://www.instagram.com/p/DNMAE5LyQEP/', type: 'CAROUSEL_ALBUM', caption: 'I\'M ALIVE!!! It\'s been an eventful year since I graduated and now a SWE. Easing back into hobbies starting with food at @harazcoffeehouse in SoHo.' },
  { id: '18012683707989906', src: 'https://hop.behold.pictures/eyJ1IjoiYWZwb1c0T2VXa1I2cG40Sm00MlV6NXpLNDZ4MiIsImYiOiI3Zkx0YXY1b1FvaUVXY0ZIQWNlUyIsInAiOiIxODAxMjY4MzcwNzk4OTkwNiIsImgiOiJkenFkNTgifQ.jpg?class=originalLarge', link: 'https://www.instagram.com/p/CznOQ8eugqo/', type: 'CAROUSEL_ALBUM', caption: 'Y\'all hungry yet' },
  { id: '18047197435526180', src: 'https://hop.behold.pictures/eyJ1IjoiYWZwb1c0T2VXa1I2cG40Sm00MlV6NXpLNDZ4MiIsImYiOiI3Zkx0YXY1b1FvaUVXY0ZIQWNlUyIsInAiOiIxODA0NzE5NzQzNTUyNjE4MCIsImgiOiJoYnhraDgifQ.jpg?class=originalLarge', link: 'https://www.instagram.com/p/CznOAM0uEpU/', type: 'CAROUSEL_ALBUM', caption: 'The Nights' },
  { id: '17984348078586429', src: 'https://hop.behold.pictures/eyJ1IjoiYWZwb1c0T2VXa1I2cG40Sm00MlV6NXpLNDZ4MiIsImYiOiI3Zkx0YXY1b1FvaUVXY0ZIQWNlUyIsInAiOiIxNzk4NDM0ODA3ODU4NjQyOSIsImgiOiJpNmp3eHEifQ.jpg?class=originalLarge', link: 'https://www.instagram.com/p/CznNpZzOmt_/', type: 'CAROUSEL_ALBUM', caption: '' },
  { id: '18005968304046076', src: 'https://hop.behold.pictures/eyJ1IjoiYWZwb1c0T2VXa1I2cG40Sm00MlV6NXpLNDZ4MiIsImYiOiI3Zkx0YXY1b1FvaUVXY0ZIQWNlUyIsInAiOiIxODAwNTk2ODMwNDA0NjA3NiIsImgiOiJzMm10MXEifQ.jpg?class=originalLarge', link: 'https://www.instagram.com/p/CytUdMwOkAj/', type: 'CAROUSEL_ALBUM', caption: 'The night is OURS!' },
];

// Module-scoped cache so navigating away/back doesn't re-fetch.
let beholdCache = null;

const Portfolio = () => {
  const [page, setPage] = useState('home');
  const [menu, setMenu] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  const nav = [
    { id: 'home', label: 'Index' },
    { id: 'work', label: 'Work' },
    { id: 'photo', label: 'Photography' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const devProjects = [
    {
      name: 'Finance Tracker V2',
      blurb: 'Personal finance app with JWT-authenticated accounts, transaction tracking, and category breakdowns. Built to replace a spreadsheet I actually used.',
      stack: ['Flask', 'React', 'SQLite', 'JWT'],
      url: `${GITHUB}/Finance-Tracker-V2`,
      kind: 'Full-stack',
    },
    {
      name: 'CV Generator',
      blurb: 'Generates clean, structured CVs from a single data source so the content stays consistent across formats and one-page exports.',
      stack: ['Python', 'Templating', 'PDF'],
      url: `${GITHUB}/CV-Generator`,
      kind: 'Tooling',
    },
    {
      name: 'Call Center Automation',
      blurb: 'Scripted automation that removes repetitive call-center steps — log parsing and routine handling done without manual clicks.',
      stack: ['Python', 'Automation'],
      url: `${GITHUB}/Call-Center-Automation`,
      kind: 'Automation',
    },
    {
      name: 'Chess GUI',
      blurb: 'A playable chess interface with legal-move validation and a clean board renderer — a study in state, rules, and event handling.',
      stack: ['Python', 'GUI'],
      url: `${GITHUB}/Chess-GUI`,
      kind: 'Application',
    },
    {
      name: 'IIS Inventory Dashboard',
      blurb: 'First internal project shipped at Cahill Gordon — a dashboard surfacing IIS server inventory for the helpdesk team. (Internal / private.)',
      stack: ['Python', 'Dashboard', 'IIS'],
      url: null,
      kind: 'Shipped at work',
    },
    {
      name: 'This Portfolio',
      blurb: 'The site you are reading — a multi-page React build with a viewfinder-bracket system tying the developer and photography halves together.',
      stack: ['React', 'CSS'],
      url: `${GITHUB}`,
      kind: 'Frontend',
    },
  ];

  const photoGallery = [
    { id: 1, title: 'Convention Floor', cat: 'Cosplay', g: 'linear-gradient(135deg,#1c1c20,#2b2026)' },
    { id: 2, title: 'City After Dark', cat: 'Street', g: 'linear-gradient(135deg,#16181c,#1f2a2e)' },
    { id: 3, title: 'Portrait Series', cat: 'Portrait', g: 'linear-gradient(135deg,#20191c,#2a2424)' },
    { id: 4, title: 'Golden Hour', cat: 'Light', g: 'linear-gradient(135deg,#231d12,#2e2415)' },
    { id: 5, title: 'In Character', cat: 'Cosplay', g: 'linear-gradient(135deg,#1a1620,#241b2b)' },
    { id: 6, title: 'Neon & Rain', cat: 'Street', g: 'linear-gradient(135deg,#141a1e,#1d2630)' },
  ];

  const skills = [
    { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Java'] },
    { group: 'AI / ML', items: ['PyTorch', 'TensorFlow', 'FHIR pipelines'] },
    { group: 'Web', items: ['React', 'Next.js', 'Node.js', 'Django'] },
    { group: 'Data', items: ['MongoDB', 'MySQL', 'Supabase'] },
    { group: 'Cloud / DevOps', items: ['AWS', 'Docker', 'Kubernetes', 'Git'] },
    { group: 'Certifications', items: ['CompTIA A+', 'AWS Cloud Practitioner'] },
  ];

  const experience = [
    { role: 'IT Support Technician', org: 'Cahill Gordon & Reindel LLP', when: 'Now', note: 'Frontline support for attorneys and staff; Active Directory and access administration, email security via MailMarshal, and internal tooling with the systems team for daily patch and asset reporting.' },
    { role: 'Junior Software Engineer', org: 'HealthScape.AI', when: '2025', note: 'Built ML pipelines on FHIR clinical data with PyTorch for decision support — increasing workflow efficiency ~17% while working to HIPAA standards.' },
    { role: 'Lead IT Specialist', org: 'Adelphi University', when: '2021–25', note: 'Led 25+ student technicians triaging L1/L2 tickets; deployed generative-AI chatbot scripts that cut redundancy ~80%.' },
    { role: 'Programming Intern', org: 'Adelphi University', when: '2024–25', note: 'Automated call-center reporting in Python and PowerShell (~40% better data accuracy) and built Adele chatbot integrations.' },
  ];

  const socials = [
    { icon: Github, label: 'GitHub', sub: 'KuroFullStack', href: GITHUB },
    { icon: Instagram, label: 'Instagram', sub: '@abir.pictures', href: INSTAGRAM },
    { icon: Linkedin, label: 'LinkedIn', sub: 'Abir Hossain', href: LINKEDIN },
    { icon: Mail, label: 'Email', sub: EMAIL, href: `mailto:${EMAIL}` },
  ];

  const downloadResume = () => {
    const a = document.createElement('a');
    a.href = RESUME;
    a.download = 'Abir-Hossain-Resume.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const go = (id) => { setPage(id); setMenu(false); };

  /* ---------- shared bits ---------- */
  const Eyebrow = ({ children }) => (
    <span className="eyebrow">{children}</span>
  );

  const Frame = ({ children, className = '' }) => (
    <div className={`frame ${className}`}>
      <span className="corner tl" /><span className="corner tr" />
      <span className="corner bl" /><span className="corner br" />
      {children}
    </div>
  );

  /* ---------- pages ---------- */
  const Home = () => (
    <section className="page">
      <div className="nf-wrap">
        <NeofetchCard />
        <div className="nf-cta">
          <button className="btn btn-solid" onClick={() => go('work')}>
            <Terminal size={16} /> View work
          </button>
          <button className="btn btn-ghost" onClick={downloadResume}>
            <Download size={16} /> Résumé
          </button>
        </div>
      </div>

      <div className="duo">
        <button className="duo-card" onClick={() => go('work')}>
          <Server size={20} className="duo-icon" />
          <span className="duo-k">01</span>
          <h3>Development</h3>
          <p>Python backends, full-stack apps, automation. The work I want to be hired for.</p>
          <span className="duo-go">Open <ArrowUpRight size={15} /></span>
        </button>
        <button className="duo-card" onClick={() => go('photo')}>
          <Camera size={20} className="duo-icon" />
          <span className="duo-k">02</span>
          <h3>Photography</h3>
          <p>Conventions, cosplay, street and portrait work — the other half of how I see.</p>
          <span className="duo-go">Open <ArrowUpRight size={15} /></span>
        </button>
      </div>
    </section>
  );

  const Work = () => (
    <section className="page">
      <header className="page-head">
        <Eyebrow>02 — Development</Eyebrow>
        <h2 className="page-title">Selected work</h2>
        <p className="page-sub">
          A mix of full-stack apps, tooling, and things I shipped at work. Live code on{' '}
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub →</a>
        </p>
      </header>

      <div className="grid">
        {devProjects.map((p) => {
          const Card = p.url ? 'a' : 'div';
          return (
            <Card
              key={p.name}
              className={`proj ${p.url ? 'proj-link' : 'proj-static'}`}
              {...(p.url ? { href: p.url, target: '_blank', rel: 'noreferrer' } : {})}
            >
              <div className="proj-top">
                <span className="proj-kind">{p.kind}</span>
                {p.url
                  ? <ArrowUpRight size={18} className="proj-arrow" />
                  : <span className="proj-private">private</span>}
              </div>
              <h3 className="proj-name">{p.name}</h3>
              <p className="proj-blurb">{p.blurb}</p>
              <div className="tags">
                {p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}
              </div>
            </Card>
          );
        })}
      </div>

      <div className="cta-row">
        <button className="btn btn-solid" onClick={downloadResume}>
          <Download size={16} /> Download résumé
        </button>
        <a className="btn btn-ghost" href={GITHUB} target="_blank" rel="noreferrer">
          <Github size={16} /> All repositories
        </a>
      </div>
    </section>
  );

  const Photo = () => {
    const [live, setLive] = useState(beholdCache);

    useEffect(() => {
      if (!BEHOLD_FEED_ID || beholdCache) return;
      let alive = true;
      fetch(`https://feeds.behold.so/${BEHOLD_FEED_ID}`)
        .then((r) => { if (!r.ok) throw new Error('feed'); return r.json(); })
        .then((data) => {
          const raw = Array.isArray(data) ? data : (data.posts || []);
          const mapped = raw.map((p) => ({
            id: p.id,
            src: p.sizes?.large?.mediaUrl || p.sizes?.medium?.mediaUrl
                 || p.thumbnailUrl || p.mediaUrl,
            link: p.permalink || INSTAGRAM,
            caption: (p.prunedCaption || p.caption || '').trim(),
            type: p.mediaType,
          })).filter((p) => p.src);
          beholdCache = mapped;
          if (alive && mapped.length) setLive(mapped);
        })
        .catch(() => { /* keep seed posts */ });
      return () => { alive = false; };
    }, []);

    // Real photos always: live feed if it loaded, otherwise the baked-in seed.
    const posts = (live && live.length) ? live : SEED_POSTS;

    return (
      <section className="page">
        <header className="page-head">
          <Eyebrow>03 — Photography</Eyebrow>
          <h2 className="page-title">Through the viewfinder</h2>
          <p className="page-sub">
            Conventions, cosplay, and the city at night — straight from{' '}
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">@abir.pictures →</a>
          </p>
        </header>

        <div className="photo-grid">
          {posts.map((p) => (
            <a key={p.id} className="shot" href={p.link} target="_blank" rel="noreferrer">
              <span className="shot-img">
                <img src={p.src} alt={p.caption || 'Instagram post'} loading="lazy" />
                <span className="corner tl" /><span className="corner tr" />
                <span className="corner bl" /><span className="corner br" />
                {p.type === 'VIDEO' && <span className="shot-badge">▶</span>}
                {p.type === 'CAROUSEL_ALBUM' && <span className="shot-badge">▤</span>}
              </span>
              {p.caption && <span className="shot-cap">{p.caption}</span>}
            </a>
          ))}
        </div>

        <div className="cta-row">
          <a className="btn btn-ig" href={INSTAGRAM} target="_blank" rel="noreferrer">
            <Instagram size={16} /> See the full feed <ArrowUpRight size={15} />
          </a>
        </div>
      </section>
    );
  };

  const About = () => (
    <section className="page">
      <header className="page-head">
        <Eyebrow>04 — About</Eyebrow>
        <h2 className="page-title">The short version</h2>
      </header>

      <div className="about-grid">
        <div className="about-bio">
          <p>
            I am a computer-science graduate working as an IT support technician at
            Cahill Gordon &amp; Reindel, a New York law firm — and I am building my way into
            backend and AI engineering, using legal-tech domain knowledge as the edge.
          </p>
          <p>
            Lately that means shipping internal tooling at the firm, relearning Python deeply
            for backend and AI/ML work, and grinding the engineering fundamentals that turn a
            support seat into an engineering one.
          </p>
          <p>
            Off the keyboard I shoot photography at anime conventions, build custom PCs, and
            spend more time than is reasonable thinking about cars.
          </p>

          <h4 className="exp-h">Experience</h4>
          <ul className="exp">
            {experience.map((e) => (
              <li key={e.role} className="exp-item">
                <span className="exp-when">{e.when}</span>
                <div>
                  <p className="exp-role">{e.role}</p>
                  <p className="exp-org">{e.org}</p>
                  <p className="exp-note">{e.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="about-skills">
          <div className="skills-card">
            <Cpu size={18} className="skills-icon" />
            {skills.map((s) => (
              <div className="skill-row" key={s.group}>
                <p className="skill-group">{s.group}</p>
                <div className="tags">
                  {s.items.map((i) => <span className="tag" key={i}>{i}</span>)}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );

  const Contact = () => (
    <section className="page">
      <Frame className="contact">
        <Eyebrow>05 — Contact</Eyebrow>
        <h2 className="contact-title">Let's build something.</h2>
        <p className="page-sub">
          Open to backend and AI engineering roles, freelance, or a shoot.
          The fastest way to reach me is below.
        </p>

        <div className="social-grid">
          {socials.map((s) => (
            <a key={s.label} className="social" href={s.href}
               target={s.href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer">
              <s.icon size={18} />
              <span className="social-label">{s.label}</span>
              <span className="social-sub">{s.sub}</span>
            </a>
          ))}
        </div>

        <button className="btn btn-solid wide" onClick={downloadResume}>
          <Download size={16} /> Download résumé
        </button>
      </Frame>
    </section>
  );

  return (
    <div className="root">
      <style>{css}</style>

      <nav className="nav">
        <button className="brand" onClick={() => go('home')}>
          <span className="brand-mark">⌜A⌟</span>
          <span className="brand-name">Abir Hossain</span>
        </button>

        <ul className="nav-links">
          {nav.map((n) => (
            <li key={n.id}>
              <button
                className={`nav-link ${page === n.id ? 'active' : ''}`}
                onClick={() => go(n.id)}
              >
                {n.label}
              </button>
            </li>
          ))}
        </ul>

        <button className="hamburger" onClick={() => setMenu(!menu)} aria-label="Menu">
          {menu ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menu && (
        <div className="mobile-menu">
          {nav.map((n) => (
            <button
              key={n.id}
              className={`mobile-link ${page === n.id ? 'active' : ''}`}
              onClick={() => go(n.id)}
            >
              {n.label}
            </button>
          ))}
        </div>
      )}

      <main className="main" key={page}>
        {page === 'home' && <Home />}
        {page === 'work' && <Work />}
        {page === 'photo' && <Photo />}
        {page === 'about' && <About />}
        {page === 'contact' && <Contact />}
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Abir Hossain</span>
        <span className="foot-mono">built with React · kuro@dev</span>
      </footer>
    </div>
  );
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');

.root {
  --bg:#0A0A0B; --surface:#141416; --surface2:#1A1A1D; --line:#2A2A2F;
  --text:#F4F4F2; --muted:#8C8C92; --muted2:#5C5C62;
  --accent:#D9A441; --accent-dim:rgba(217,164,65,.12);
  background:var(--bg); color:var(--text); min-height:100vh;
  font-family:'Inter',system-ui,sans-serif;
  -webkit-font-smoothing:antialiased;
}
.root *{ box-sizing:border-box; margin:0; }
.root button{ font-family:inherit; cursor:pointer; background:none; border:none; color:inherit; }
.root a:not(.btn){ color:inherit; text-decoration:none; }
.root a:not(.btn):hover{ color:var(--accent); }
.root :focus-visible{ outline:2px solid var(--accent); outline-offset:3px; }

/* ---- nav ---- */
.nav{
  position:sticky; top:0; z-index:40;
  display:flex; align-items:center; justify-content:space-between;
  padding:18px clamp(20px,5vw,72px);
  background:rgba(10,10,11,.78); backdrop-filter:blur(12px);
  border-bottom:1px solid var(--line);
}
.brand{ display:flex; align-items:center; gap:11px; }
.brand-mark{ font-family:'JetBrains Mono',monospace; color:var(--accent); font-size:15px; letter-spacing:1px; }
.brand-name{ font-family:'Bricolage Grotesque'; font-weight:700; font-size:15px; letter-spacing:.2px; }
.nav-links{ display:flex; gap:6px; list-style:none; }
.nav-link{
  font-family:'JetBrains Mono',monospace; font-size:12.5px; letter-spacing:.4px;
  color:var(--muted); padding:7px 13px; border-radius:2px; transition:color .2s,background .2s;
}
.nav-link:hover{ color:var(--text); }
.nav-link.active{ color:var(--accent); background:var(--accent-dim); }
.hamburger{ display:none; color:var(--text); }
.mobile-menu{
  display:none; flex-direction:column; padding:8px clamp(20px,5vw,72px) 18px;
  border-bottom:1px solid var(--line); background:var(--bg);
}
.mobile-link{
  text-align:left; font-family:'JetBrains Mono',monospace; font-size:14px;
  color:var(--muted); padding:13px 4px; border-bottom:1px solid var(--surface);
}
.mobile-link.active{ color:var(--accent); }

/* ---- layout ---- */
.main{ animation:fade .5s ease both; }
@keyframes fade{ from{opacity:0; transform:translateY(14px);} to{opacity:1; transform:none;} }
.page{ max-width:1120px; margin:0 auto; padding:clamp(40px,7vw,96px) clamp(20px,5vw,72px); }

.eyebrow{
  font-family:'JetBrains Mono',monospace; font-size:11.5px; letter-spacing:2.5px;
  text-transform:uppercase; color:var(--accent);
}
.page-head{ margin-bottom:clamp(32px,5vw,56px); }
.page-title{
  font-family:'Bricolage Grotesque'; font-weight:800; letter-spacing:-1px;
  font-size:clamp(34px,6vw,60px); line-height:1; margin:14px 0 16px;
}
.page-sub{ color:var(--muted); max-width:60ch; line-height:1.65; font-size:15.5px; }
.page-sub a{ color:var(--accent); }

/* ---- frame / corners ---- */
.frame{ position:relative; }
.corner{ position:absolute; width:14px; height:14px; pointer-events:none; }
.corner.tl{ top:0; left:0; border-top:1.5px solid var(--accent); border-left:1.5px solid var(--accent); }
.corner.tr{ top:0; right:0; border-top:1.5px solid var(--accent); border-right:1.5px solid var(--accent); }
.corner.bl{ bottom:0; left:0; border-bottom:1.5px solid var(--accent); border-left:1.5px solid var(--accent); }
.corner.br{ bottom:0; right:0; border-bottom:1.5px solid var(--accent); border-right:1.5px solid var(--accent); }

/* ---- hero ---- */
.hero{ padding:clamp(30px,5vw,54px); border:1px solid var(--line); border-radius:3px; background:linear-gradient(180deg,var(--surface),var(--bg)); }
.prompt{ font-family:'JetBrains Mono',monospace; font-size:13px; color:var(--muted); margin-bottom:22px; }
.prompt .cmd{ color:var(--accent); }
.display{
  font-family:'Bricolage Grotesque'; font-weight:800; letter-spacing:-3px;
  font-size:clamp(56px,12vw,128px); line-height:.86; margin-bottom:26px;
}
.lede{ max-width:52ch; color:var(--muted); line-height:1.7; font-size:clamp(15px,2vw,18px); }
.hero-cta{ display:flex; gap:12px; flex-wrap:wrap; margin:30px 0 26px; }
.status{ font-family:'JetBrains Mono',monospace; font-size:12.5px; color:var(--muted); display:flex; align-items:center; gap:9px; }
.dot{ width:7px; height:7px; border-radius:50%; background:#4ad07a; box-shadow:0 0 0 3px rgba(74,208,122,.16); }

/* ---- buttons ---- */
.btn{ display:inline-flex; align-items:center; gap:9px; font-family:'JetBrains Mono',monospace; font-size:13px; letter-spacing:.3px; padding:12px 20px; border-radius:2px; transition:all .2s; }
.btn-solid{ background:var(--text); color:#0A0A0B; }
.btn-solid:hover{ background:var(--accent); color:#0A0A0B; }
.btn-ig{ background:var(--accent); color:#0A0A0B; font-weight:500; }
.btn-ig:hover{ background:#ecbb63; color:#0A0A0B; transform:translateY(-1px); box-shadow:0 6px 20px -8px rgba(217,164,65,.6); }
.btn-ghost{ border:1px solid var(--line); color:var(--text); }
.btn-ghost:hover{ border-color:var(--accent); color:var(--accent); }
.btn.wide{ width:100%; justify-content:center; margin-top:8px; }

/* ---- home duo ---- */
.nf-wrap{ margin-top:18px; }
.nf-cta{ display:flex; gap:12px; flex-wrap:wrap; margin-top:22px; }
.duo{ display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-top:18px; }
.duo-card{ position:relative; text-align:left; padding:30px 28px 26px; border:1px solid var(--line); border-radius:3px; background:var(--surface); transition:border-color .25s, transform .25s; }
.duo-card:hover{ border-color:var(--accent); transform:translateY(-3px); }
.duo-icon{ color:var(--accent); }
.duo-k{ position:absolute; top:24px; right:26px; font-family:'JetBrains Mono',monospace; font-size:12px; color:var(--muted2); }
.duo-card h3{ font-family:'Bricolage Grotesque'; font-weight:700; font-size:25px; margin:18px 0 8px; }
.duo-card p{ color:var(--muted); font-size:14.5px; line-height:1.6; max-width:38ch; }
.duo-go{ display:inline-flex; align-items:center; gap:5px; margin-top:18px; font-family:'JetBrains Mono',monospace; font-size:12.5px; color:var(--accent); }

/* ---- work grid ---- */
.grid{ display:grid; grid-template-columns:repeat(2,1fr); gap:16px; }
.proj{ display:block; padding:26px 24px; border:1px solid var(--line); border-radius:3px; background:var(--surface); transition:border-color .25s, transform .25s; }
.proj-link:hover{ border-color:var(--accent); transform:translateY(-3px); }
.proj-static{ opacity:.92; }
.proj-top{ display:flex; align-items:center; justify-content:space-between; margin-bottom:18px; }
.proj-kind{ font-family:'JetBrains Mono',monospace; font-size:11px; letter-spacing:1.5px; text-transform:uppercase; color:var(--accent); }
.proj-arrow{ color:var(--muted); transition:color .2s, transform .2s; }
.proj-link:hover .proj-arrow{ color:var(--accent); transform:translate(2px,-2px); }
.proj-private{ font-family:'JetBrains Mono',monospace; font-size:10.5px; letter-spacing:1px; color:var(--muted2); border:1px solid var(--line); padding:2px 7px; border-radius:2px; }
.proj-name{ font-family:'Bricolage Grotesque'; font-weight:700; font-size:21px; margin-bottom:9px; }
.proj-blurb{ color:var(--muted); font-size:14px; line-height:1.6; margin-bottom:18px; }
.tags{ display:flex; flex-wrap:wrap; gap:6px; }
.tag{ font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--muted); border:1px solid var(--line); padding:3px 8px; border-radius:2px; }

.cta-row{ display:flex; gap:12px; flex-wrap:wrap; margin-top:34px; }

/* ---- photo ---- */
.photo-grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }
.shot{ display:block; }
.shot-img{ position:relative; display:block; aspect-ratio:4/5; border:1px solid var(--line); border-radius:3px; transition:border-color .25s; overflow:hidden; }
.shot:hover .shot-img{ border-color:var(--accent); }
.shot .corner{ width:11px; height:11px; opacity:0; transition:opacity .25s; margin:7px; }
.shot:hover .corner{ opacity:1; }
.shot-meta{ display:flex; align-items:baseline; justify-content:space-between; margin-top:11px; }
.shot-title{ font-family:'Bricolage Grotesque'; font-weight:500; font-size:14.5px; }
.shot-cat{ font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--accent); letter-spacing:.5px; }
.shot-img img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; display:block; transition:transform .4s ease, filter .25s; }
.shot:hover .shot-img img{ transform:scale(1.04); }
.shot-badge{ position:absolute; top:9px; right:9px; z-index:2; font-size:12px; line-height:1; color:#fff; background:rgba(10,10,11,.6); padding:4px 6px; border-radius:3px; backdrop-filter:blur(2px); }
.shot-cap{ display:block; margin-top:10px; font-size:13px; color:var(--muted); line-height:1.45;
  display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
.shot-skel{ aspect-ratio:4/5; border:1px solid var(--line); border-radius:3px;
  background:linear-gradient(100deg,var(--surface) 30%,var(--surface2) 50%,var(--surface) 70%);
  background-size:200% 100%; animation:shimmer 1.3s linear infinite; }
@keyframes shimmer{ from{ background-position:200% 0; } to{ background-position:-200% 0; } }
.feed-note{ font-family:'JetBrains Mono',monospace; font-size:12px; color:var(--muted2);
  border:1px dashed var(--line); border-radius:3px; padding:11px 14px; margin-bottom:18px; }
.feed-note code{ color:var(--accent); }

/* ---- about ---- */
.about-grid{ display:grid; grid-template-columns:1.5fr 1fr; gap:40px; }
.about-bio p{ color:var(--muted); line-height:1.75; font-size:15.5px; margin-bottom:18px; max-width:60ch; }
.exp-h{ font-family:'Bricolage Grotesque'; font-weight:700; font-size:17px; margin:34px 0 18px; color:var(--text); }
.exp{ list-style:none; }
.exp-item{ display:grid; grid-template-columns:64px 1fr; gap:16px; padding:18px 0; border-top:1px solid var(--line); }
.exp-when{ font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--accent); padding-top:2px; }
.exp-role{ font-family:'Bricolage Grotesque'; font-weight:700; font-size:16px; }
.exp-org{ color:var(--text); font-size:13.5px; margin:2px 0 6px; }
.exp-note{ color:var(--muted); font-size:13.5px; line-height:1.55; }
.about-skills{ position:relative; }
.skills-card{ position:sticky; top:96px; border:1px solid var(--line); border-radius:3px; background:var(--surface); padding:26px 24px; }
.skills-icon{ color:var(--accent); margin-bottom:18px; }
.skill-row{ padding:14px 0; border-top:1px solid var(--line); }
.skill-row:first-of-type{ border-top:none; padding-top:0; }
.skill-group{ font-family:'JetBrains Mono',monospace; font-size:11px; letter-spacing:1.5px; text-transform:uppercase; color:var(--muted); margin-bottom:10px; }

/* ---- contact ---- */
.contact{ border:1px solid var(--line); border-radius:3px; background:linear-gradient(180deg,var(--surface),var(--bg)); padding:clamp(30px,5vw,56px); }
.contact-title{ font-family:'Bricolage Grotesque'; font-weight:800; letter-spacing:-1.5px; font-size:clamp(34px,6vw,58px); line-height:1; margin:14px 0 16px; }
.social-grid{ display:grid; grid-template-columns:repeat(2,1fr); gap:12px; margin:30px 0 22px; }
.social{ display:flex; flex-direction:column; gap:6px; padding:20px; border:1px solid var(--line); border-radius:3px; background:var(--bg); transition:border-color .25s, transform .25s; }
.social:hover{ border-color:var(--accent); transform:translateY(-2px); }
.social svg{ color:var(--accent); }
.social-label{ font-family:'Bricolage Grotesque'; font-weight:700; font-size:15px; color:var(--text); }
.social-sub{ font-family:'JetBrains Mono',monospace; font-size:12px; color:var(--muted); }

/* ---- footer ---- */
.footer{ display:flex; align-items:center; justify-content:space-between; padding:26px clamp(20px,5vw,72px); border-top:1px solid var(--line); color:var(--muted); font-size:12.5px; }
.foot-mono{ font-family:'JetBrains Mono',monospace; }

/* ---- responsive ---- */
@media (max-width:760px){
  .nav-links{ display:none; }
  .hamburger{ display:flex; }
  .mobile-menu{ display:flex; }
  .duo, .grid, .photo-grid, .about-grid, .social-grid{ grid-template-columns:1fr; }
  .photo-grid{ grid-template-columns:1fr 1fr; }
  .skills-card{ position:static; }
}
@media (prefers-reduced-motion:reduce){
  .main{ animation:none; }
  .duo-card, .proj-link, .social, .shot-img, .proj-arrow, .shot-img img, .shot-skel{ transition:none; animation:none; }
}
`;

export default Portfolio;

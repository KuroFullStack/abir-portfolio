import React, { useState, useEffect, useRef } from 'react';
import { PORTRAIT } from './asciiPortrait';

/*
  NeofetchCard — a typed-terminal "profile card" for the homepage.

  Behaviour: the `neofetch --profile` command types out, the ASCII portrait
  scans in fast, then the info rows reveal one at a time — like a boot sequence.
  Honours prefers-reduced-motion by rendering the finished card instantly.

  It reuses the site's design tokens (--accent, --surface, --line, --text,
  --muted, JetBrains Mono) so it inherits the theme with no extra config.

  The ASCII lives in ./asciiPortrait.js and was generated from a photo by
  tools/build_profile.py — re-run that (and tools/tune_portrait.py) to change it.
*/

// Info panel: rows reveal in this order. Types:
//   ['head', text] | ['rule'] | ['sec', text] | ['gap']
//   ['kv', label, [[text, tone], ...]]  tone: 'v'|'a'|'n'|'d'
const ROWS = [
  ['head', 'abir hossain'],
  ['rule'],
  ['kv', 'Role',  [['IT Support Technician @ Cahill Gordon & Reindel, NYC', 'v']]],
  ['kv', 'Edu',   [['B.S. Computer Science · Adelphi · Class of 2025', 'v']]],
  ['kv', 'Focus', [['Backend', 'n'], [' · ', 'd'], ['AI eng.', 'n'], [' · ', 'd'], ['legal tech', 'n']]],
  ['gap'],
  ['sec', '~/stack'],
  ['kv', 'Lang',  [['Python · JavaScript · TypeScript · SQL', 'a']]],
  ['kv', 'Back',  [['FastAPI · Flask · REST · JWT · Node.js', 'a']]],
  ['kv', 'Web',   [['React · Next.js · Vite · HTML / CSS', 'a']]],
  ['kv', 'Cloud', [['AWS (Lambda · S3) · Docker · Git', 'a']]],
  ['kv', 'Data',  [['PostgreSQL · Supabase · MongoDB', 'a']]],
  ['gap'],
  ['sec', '~/now'],
  ['kv', 'Building', [['Firm-wide IT data platform on AWS', 'v']]],
  ['kv', 'Learning', [['C++ · data structures · system design', 'v']]],
  ['kv', 'Shipping',  [['IIS inventory dashboard · SharePoint rebuild', 'v']]],
  ['gap'],
  ['sec', '~/reach'],
  ['kv', 'Web',  [['abirhossain.dev', 'a']]],
  ['kv', 'Git',  [['github.com/KuroFullStack', 'a']]],
  ['kv', 'In',   [['linkedin.com/in/abir-hossain', 'a']]],
  ['kv', 'Pics', [['instagram.com/abir.pictures', 'a']]],
];

const TONE = { v: 'nf-v', a: 'nf-a', n: 'nf-n', d: 'nf-d' };
const LABEL_W = 9;
const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const CMD = 'neofetch --profile';

export default function NeofetchCard() {
  // phase: 0 typing cmd · 1 painting portrait · 2 revealing rows · 3 done
  const [typed, setTyped] = useState('');
  const [phase, setPhase] = useState(0);
  const [artShown, setArtShown] = useState(0);   // portrait lines revealed
  const [rowsShown, setRowsShown] = useState(0); // info rows revealed
  const timers = useRef([]);

  useEffect(() => {
    if (prefersReduced()) {
      setTyped(CMD); setArtShown(PORTRAIT.length);
      setRowsShown(ROWS.length); setPhase(3);
      return;
    }
    const push = (fn, ms) => timers.current.push(setTimeout(fn, ms));
    let t = 0;

    // 1) type the command
    for (let i = 1; i <= CMD.length; i++) {
      push(() => setTyped(CMD.slice(0, i)), (t += 42));
    }
    // 2) paint the portrait, a few lines per tick
    push(() => setPhase(1), (t += 260));
    for (let i = 1; i <= PORTRAIT.length; i++) {
      if (i % 2 === 0 || i === PORTRAIT.length) {
        push(() => setArtShown(i), (t += 26));
      }
    }
    // 3) reveal info rows
    push(() => setPhase(2), (t += 160));
    for (let i = 1; i <= ROWS.length; i++) {
      const step = ROWS[i - 1][0] === 'gap' ? 34 : 66;
      push(() => setRowsShown(i), (t += step));
    }
    push(() => setPhase(3), (t += 120));

    return () => timers.current.forEach(clearTimeout);
  }, []);

  const grid = Math.floor(60 + PORTRAIT.length);

  return (
    <div className={`nf ${phase >= 3 ? 'nf-done' : ''}`}>
      <style>{nfCss}</style>

      <div className="nf-bar">
        <span className="nf-dotr" />
        <span className="nf-doty" />
        <span className="nf-dotg" />
        <span className="nf-title">abirhossain — zsh — {grid}×40</span>
      </div>

      <div className="nf-body">
        <p className="nf-cmd">
          <span className="nf-arrow">→</span>{' '}
          <span className="nf-tilde">~</span>{' '}
          <span className="nf-cmdtext">{typed}</span>
          {phase === 0 && <span className="nf-caret" />}
        </p>

        <div className="nf-cols">
          <pre className="nf-art" aria-hidden="true">
            {PORTRAIT.map((line, i) => (
              <span key={i} className={`nf-artline ${i < artShown ? 'on' : ''}`}>
                {line + '\n'}
              </span>
            ))}
          </pre>

          <div className="nf-info">
            {ROWS.map((r, i) => {
              const on = i < rowsShown;
              const cls = `nf-row ${on ? 'on' : ''}`;
              if (r[0] === 'gap') return <div key={i} className="nf-gap" />;
              if (r[0] === 'rule') return <div key={i} className={`nf-rule ${on ? 'on' : ''}`} />;
              if (r[0] === 'head')
                return <div key={i} className={`${cls} nf-head`}>{r[1]}</div>;
              if (r[0] === 'sec')
                return <div key={i} className={`${cls} nf-sec`}>{r[1]}</div>;
              return (
                <div key={i} className={cls}>
                  <span className="nf-label">{r[1].padEnd(LABEL_W)}</span>
                  {r[2].map((seg, j) => (
                    <span key={j} className={TONE[seg[1]]}>{seg[0]}</span>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        <p className="nf-foot">
          <span className="nf-arrow">→</span>{' '}
          <span className="nf-tilde">~</span>{' '}
          <span className="nf-d">open to Software Engineer / IT Engineer roles</span>
        </p>
      </div>
    </div>
  );
}

const nfCss = `
.nf{
  border:1px solid var(--line); border-radius:6px; overflow:hidden;
  background:linear-gradient(180deg,var(--surface),var(--bg));
  font-family:'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,monospace;
  box-shadow:0 1px 0 rgba(255,255,255,.02) inset, 0 20px 50px -30px rgba(0,0,0,.8);
}
.nf-bar{
  display:flex; align-items:center; gap:8px;
  padding:10px 14px; border-bottom:1px solid var(--line);
  background:var(--surface2);
}
.nf-dotr,.nf-doty,.nf-dotg{ width:11px; height:11px; border-radius:50%; }
.nf-dotr{ background:#FF5F57; } .nf-doty{ background:#FEBC2E; } .nf-dotg{ background:#28C840; }
.nf-title{
  flex:1; text-align:center; font-size:11.5px; color:var(--muted2);
  margin-right:33px; letter-spacing:.2px;
}
.nf-body{ padding:clamp(16px,2.5vw,26px) clamp(16px,3vw,30px); }

.nf-cmd,.nf-foot{ font-size:12.5px; margin:0; white-space:nowrap; }
.nf-cmd{ margin-bottom:16px; }
.nf-foot{ margin-top:16px; color:var(--muted); }
.nf-arrow{ color:var(--accent); }
.nf-tilde{ color:#7BB7F5; }
.nf-cmdtext{ color:var(--text); }
.nf-caret{
  display:inline-block; width:7px; height:15px; margin-left:1px;
  background:var(--accent); vertical-align:-3px; animation:nfBlink 1s steps(1) infinite;
}
@keyframes nfBlink{ 50%{ opacity:0; } }

.nf-cols{ display:flex; gap:clamp(22px,4vw,44px); align-items:flex-start; }

.nf-art{
  margin:0; flex:0 0 auto;
  font-size:clamp(7px,1.15vw,11px); line-height:1.02; letter-spacing:0;
  color:var(--accent);
  background:linear-gradient(180deg,#F8CE6B,#EDA53A 55%,#A8641A);
  -webkit-background-clip:text; background-clip:text;
  -webkit-text-fill-color:transparent;
  text-shadow:0 0 18px rgba(217,164,65,.10);
  white-space:pre;
}
.nf-artline{ opacity:0; }
.nf-artline.on{ opacity:1; }
.nf-done .nf-artline{ opacity:1; }

.nf-info{ font-size:12.5px; line-height:1.62; min-width:0; }
.nf-row{ opacity:0; transform:translateY(3px); }
.nf-row.on{ opacity:1; transform:none; transition:opacity .18s ease, transform .18s ease; }
.nf-done .nf-row{ opacity:1; transform:none; }
.nf-head{ color:#7BB7F5; font-weight:700; font-size:13.5px; }
.nf-sec{ color:var(--muted2); margin-top:2px; }
.nf-rule{ height:1px; background:var(--line); margin:7px 0; opacity:0; }
.nf-rule.on,.nf-done .nf-rule{ opacity:1; }
.nf-gap{ height:11px; }
.nf-label{ color:#5FBF8F; white-space:pre; }
.nf-v{ color:var(--text); } .nf-a{ color:var(--accent); }
.nf-n{ color:#7BB7F5; } .nf-d{ color:var(--muted); }

@media (max-width:760px){
  .nf-cols{ flex-direction:column; align-items:center; gap:20px; }
  .nf-art{ font-size:9px; }
  .nf-info{ width:100%; }
  .nf-cmd,.nf-foot{ white-space:normal; }
}
@media (prefers-reduced-motion:reduce){
  .nf-artline,.nf-row,.nf-rule{ opacity:1 !important; transform:none !important; }
  .nf-caret{ animation:none; }
}
`;

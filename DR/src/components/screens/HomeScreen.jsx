import { useState } from 'react';

// ─── Inline constants (replace with your imports) ───────────────────────────
const TOPIC_SUGGESTIONS = [
  'AI will replace human creativity entirely',
  'Social media does more harm than good',
  'Nuclear energy is essential for climate goals',
  'Universal basic income should be implemented globally',
];

const DIFFICULTY_OPTIONS = [
  { id: 'casual',  label: 'CASUAL',  color: '#4FC3F7' },
  { id: 'ranked',  label: 'RANKED',  color: '#C89B3C' },
  { id: 'pro',     label: 'PRO',     color: '#FF4655' },
];

const AGENT_INFO = [
  { icon: '🧠', title: 'ARGUMENT ENGINE',   desc: 'Constructs logical claim chains using structured reasoning trees.',  color: '#4FC3F7' },
  { icon: '🔍', title: 'FACT VALIDATOR',    desc: 'Cross-references claims against live knowledge via RAG pipeline.', color: '#C89B3C' },
  { icon: '⚡', title: 'FALLACY DETECTOR',  desc: 'Flags 12 formal fallacy types in real-time during exchange.',       color: '#FF4655' },
  { icon: '📊', title: 'ASSA SCORER',       desc: 'Scores logic, evidence, structure and coherence per turn.',         color: '#A78BFA' },
];
// ────────────────────────────────────────────────────────────────────────────

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,300;0,400;0,600;0,700;0,800;0,900;1,700&family=Rajdhani:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap');

  :root {
    /* Valorant-inspired dark base */
    --bg:        #0a0c10;
    --surface:   #0f1318;
    --surface2:  #151b24;
    --surface3:  #1c2535;
    --panel:     rgba(15,19,24,0.97);

    /* Valorant red / LoL gold / Apex amber / OW2 blue */
    --valo:      #FF4655;
    --valo2:     #ff6b77;
    --valo-dim:  rgba(255,70,85,0.12);
    --gold:      #C89B3C;
    --gold2:     #e8b84b;
    --gold-dim:  rgba(200,155,60,0.12);
    --apex:      #E07B39;
    --apex-dim:  rgba(224,123,57,0.12);
    --ow:        #4FC3F7;
    --ow2:       #81d4fa;
    --ow-dim:    rgba(79,195,247,0.1);
    --purple:    #A78BFA;

    --border:    rgba(200,155,60,0.18);
    --border2:   rgba(200,155,60,0.4);
    --border-v:  rgba(255,70,85,0.25);

    --text:      #E8E8E0;
    --text2:     #8A9BB0;
    --text3:     #3D5068;

    --font-display: 'Barlow Condensed', sans-serif;
    --font-body:    'Rajdhani', sans-serif;
    --font-mono:    'Share Tech Mono', monospace;

    --scan-color: rgba(200,155,60,0.03);
  }

  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
  html,body,#root { min-height:100vh; background:var(--bg); color:var(--text); font-family:var(--font-body); overflow-x:hidden; }
  ::-webkit-scrollbar { width:3px; }
  ::-webkit-scrollbar-thumb { background:var(--gold2); }

  /* ── Scanlines overlay ── */
  .scanlines::after {
    content:''; position:fixed; inset:0; pointer-events:none; z-index:999;
    background: repeating-linear-gradient(0deg, transparent, transparent 2px, var(--scan-color) 2px, var(--scan-color) 4px);
    animation: scanScroll 8s linear infinite;
  }
  @keyframes scanScroll { from{background-position:0 0} to{background-position:0 100vh} }

  /* ── Noise grain ── */
  .grain::before {
    content:''; position:fixed; inset:0; pointer-events:none; z-index:998;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    opacity:0.35;
  }

  /* ── Keyframes ── */
  @keyframes slideInLeft  { from{transform:translateX(-48px);opacity:0} to{transform:translateX(0);opacity:1} }
  @keyframes slideInRight { from{transform:translateX(48px);opacity:0}  to{transform:translateX(0);opacity:1} }
  @keyframes slideInUp    { from{transform:translateY(32px);opacity:0}  to{transform:translateY(0);opacity:1} }
  @keyframes fadeIn       { from{opacity:0} to{opacity:1} }
  @keyframes spin         { to{transform:rotate(360deg)} }
  @keyframes counterSpin  { to{transform:rotate(-360deg)} }
  @keyframes shimmer      { 0%{background-position:-300% center} 100%{background-position:300% center} }
  @keyframes blink        { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes pulseBorder  { 0%,100%{box-shadow:0 0 0 rgba(255,70,85,0)} 50%{box-shadow:0 0 18px rgba(255,70,85,0.35)} }
  @keyframes pulseGold    { 0%,100%{box-shadow:0 0 6px rgba(200,155,60,0.3)} 50%{box-shadow:0 0 24px rgba(200,155,60,0.6),0 0 48px rgba(200,155,60,0.2)} }
  @keyframes scanLine     { 0%{top:-10%} 100%{top:110%} }
  @keyframes orbFloat     { 0%,100%{transform:translate(0,0)} 33%{transform:translate(18px,-14px)} 66%{transform:translate(-12px,10px)} }
  @keyframes dataScroll   { 0%{transform:translateY(0)} 100%{transform:translateY(-50%)} }
  @keyframes pingRing     { 0%{transform:scale(1);opacity:0.8} 100%{transform:scale(2.4);opacity:0} }
  @keyframes vsFlash      { 0%,100%{opacity:1;text-shadow:0 0 20px var(--valo),0 0 60px rgba(255,70,85,0.5)} 50%{opacity:0.7;text-shadow:0 0 40px var(--valo),0 0 100px rgba(255,70,85,0.8)} }

  /* ── Utility classes ── */
  .gold-text {
    background: linear-gradient(135deg, var(--gold), var(--gold2), var(--gold));
    background-size: 200% auto;
    -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: shimmer 3s linear infinite;
  }
  .valo-text { color:var(--valo); text-shadow:0 0 20px rgba(255,70,85,0.5); }

  .debate-input {
    width:100%; background:rgba(5,7,12,0.98);
    border:1px solid var(--border); border-left:3px solid var(--gold);
    color:var(--text); font-family:var(--font-body);
    font-size:15px; font-weight:400;
    padding:12px 14px; resize:none; outline:none;
    line-height:1.58; transition:all 0.3s;
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
  }
  .debate-input:focus { border-color:var(--gold2); box-shadow:0 0 20px rgba(200,155,60,0.12); }
  .debate-input::placeholder { color:var(--text3); }

  .btn-primary {
    font-family:var(--font-display); font-size:14px; font-weight:800;
    letter-spacing:0.18em; padding:16px 32px; width:100%;
    background:linear-gradient(135deg, rgba(255,70,85,0.18), rgba(255,70,85,0.08));
    border:2px solid var(--valo); color:var(--valo); cursor:pointer;
    transition:all 0.3s; animation:pulseBorder 2.5s ease-in-out infinite;
    clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
    position:relative; overflow:hidden;
  }
  .btn-primary::before {
    content:''; position:absolute; top:0; left:-100%; width:100%; height:100%;
    background:linear-gradient(90deg, transparent, rgba(255,70,85,0.15), transparent);
    transition:left 0.5s;
  }
  .btn-primary:hover::before { left:100%; }
  .btn-primary:hover { background:linear-gradient(135deg, rgba(255,70,85,0.3), rgba(255,70,85,0.15)); transform:translateY(-1px); box-shadow:0 4px 24px rgba(255,70,85,0.3); }
  .btn-primary:disabled { opacity:0.35; cursor:not-allowed; animation:none; background:transparent; border-color:var(--border); color:var(--text3); clip-path:none; transform:none; box-shadow:none; }

  .corner-tl, .corner-tr, .corner-bl, .corner-br { position:absolute; width:16px; height:16px; }
  .corner-tl { top:0; left:0; border-top:2px solid var(--gold); border-left:2px solid var(--gold); }
  .corner-tr { top:0; right:0; border-top:2px solid var(--gold); border-right:2px solid var(--gold); }
  .corner-bl { bottom:0; left:0; border-bottom:2px solid var(--gold); border-left:2px solid var(--gold); }
  .corner-br { bottom:0; right:0; border-bottom:2px solid var(--gold); border-right:2px solid var(--gold); }

  .corner-valo-tl { top:0; left:0; border-top:2px solid var(--valo); border-left:2px solid var(--valo); }
  .corner-valo-tr { top:0; right:0; border-top:2px solid var(--valo); border-right:2px solid var(--valo); }
  .corner-valo-bl { bottom:0; left:0; border-bottom:2px solid var(--valo); border-left:2px solid var(--valo); }
  .corner-valo-br { bottom:0; right:0; border-bottom:2px solid var(--valo); border-right:2px solid var(--valo); }
`;

function injectStyles() {
  if (typeof document !== 'undefined' && !document.getElementById('da-styles')) {
    const el = document.createElement('style');
    el.id = 'da-styles';
    el.textContent = styles;
    document.head.appendChild(el);
  }
}

// ── Sub-components ────────────────────────────────────────────────────────────

function HexGrid() {
  const hexPoints = (cx, cy, r) =>
    Array.from({length:6},(_,k)=>{const a=(k*60-90)*Math.PI/180;return `${cx+r*Math.cos(a)},${cy+r*Math.sin(a)}`;}).join(' ');

  return (
    <svg style={{ position:'fixed', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:0, opacity:0.35 }} preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="hexPat" x="0" y="0" width="80" height="92" patternUnits="userSpaceOnUse">
          <polygon points={hexPoints(40,46,36)} fill="none" stroke="rgba(200,155,60,0.08)" strokeWidth="1"/>
        </pattern>
        <pattern id="hexPat2" x="40" y="46" width="80" height="92" patternUnits="userSpaceOnUse">
          <polygon points={hexPoints(40,46,36)} fill="none" stroke="rgba(200,155,60,0.05)" strokeWidth="1"/>
        </pattern>
        <radialGradient id="fadeEdge" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="transparent"/>
          <stop offset="100%" stopColor="var(--bg)"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#hexPat)"/>
      <rect width="100%" height="100%" fill="url(#hexPat2)"/>
      <rect width="100%" height="100%" fill="url(#fadeEdge)"/>
    </svg>
  );
}

function DataStream() {
  const rows = Array.from({length:30},(_,i) => i);
  return (
    <div style={{ position:'fixed', right:0, top:0, width:140, height:'100vh', overflow:'hidden', zIndex:0, opacity:0.18, pointerEvents:'none' }}>
      <div style={{ animation:'dataScroll 12s linear infinite', display:'flex', flexDirection:'column', gap:6, padding:8 }}>
        {[...rows,...rows].map((r,i)=>(
          <div key={i} style={{ fontFamily:'var(--font-mono)', fontSize:8, color:'var(--gold)', letterSpacing:'0.05em', whiteSpace:'nowrap' }}>
            {Math.random().toString(16).slice(2,10).toUpperCase()}
          </div>
        ))}
      </div>
    </div>
  );
}

function Navbar() {
  const navItems = ['ARENA','HISTORY','LEADERBOARD','PROFILE'];
  return (
    <nav style={{ position:'sticky', top:0, zIndex:100, background:'rgba(10,12,16,0.97)', borderBottom:'1px solid var(--border)', backdropFilter:'blur(12px)' }}>
      <div style={{ maxWidth:1160, margin:'0 auto', padding:'0 40px', display:'flex', alignItems:'center', height:56, gap:40 }}>
        {/* Logo */}
        <div style={{ display:'flex', alignItems:'center', gap:10, flexShrink:0 }}>
          <div style={{ width:32, height:32, background:'var(--valo)', clipPath:'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <span style={{ fontFamily:'var(--font-display)', fontSize:12, fontWeight:900, color:'#fff' }}>DA</span>
          </div>
          <div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:13, fontWeight:800, letterSpacing:'0.2em', color:'var(--text)', lineHeight:1 }}>DEBATE</div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:8, fontWeight:600, letterSpacing:'0.35em', color:'var(--gold)', lineHeight:1, marginTop:1 }}>ARENA</div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width:1, height:28, background:'var(--border)', flexShrink:0 }}/>

        {/* Nav items */}
        <div style={{ display:'flex', gap:4 }}>
          {navItems.map(item => (
            <button key={item} style={{
              fontFamily:'var(--font-display)', fontSize:11, fontWeight:700, letterSpacing:'0.18em',
              padding:'6px 16px', background: item==='ARENA'?'var(--valo-dim)':'transparent',
              border:'none', borderBottom: item==='ARENA'?'2px solid var(--valo)':'2px solid transparent',
              color: item==='ARENA'?'var(--valo)':'var(--text3)', cursor:'pointer', transition:'all 0.2s',
            }} onMouseEnter={e=>{if(item!=='ARENA'){e.currentTarget.style.color='var(--text2)';e.currentTarget.style.borderBottomColor='var(--border2)';}}}
               onMouseLeave={e=>{if(item!=='ARENA'){e.currentTarget.style.color='var(--text3)';e.currentTarget.style.borderBottomColor='transparent';}}}>
              {item}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div style={{ marginLeft:'auto', display:'flex', alignItems:'center', gap:16 }}>
          <div style={{ fontFamily:'var(--font-mono)', fontSize:9, color:'var(--gold)', letterSpacing:'0.12em' }}>
            <span style={{ color:'var(--text3)' }}>XP </span>2,840
          </div>
          <div style={{ width:36, height:36, border:'2px solid var(--border2)', background:'var(--valo-dim)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, cursor:'pointer', clipPath:'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)' }}>🧑</div>
        </div>
      </div>
    </nav>
  );
}

function AgentRadar() {
  // Apex-style circular arena display
  const hexPoints = (cx, cy, r) =>
    Array.from({length:6},(_,k)=>{const a=(k*60-90)*Math.PI/180;return `${cx+r*Math.cos(a)},${cy+r*Math.sin(a)}`;}).join(' ');
  const agents = [
    { color:'#4FC3F7', angle:-60 }, { color:'#C89B3C', angle:60 },
    { color:'#FF4655', angle:180 }, { color:'#A78BFA', angle:300 },
  ];

  return (
    <div style={{ position:'relative', width:340, height:340 }}>
      <svg width="340" height="340" viewBox="0 0 340 340" style={{ position:'absolute' }}>
        {/* Rings */}
        {[148, 110, 72, 38].map((r,i) => (
          <polygon key={i} points={hexPoints(170,170,r)}
            fill={i===0?'rgba(200,155,60,0.03)':'none'}
            stroke={i===0?'rgba(200,155,60,0.4)':'rgba(200,155,60,0.1)'}
            strokeWidth={i===0?1.5:1}/>
        ))}
        {/* Rotating rings */}
        <g style={{transformOrigin:'170px 170px', animation:'spin 16s linear infinite'}}>
          <circle cx="170" cy="170" r="142" fill="none" stroke="var(--gold)" strokeWidth="1"
            strokeDasharray="28 320" strokeLinecap="round" opacity="0.5"/>
        </g>
        <g style={{transformOrigin:'170px 170px', animation:'counterSpin 10s linear infinite'}}>
          <circle cx="170" cy="170" r="106" fill="none" stroke="var(--valo)" strokeWidth="1"
            strokeDasharray="18 250" strokeLinecap="round" opacity="0.3"/>
        </g>
        {/* Cross hairs */}
        {[[20,170,320,170],[170,20,170,320]].map(([x1,y1,x2,y2],i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="rgba(200,155,60,0.1)" strokeWidth="1" strokeDasharray="4 10"/>
        ))}
        {/* Agent nodes */}
        {agents.map((ag,i)=>{
          const a=(ag.angle)*Math.PI/180;
          const x=170+115*Math.cos(a), y=170+115*Math.sin(a);
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="18" fill={`${ag.color}22`} stroke={ag.color} strokeWidth="1.5"/>
              <circle cx={x} cy={y} r="18" fill="none" stroke={ag.color} strokeWidth="1.5"
                style={{animation:`pingRing 2s ${i*0.5}s ease-out infinite`, transformOrigin:`${x}px ${y}px`}}/>
              <line x1="170" y1="170" x2={x} y2={y} stroke={ag.color} strokeWidth="0.5" opacity="0.3"/>
            </g>
          );
        })}
      </svg>

      {/* YOU */}
      <div style={{ position:'absolute', left:8, top:'50%', transform:'translateY(-50%)',
        width:72, height:72, border:'2px solid var(--ow)', background:'rgba(79,195,247,0.1)',
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        clipPath:'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)',
        animation:'pulseGold 3s ease-in-out infinite' }}>
        <span style={{fontSize:22}}>🧑‍⚖️</span>
        <span style={{fontFamily:'var(--font-display)',fontSize:7,color:'var(--ow)',letterSpacing:'0.15em',marginTop:3}}>YOU</span>
      </div>

      {/* AI */}
      <div style={{ position:'absolute', right:8, top:'50%', transform:'translateY(-50%)',
        width:72, height:72, border:'2px solid var(--valo)', background:'rgba(255,70,85,0.1)',
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        clipPath:'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)',
        animation:'pulseBorder 2.5s ease-in-out infinite 0.5s' }}>
        <span style={{fontSize:22}}>🤖</span>
        <span style={{fontFamily:'var(--font-display)',fontSize:7,color:'var(--valo)',letterSpacing:'0.1em',marginTop:3}}>GATF AI</span>
      </div>

      {/* VS */}
      <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)',
        fontFamily:'var(--font-display)', fontSize:36, fontWeight:900, color:'var(--valo)',
        animation:'vsFlash 2s ease-in-out infinite', letterSpacing:'0.05em' }}>VS</div>
    </div>
  );
}

function StepHeader({ n, label, done }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:14 }}>
      <div style={{ width:28, height:28, background:done?'var(--gold)':'transparent',
        border:`2px solid ${done?'var(--gold)':'var(--border2)'}`,
        display:'flex', alignItems:'center', justifyContent:'center',
        fontFamily:'var(--font-display)', fontSize:10, fontWeight:800,
        color:done?'var(--bg)':'var(--gold)', transition:'all 0.4s',
        clipPath:'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)' }}>
        {done ? '✓' : n}
      </div>
      <span style={{ fontFamily:'var(--font-display)', fontSize:14, fontWeight:700,
        letterSpacing:'0.2em', color:done?'var(--gold)':'var(--text2)', textTransform:'uppercase', transition:'color 0.4s' }}>
        {label}
      </span>
      <div style={{ flex:1, height:1, background:`linear-gradient(90deg,${done?'var(--gold)':'var(--border)'},transparent)` }}/>
    </div>
  );
}

function SideCard({ emoji, label, sublabel, active, activeColor, onClick }) {
  return (
    <div onClick={onClick} style={{
      padding:'18px 12px', cursor:'pointer', textAlign:'center',
      border:`1px solid ${active?activeColor:'var(--border)'}`,
      background:active?`${activeColor}18`:'transparent',
      transition:'all 0.25s', position:'relative',
      clipPath:'polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px))',
      boxShadow:active?`0 0 28px ${activeColor}44,inset 0 0 20px ${activeColor}08`:'none',
    }}>
      {active && <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:`linear-gradient(90deg,transparent,${activeColor},transparent)` }}/>}
      <div style={{ fontSize:24, marginBottom:6 }}>{emoji}</div>
      <div style={{ fontFamily:'var(--font-display)', fontSize:11, fontWeight:800, color:activeColor, letterSpacing:'0.15em' }}>{label}</div>
      <div style={{ fontFamily:'var(--font-body)', fontSize:12, color:'var(--text2)', marginTop:3, letterSpacing:'0.05em' }}>{sublabel}</div>
    </div>
  );
}

function StatBadge({ value, label }) {
  return (
    <div style={{ textAlign:'center' }}>
      <div style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:900, lineHeight:1,
        background:'linear-gradient(135deg,var(--gold),var(--gold2))',
        WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent' }}>{value}</div>
      <div style={{ fontFamily:'var(--font-mono)', fontSize:8, color:'var(--text3)', letterSpacing:'0.22em', marginTop:5 }}>{label}</div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function HomeScreen({ onStart }) {
  injectStyles();

  const [topic,      setTopic]      = useState('');
  const [side,       setSide]       = useState(null);
  const [difficulty, setDifficulty] = useState('ranked');
  const [coinBusy,   setCoinBusy]   = useState(false);
  const [step,       setStep]       = useState(1);

  const canStart = topic.trim().length > 5 && side;

  const flipCoin = () => {
    if (coinBusy) return;
    setCoinBusy(true);
    setTimeout(() => {
      setSide(Math.random()>0.5?'proposition':'opposition');
      setCoinBusy(false);
      setStep(s => Math.max(s,2));
    }, 850);
  };

  return (
    <div className="scanlines grain" style={{ minHeight:'100vh', background:'var(--bg)', position:'relative', overflow:'hidden' }}>
      <HexGrid />
      <DataStream />

      {/* Ambient orbs */}
      <div style={{ position:'fixed', top:'-20%', left:'-10%', width:600, height:600, borderRadius:'50%', background:'radial-gradient(circle, rgba(255,70,85,0.06) 0%, transparent 70%)', pointerEvents:'none', zIndex:0, animation:'orbFloat 12s ease-in-out infinite' }}/>
      <div style={{ position:'fixed', bottom:'-20%', right:'-10%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(200,155,60,0.07) 0%, transparent 70%)', pointerEvents:'none', zIndex:0, animation:'orbFloat 15s ease-in-out infinite reverse' }}/>

      <Navbar />

      <main style={{ maxWidth:1200, margin:'0 auto', padding:'52px 40px', position:'relative', zIndex:1 }}>

        {/* HERO */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:72, alignItems:'center', marginBottom:64 }}>

          {/* Left */}
          <div style={{ animation:'slideInLeft 0.6s ease both' }}>
            {/* Tag */}
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'5px 14px',
              border:'1px solid rgba(255,70,85,0.3)', background:'rgba(255,70,85,0.07)',
              marginBottom:24, clipPath:'polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,8px 100%,0 calc(100% - 8px))' }}>
              <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--valo)', animation:'blink 1s infinite', boxShadow:'0 0 8px var(--valo)' }}/>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:9, color:'var(--valo)', letterSpacing:'0.3em' }}>AI-POWERED DEBATE TRAINING</span>
            </div>

            {/* Headline */}
            <h1 style={{ fontFamily:'var(--font-display)', fontWeight:900, lineHeight:1.0, marginBottom:28 }}>
              <div style={{ fontSize:'clamp(44px,5.5vw,80px)', color:'var(--text)', letterSpacing:'0.06em', lineHeight:1.05 }}>MASTER</div>
              <div className="gold-text" style={{ fontSize:'clamp(44px,5.5vw,80px)', letterSpacing:'0.06em', lineHeight:1.05 }}>THE ART</div>
              <div className="valo-text" style={{ fontSize:'clamp(44px,5.5vw,80px)', letterSpacing:'0.06em', lineHeight:1.05 }}>OF DEBATE</div>
            </h1>

            <p style={{ fontSize:16, color:'var(--text2)', lineHeight:1.75, marginBottom:32, fontWeight:400, maxWidth:440 }}>
              Face an AI opponent powered by <span style={{color:'var(--ow)',fontWeight:600}}>4 neural agents</span>. Every argument scored in real-time using the <span style={{color:'var(--gold)',fontWeight:600}}>ASSA Algorithm</span> — logic, evidence, structure, coherence.
            </p>

            {/* Stats row */}
            <div style={{ display:'flex', gap:40, marginBottom:32, padding:'18px 24px',
              background:'var(--surface)', border:'1px solid var(--border)',
              position:'relative',
              clipPath:'polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px))' }}>
              <div className="corner-tl"/><div className="corner-br"/>
              {[['2,840+','DEBATES'],['94%','WIN RATE'],['12','FALLACY TYPES']].map(([v,l]) => (
                <StatBadge key={l} value={v} label={l}/>
              ))}
            </div>

            {/* Feature tags */}
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {[
                {t:'⚡ Real-time Scoring', c:'var(--gold)'},
                {t:'🧠 Fallacy Detection', c:'var(--ow)'},
                {t:'📡 RAG Fact-Check',    c:'var(--purple)'},
                {t:'🎮 Gamified XP',       c:'var(--apex)'},
                {t:'🤖 4 Neural Agents',   c:'var(--valo)'},
              ].map(({t,c}) => (
                <span key={t} style={{ fontFamily:'var(--font-mono)', fontSize:9, padding:'5px 12px',
                  border:`1px solid ${c}44`, color:c, background:`${c}0a`, letterSpacing:'0.08em',
                  clipPath:'polygon(0 0,calc(100% - 6px) 0,100% 6px,100% 100%,6px 100%,0 calc(100% - 6px))' }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Right: Arena Visual */}
          <div style={{ animation:'slideInRight 0.6s ease both', display:'flex', justifyContent:'center' }}>
            <AgentRadar />
          </div>
        </div>

        {/* DIVIDER */}
        <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:40 }}>
          <div style={{ flex:1, height:1, background:'linear-gradient(90deg,transparent,var(--border2))' }}/>
          <span style={{ fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.4em', color:'var(--gold)', padding:'4px 16px', border:'1px solid var(--border2)' }}>— CONFIGURE YOUR DEBATE —</span>
          <div style={{ flex:1, height:1, background:'linear-gradient(90deg,var(--border2),transparent)' }}/>
        </div>

        {/* SETUP CARD */}
        <div style={{ animation:'slideInUp 0.6s 0.2s ease both' }}>
          <div style={{ background:'var(--panel)', border:'1px solid var(--border)', position:'relative',
            clipPath:'polygon(0 0,calc(100% - 24px) 0,100% 24px,100% 100%,24px 100%,0 calc(100% - 24px))',
            padding:'40px 44px' }}>

            {/* Corner accents */}
            <div className="corner-tl"/><div className="corner-tr"/><div className="corner-bl"/><div className="corner-br"/>
            {/* Top accent line */}
            <div style={{ position:'absolute', top:0, left:60, right:60, height:1, background:'linear-gradient(90deg,transparent,var(--gold),transparent)' }}/>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:48 }}>

              {/* LEFT: Topic + Side */}
              <div>
                <div style={{ marginBottom:32 }}>
                  <StepHeader n="01" label="Debate Motion" done={topic.trim().length > 5} />
                  <textarea
                    value={topic}
                    onChange={e => { setTopic(e.target.value); if(e.target.value.length>5) setStep(s=>Math.max(s,2)); }}
                    placeholder="Enter any debatable proposition..."
                    rows={2}
                    className="debate-input"
                  />
                  <div style={{ marginTop:12 }}>
                    <div style={{ fontFamily:'var(--font-mono)', fontSize:8, color:'var(--text3)', letterSpacing:'0.22em', marginBottom:8 }}>SUGGESTED TOPICS</div>
                    <div style={{ display:'flex', flexDirection:'column', gap:3 }}>
                      {TOPIC_SUGGESTIONS.map(s => (
                        <button key={s} onClick={() => { setTopic(s); setStep(p=>Math.max(p,2)); }}
                          style={{ background:'none', border:'none', textAlign:'left',
                            fontFamily:'var(--font-body)', fontSize:12, color:'var(--text3)',
                            padding:'4px 0', cursor:'pointer', transition:'color 0.2s',
                            borderLeft:'2px solid transparent', paddingLeft:8 }}
                          onMouseEnter={e=>{e.currentTarget.style.color='var(--gold)';e.currentTarget.style.borderLeftColor='var(--gold)';}}
                          onMouseLeave={e=>{e.currentTarget.style.color='var(--text3)';e.currentTarget.style.borderLeftColor='transparent';}}>
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Side */}
                <div style={{ opacity:step<2?0.25:1, transition:'opacity 0.4s', pointerEvents:step<2?'none':'auto' }}>
                  <StepHeader n="02" label="Choose Your Side" done={!!side} />
                  <div style={{ display:'grid', gridTemplateColumns:'1fr auto 1fr', gap:10, alignItems:'center' }}>
                    <SideCard emoji="⚔️" label="FOR" sublabel="Proposition" active={side==='proposition'} activeColor="var(--ow)" onClick={()=>{setSide('proposition');setStep(2);}}/>
                    {/* Coin flip */}
                    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:5 }}>
                      <div onClick={flipCoin} style={{
                        width:44, height:44,
                        border:`2px solid ${coinBusy?'var(--gold)':'rgba(200,155,60,0.35)'}`,
                        background:'rgba(200,155,60,0.08)',
                        display:'flex', alignItems:'center', justifyContent:'center',
                        cursor:'pointer', transition:'all 0.3s',
                        animation:coinBusy?'spin 0.35s linear infinite':'none',
                        boxShadow:coinBusy?'0 0 20px rgba(200,155,60,0.6)':'none',
                        clipPath:'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)',
                      }}>
                        <span style={{fontSize:17}}>🪙</span>
                      </div>
                      <span style={{fontFamily:'var(--font-mono)',fontSize:7,color:'var(--text3)',letterSpacing:'0.12em'}}>FLIP</span>
                    </div>
                    <SideCard emoji="🛡️" label="AGAINST" sublabel="Opposition" active={side==='opposition'} activeColor="var(--valo)" onClick={()=>{setSide('opposition');setStep(2);}}/>
                  </div>
                </div>
              </div>

              {/* RIGHT: Agents + Difficulty + Start */}
              <div style={{ display:'flex', flexDirection:'column', justifyContent:'space-between' }}>

                {/* Agent pipeline */}
                <div style={{ marginBottom:24 }}>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.28em', marginBottom:14,
                    display:'flex', alignItems:'center', gap:10 }}>
                    4-AGENT PIPELINE
                    <div style={{flex:1, height:1, background:'var(--border)'}}/>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
                    {AGENT_INFO.map((ag,i) => (
                      <div key={i} style={{ display:'flex', gap:12, padding:'10px 0',
                        borderBottom:i<AGENT_INFO.length-1?'1px solid rgba(200,155,60,0.06)':'none',
                        position:'relative' }}>
                        {/* Color bar */}
                        <div style={{ position:'absolute', left:-44, top:10, bottom:'auto', width:3, height:20, background:ag.color, opacity:0.8 }}/>
                        <div style={{ width:28, height:28, border:`1px solid ${ag.color}44`, background:`${ag.color}0f`,
                          display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, flexShrink:0 }}>
                          {ag.icon}
                        </div>
                        <div>
                          <div style={{ fontFamily:'var(--font-display)', fontSize:9, fontWeight:800, color:ag.color, letterSpacing:'0.14em', marginBottom:2 }}>{ag.title}</div>
                          <div style={{ fontFamily:'var(--font-body)', fontSize:12, color:'var(--text2)', lineHeight:1.5 }}>{ag.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Difficulty */}
                <div style={{ marginBottom:24 }}>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.25em', marginBottom:10,
                    display:'flex', alignItems:'center', gap:10 }}>
                    AI DIFFICULTY
                    <div style={{flex:1, height:1, background:'var(--border)'}}/>
                  </div>
                  <div style={{ display:'flex', gap:6 }}>
                    {DIFFICULTY_OPTIONS.map(opt => (
                      <button key={opt.id} onClick={()=>setDifficulty(opt.id)} style={{
                        flex:1, padding:'10px 6px', cursor:'pointer',
                        background:difficulty===opt.id?`${opt.color}16`:'transparent',
                        border:`1px solid ${difficulty===opt.id?opt.color:'var(--border)'}`,
                        borderTop:`3px solid ${difficulty===opt.id?opt.color:'transparent'}`,
                        color:difficulty===opt.id?opt.color:'var(--text3)',
                        fontFamily:'var(--font-display)', fontSize:9, fontWeight:700, letterSpacing:'0.12em',
                        transition:'all 0.2s',
                        boxShadow:difficulty===opt.id?`0 0 14px ${opt.color}33`:'none',
                      }}
                        onMouseEnter={e=>{if(difficulty!==opt.id){e.currentTarget.style.borderColor=opt.color;e.currentTarget.style.color=opt.color;}}}
                        onMouseLeave={e=>{if(difficulty!==opt.id){e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.color='var(--text3)';}}}
                      >{opt.label}</button>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div>
                  <button className="btn-primary" disabled={!canStart} onClick={()=>canStart&&onStart({topic,side,difficulty})}>
                    {canStart ? '▶  ENTER THE ARENA' : 'COMPLETE SETUP FIRST'}
                  </button>
                  {canStart && (
                    <div style={{ display:'flex', justifyContent:'center', gap:16, marginTop:10, animation:'fadeIn 0.4s ease' }}>
                      {[
                        { label:'YOUR SIDE', value:side?.toUpperCase(), color:'var(--ow)' },
                        { label:'AI PLAYS', value:(side==='proposition'?'OPPOSITION':'PROPOSITION'), color:'var(--valo)' },
                        { label:'MODE', value:difficulty.toUpperCase(), color:'var(--gold)' },
                      ].map(({label,value,color}) => (
                        <div key={label} style={{ textAlign:'center' }}>
                          <div style={{ fontFamily:'var(--font-mono)', fontSize:7, color:'var(--text3)', letterSpacing:'0.15em' }}>{label}</div>
                          <div style={{ fontFamily:'var(--font-display)', fontSize:9, fontWeight:700, color, letterSpacing:'0.1em' }}>{value}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Footer hint */}
        <div style={{ textAlign:'center', marginTop:32, animation:'fadeIn 1s 0.8s ease both', opacity:0 }}>
          <span style={{ fontFamily:'var(--font-mono)', fontSize:8, color:'var(--text3)', letterSpacing:'0.3em' }}>
            POWERED BY MULTI-AGENT ARGUMENTATION TRAINING FRAMEWORK · v2.4.1
          </span>
        </div>
      </main>
    </div>
  );
}
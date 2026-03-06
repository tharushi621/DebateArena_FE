import { useState, useEffect } from 'react';

// ─── Inline constants (replace with your imports) ───────────────────────────
const LOAD_STEPS = [
  { pct:8,  text:'INITIALIZING NEURAL CORE' },
  { pct:20, text:'LOADING ARGUMENT ENGINE' },
  { pct:35, text:'CALIBRATING FACT VALIDATOR' },
  { pct:50, text:'ACTIVATING FALLACY DETECTOR' },
  { pct:65, text:'WARMING ASSA SCORER' },
  { pct:78, text:'CONNECTING RAG PIPELINE' },
  { pct:88, text:'SYNCING KNOWLEDGE BASE' },
  { pct:95, text:'FINALIZING ARENA CONFIG' },
  { pct:100,text:'ARENA READY' },
];

const AGENTS = [
  { label:'ARGUMENT ENGINE',  activateAt:1, color:'#4FC3F7' },
  { label:'FACT VALIDATOR',   activateAt:2, color:'#C89B3C' },
  { label:'FALLACY DETECTOR', activateAt:3, color:'#FF4655' },
  { label:'ASSA SCORER',      activateAt:4, color:'#A78BFA' },
];
// ────────────────────────────────────────────────────────────────────────────

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=Share+Tech+Mono&display=swap');

  :root {
    --bg:      #0a0c10;
    --surface: #0f1318;
    --valo:    #FF4655;
    --gold:    #C89B3C;
    --gold2:   #e8b84b;
    --ow:      #4FC3F7;
    --purple:  #A78BFA;
    --lime:    #39FF14;
    --text:    #E8E8E0;
    --text2:   #8A9BB0;
    --text3:   #3D5068;
    --font-display: 'Barlow Condensed', sans-serif;
    --font-mono:    'Share Tech Mono', monospace;
    --scan-color:   rgba(200,155,60,0.025);
  }

  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }

  .ls-scanlines::after {
    content:''; position:fixed; inset:0; pointer-events:none; z-index:10;
    background: repeating-linear-gradient(0deg, transparent, transparent 2px, var(--scan-color) 2px, var(--scan-color) 4px);
  }

  @keyframes ls-spin           { to{transform:rotate(360deg)} }
  @keyframes ls-counterSpin    { to{transform:rotate(-360deg)} }
  @keyframes ls-shimmer        { 0%{background-position:-300% center} 100%{background-position:300% center} }
  @keyframes ls-blink          { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes ls-ringExpand     { 0%{transform:scale(1);opacity:0.5} 100%{transform:scale(2.8);opacity:0} }
  @keyframes ls-dataScroll     { 0%{transform:translateY(0)} 100%{transform:translateY(-50%)} }
  @keyframes ls-orbFloat       { 0%,100%{transform:translate(0,0)} 50%{transform:translate(20px,-20px)} }
  @keyframes ls-zoomIn         { from{transform:scale(0.85);opacity:0} to{transform:scale(1);opacity:1} }
  @keyframes ls-slideUp        { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes ls-pulseGold      { 0%,100%{opacity:0.7} 50%{opacity:1} }
  @keyframes ls-glitch         {
    0%{clip-path:inset(0 0 100% 0)} 10%{clip-path:inset(20% 0 70% 0)} 20%{clip-path:inset(50% 0 30% 0)}
    30%{clip-path:inset(80% 0 5% 0)} 40%{clip-path:inset(0 0 100% 0)} 100%{clip-path:inset(0 0 100% 0)}
  }
  @keyframes ls-scanBeam      { 0%{top:-4px;opacity:0.9} 100%{top:100%;opacity:0} }
  @keyframes ls-segFlash      { 0%,100%{opacity:0.15} 50%{opacity:1} }

  .ls-logo-text {
    background: linear-gradient(135deg, #C89B3C, #e8b84b, #C89B3C);
    background-size: 200% auto;
    -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: ls-shimmer 2.5s linear infinite;
  }
`;

function injectStyles() {
  if (typeof document !== 'undefined' && !document.getElementById('ls-styles')) {
    const el = document.createElement('style');
    el.id = 'ls-styles';
    el.textContent = styles;
    document.head.appendChild(el);
  }
}

// ── Hex background ────────────────────────────────────────────────────────────
function HexGrid() {
  const hp = (cx,cy,r) => Array.from({length:6},(_,k)=>{const a=(k*60-90)*Math.PI/180;return `${cx+r*Math.cos(a)},${cy+r*Math.sin(a)}`;}).join(' ');
  return (
    <svg style={{position:'fixed',inset:0,width:'100%',height:'100%',pointerEvents:'none',zIndex:0,opacity:0.25}} preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="ls-hex" x="0" y="0" width="80" height="92" patternUnits="userSpaceOnUse">
          <polygon points={hp(40,46,36)} fill="none" stroke="rgba(200,155,60,0.1)" strokeWidth="1"/>
        </pattern>
        <radialGradient id="ls-fade" cx="50%" cy="50%" r="50%">
          <stop offset="20%" stopColor="transparent"/>
          <stop offset="100%" stopColor="#0a0c10"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#ls-hex)"/>
      <rect width="100%" height="100%" fill="url(#ls-fade)"/>
    </svg>
  );
}

// ── Floating data columns ─────────────────────────────────────────────────────
function DataColumns() {
  const cols = [
    { x:'8%',  color:'rgba(200,155,60,0.15)',  delay:'0s' },
    { x:'92%', color:'rgba(79,195,247,0.12)', delay:'3s' },
    { x:'50%', color:'rgba(255,70,85,0.08)',  delay:'6s' },
  ];
  return (
    <>
      {cols.map((c,i)=>(
        <div key={i} style={{position:'fixed',left:c.x,top:0,width:80,height:'100vh',overflow:'hidden',pointerEvents:'none',zIndex:0}}>
          <div style={{animation:`ls-dataScroll ${10+i*3}s ${c.delay} linear infinite`,display:'flex',flexDirection:'column',gap:8,padding:4}}>
            {Array.from({length:40},(_,j)=>(
              <div key={j} style={{fontFamily:'var(--font-mono)',fontSize:7,color:c.color,whiteSpace:'nowrap',letterSpacing:'0.04em'}}>
                {Math.random().toString(16).slice(2,8).toUpperCase()}
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

// ── Central logo ring ─────────────────────────────────────────────────────────
function LogoRing({ glitch }) {
  const hp = (cx,cy,r) => Array.from({length:6},(_,k)=>{const a=(k*60-90)*Math.PI/180;return `${cx+r*Math.cos(a)},${cy+r*Math.sin(a)}`;}).join(' ');

  return (
    <div style={{position:'relative',width:240,height:240,animation:'ls-zoomIn 0.7s ease both'}}>

      {/* Outer rings */}
      <svg width="240" height="240" style={{position:'absolute',inset:0,animation:'ls-spin 14s linear infinite'}}>
        <circle cx="120" cy="120" r="115" fill="none" stroke="rgba(200,155,60,0.2)" strokeWidth="1" strokeDasharray="6 12"/>
        <circle cx="120" cy="120" r="115" fill="none" stroke="var(--gold)" strokeWidth="1.5"
          strokeDasharray="40 340" strokeLinecap="round" opacity="0.8"/>
      </svg>
      <svg width="200" height="200" style={{position:'absolute',top:20,left:20,animation:'ls-counterSpin 9s linear infinite'}}>
        <circle cx="100" cy="100" r="95" fill="none" stroke="rgba(255,70,85,0.2)" strokeWidth="1" strokeDasharray="8 14"/>
        <circle cx="100" cy="100" r="95" fill="none" stroke="var(--valo)" strokeWidth="1.5"
          strokeDasharray="25 275" strokeLinecap="round" opacity="0.6"/>
      </svg>

      {/* Ping rings */}
      {[0, 0.8, 1.6].map((d,i) => (
        <div key={i} style={{
          position:'absolute', inset:-16, borderRadius:'50%',
          border:'1px solid rgba(200,155,60,0.4)',
          animation:`ls-ringExpand 2.8s ${d}s ease-out infinite`,
        }}/>
      ))}

      {/* Core hex */}
      <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)'}}>
        <svg width="110" height="110" viewBox="0 0 110 110">
          <polygon points={hp(55,55,50)} fill="rgba(200,155,60,0.08)" stroke="var(--gold)" strokeWidth="1.5"/>
          <polygon points={hp(55,55,32)} fill="rgba(200,155,60,0.05)" stroke="rgba(200,155,60,0.3)" strokeWidth="1"/>
          {/* Scan beam */}
          <line x1="55" y1="5" x2="55" y2="105" stroke="rgba(200,155,60,0.15)" strokeWidth="1" strokeDasharray="3 6"/>
          <line x1="5" y1="55" x2="105" y2="55" stroke="rgba(200,155,60,0.15)" strokeWidth="1" strokeDasharray="3 6"/>
        </svg>

        {/* Glitch text layers */}
        <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:0}}>
          {glitch && (
            <>
              <div style={{position:'absolute',fontFamily:'var(--font-display)',fontSize:32,fontWeight:900,color:'var(--valo)',
                transform:`translateX(${Math.random()*6-3}px)`,opacity:0.7,letterSpacing:'0.1em'}}>DA</div>
              <div style={{position:'absolute',fontFamily:'var(--font-display)',fontSize:32,fontWeight:900,color:'var(--ow)',
                transform:`translateX(${Math.random()*-6+3}px)`,opacity:0.5,letterSpacing:'0.1em'}}>DA</div>
            </>
          )}
          <span className="ls-logo-text" style={{fontFamily:'var(--font-display)',fontSize:34,fontWeight:900,letterSpacing:'0.12em',lineHeight:1}}>DA</span>
        </div>
      </div>

      {/* Corner tick marks */}
      {[[110,50,-70,0],[170,110,110,0],[110,170,-70,180],[50,110,-110,0]].map(([x,y,tx,rot],i)=>(
        <div key={i} style={{position:'absolute',left:x,top:y,width:12,height:12,
          borderTop:'2px solid var(--gold)',borderLeft:'2px solid var(--gold)',
          transform:`translate(${tx}%,-50%) rotate(${rot}deg)`,opacity:0.7}}/>
      ))}
    </div>
  );
}

// ── Progress section ──────────────────────────────────────────────────────────
function ProgressSection({ progress, statusText, agentReady }) {
  const segments = LOAD_STEPS.length;

  return (
    <div style={{width:'min(560px,88vw)',zIndex:1,animation:'ls-slideUp 0.6s 0.3s ease both',opacity:0,animationFillMode:'both'}}>

      {/* Status row */}
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
        <div style={{display:'flex',alignItems:'center',gap:8}}>
          <div style={{width:6,height:6,borderRadius:'50%',background:'var(--lime)',boxShadow:'0 0 8px var(--lime)',animation:'ls-blink 0.75s infinite'}}/>
          <span style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--text2)',letterSpacing:'0.12em'}}>
            {statusText}<span style={{animation:'ls-blink 0.75s infinite',marginLeft:6,color:'var(--gold)'}}>█</span>
          </span>
        </div>
        <div style={{fontFamily:'var(--font-display)',fontSize:24,fontWeight:900,color:'var(--gold)',letterSpacing:'0.05em',
          filter:'drop-shadow(0 0 8px rgba(200,155,60,0.6))'}}>
          {progress.toString().padStart(3,'0')}<span style={{fontSize:12,color:'var(--text3)'}}>%</span>
        </div>
      </div>

      {/* Main bar */}
      <div style={{position:'relative',height:6,background:'rgba(200,155,60,0.08)',border:'1px solid rgba(200,155,60,0.15)',overflow:'hidden'}}>
        {/* Corner ticks */}
        <div style={{position:'absolute',top:-1,left:-1,width:6,height:6,borderTop:'1px solid var(--gold)',borderLeft:'1px solid var(--gold)'}}/>
        <div style={{position:'absolute',bottom:-1,right:-1,width:6,height:6,borderBottom:'1px solid var(--gold)',borderRight:'1px solid var(--gold)'}}/>
        <div style={{height:'100%',width:`${progress}%`,
          background:'linear-gradient(90deg,var(--gold2),var(--gold),#fff5d6)',
          backgroundSize:'200% auto', animation:'ls-shimmer 1.5s linear infinite',
          boxShadow:'0 0 14px var(--gold2)',
          transition:'width 0.5s cubic-bezier(0.4,0,0.2,1)'}}/>
        {/* Scanning line on bar */}
        <div style={{position:'absolute',top:0,bottom:0,width:2,
          left:`${progress}%`,
          background:'rgba(255,255,255,0.8)',
          boxShadow:'0 0 8px rgba(255,255,255,0.8)',
          transition:'left 0.5s cubic-bezier(0.4,0,0.2,1)'}}/>
      </div>

      {/* Segment markers */}
      <div style={{display:'flex',justifyContent:'space-between',marginTop:6}}>
        {LOAD_STEPS.map((s,i) => (
          <div key={i} style={{
            width:4, height:4,
            background:s.pct<=progress?'var(--gold)':'rgba(200,155,60,0.2)',
            boxShadow:s.pct<=progress?'0 0 6px var(--gold)':'none',
            transition:'all 0.4s',
            clipPath:'polygon(50% 0%,100% 50%,50% 100%,0% 50%)',
          }}/>
        ))}
      </div>

      {/* Agent status grid */}
      <div style={{marginTop:36,padding:'20px 24px',background:'rgba(15,19,24,0.95)',
        border:'1px solid rgba(200,155,60,0.1)',position:'relative',
        clipPath:'polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px))'}}>

        <div style={{fontFamily:'var(--font-mono)',fontSize:8,color:'var(--text3)',letterSpacing:'0.3em',marginBottom:14}}>
          NEURAL AGENT STATUS
        </div>

        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px 30px'}}>
          {AGENTS.map((ag,idx)=>(
            <div key={ag.label} style={{display:'flex',alignItems:'center',gap:10,padding:'6px 0',
              borderBottom:'1px solid rgba(200,155,60,0.05)'}}>

              {/* Status dot */}
              <div style={{position:'relative',flexShrink:0}}>
                <div style={{width:8,height:8,borderRadius:'50%',
                  background:agentReady[idx]?ag.color:'rgba(61,80,104,0.5)',
                  boxShadow:agentReady[idx]?`0 0 12px ${ag.color}`:'none',
                  transition:'all 0.6s'}}/>
                {agentReady[idx] && (
                  <div style={{position:'absolute',inset:-4,borderRadius:'50%',border:`1px solid ${ag.color}`,
                    animation:'ls-ringExpand 1.5s ease-out infinite',opacity:0.6}}/>
                )}
              </div>

              {/* Label + bar */}
              <div style={{flex:1}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:3}}>
                  <span style={{fontFamily:'var(--font-mono)',fontSize:9,letterSpacing:'0.12em',
                    color:agentReady[idx]?ag.color:'var(--text3)',transition:'color 0.6s'}}>
                    {ag.label}
                  </span>
                  <span style={{fontFamily:'var(--font-mono)',fontSize:8,
                    color:agentReady[idx]?'var(--lime)':'var(--text3)',transition:'color 0.6s'}}>
                    {agentReady[idx]?'ONLINE':'STANDBY'}
                  </span>
                </div>
                {/* Mini progress bar per agent */}
                <div style={{height:2,background:'rgba(255,255,255,0.05)',overflow:'hidden'}}>
                  <div style={{height:'100%',
                    width:agentReady[idx]?'100%':'0%',
                    background:ag.color,
                    transition:'width 1s ease',
                    boxShadow:`0 0 6px ${ag.color}`}}/>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom corner accents */}
        <div style={{position:'absolute',bottom:0,left:0,width:12,height:12,borderBottom:'1px solid var(--gold)',borderLeft:'1px solid var(--gold)'}}/>
        <div style={{position:'absolute',bottom:0,right:0,width:12,height:12,borderBottom:'1px solid var(--gold)',borderRight:'1px solid var(--gold)'}}/>
      </div>

      {/* XP preview */}
      <div style={{marginTop:16,display:'flex',justifyContent:'center',gap:24}}>
        {[['SESSION','#--','var(--text3)'],['RANK','CHALLENGER','var(--gold)'],['MATCH TYPE','UNRANKED','var(--valo)']].map(([l,v,c])=>(
          <div key={l} style={{textAlign:'center'}}>
            <div style={{fontFamily:'var(--font-mono)',fontSize:7,color:'var(--text3)',letterSpacing:'0.18em'}}>{l}</div>
            <div style={{fontFamily:'var(--font-display)',fontSize:10,fontWeight:700,color:c,letterSpacing:'0.12em',marginTop:2}}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main ─────────────────────────────────────────────────────────────────────
export default function LoadingScreen({ onDone }) {
  injectStyles();

  const [progress,   setProgress]   = useState(0);
  const [statusText, setStatusText] = useState(LOAD_STEPS[0].text);
  const [agentReady, setAgentReady] = useState([false,false,false,false]);
  const [glitch,     setGlitch]     = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < LOAD_STEPS.length) {
        const step = LOAD_STEPS[i];
        setProgress(step.pct);
        setStatusText(step.text);
        setAgentReady(prev => {
          const next = [...prev];
          AGENTS.forEach((ag, idx) => { if (i >= ag.activateAt) next[idx] = true; });
          return next;
        });
        if (Math.random() > 0.6) {
          setGlitch(true);
          setTimeout(() => setGlitch(false), 120);
        }
        i++;
      } else {
        clearInterval(interval);
        setTimeout(onDone, 700);
      }
    }, 500);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <div className="ls-scanlines" style={{
      minHeight:'100vh', background:'var(--bg)',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      position:'relative', overflow:'hidden', gap:48,
    }}>
      <HexGrid />
      <DataColumns />

      {/* Ambient glow orbs */}
      <div style={{position:'fixed',top:'-30%',left:'-15%',width:700,height:700,borderRadius:'50%',
        background:'radial-gradient(circle,rgba(200,155,60,0.05) 0%,transparent 70%)',
        pointerEvents:'none',animation:'ls-orbFloat 14s ease-in-out infinite'}}/>
      <div style={{position:'fixed',bottom:'-25%',right:'-10%',width:600,height:600,borderRadius:'50%',
        background:'radial-gradient(circle,rgba(255,70,85,0.04) 0%,transparent 70%)',
        pointerEvents:'none',animation:'ls-orbFloat 18s ease-in-out infinite reverse'}}/>

      {/* Corner brackets */}
      {[
        {top:16,left:16,borderTop:'1px solid rgba(200,155,60,0.4)',borderLeft:'1px solid rgba(200,155,60,0.4)'},
        {top:16,right:16,borderTop:'1px solid rgba(200,155,60,0.4)',borderRight:'1px solid rgba(200,155,60,0.4)'},
        {bottom:16,left:16,borderBottom:'1px solid rgba(200,155,60,0.4)',borderLeft:'1px solid rgba(200,155,60,0.4)'},
        {bottom:16,right:16,borderBottom:'1px solid rgba(200,155,60,0.4)',borderRight:'1px solid rgba(200,155,60,0.4)'},
      ].map((s,i)=>(
        <div key={i} style={{position:'fixed',width:48,height:48,...s}}/>
      ))}

      {/* Scan beam */}
      <div style={{position:'fixed',left:0,right:0,height:1,
        background:'linear-gradient(90deg,transparent,rgba(200,155,60,0.3),transparent)',
        animation:'ls-scanBeam 4s ease-in-out infinite',zIndex:5,pointerEvents:'none',top:0}}/>

      {/* Logo ring */}
      <LogoRing glitch={glitch} />

      {/* Title */}
      <div style={{textAlign:'center',zIndex:1,animation:'ls-slideUp 0.6s 0.1s ease both',opacity:0,animationFillMode:'both',marginTop:-16}}>
        <div style={{display:'flex',alignItems:'baseline',justifyContent:'center',gap:16}}>
          <h1 className="ls-logo-text" style={{fontFamily:'var(--font-display)',
            fontSize:'clamp(40px,6vw,72px)',fontWeight:900,letterSpacing:'0.32em',lineHeight:1}}>
            DEBATE
          </h1>
          <h1 style={{fontFamily:'var(--font-display)',
            fontSize:'clamp(40px,6vw,72px)',fontWeight:900,letterSpacing:'0.44em',
            color:'var(--valo)',textShadow:'0 0 30px rgba(255,70,85,0.6)',lineHeight:1,
            filter:glitch?'hue-rotate(90deg) brightness(2)':'none',transition:'filter 0.05s'}}>
            ARENA
          </h1>
        </div>
        <div style={{fontFamily:'var(--font-mono)',fontSize:9,letterSpacing:'0.5em',
          color:'var(--text3)',marginTop:12,textTransform:'uppercase'}}>
          Multi-Agent · Argumentation · Training · System
        </div>
        {/* Version badge */}
        <div style={{display:'inline-flex',alignItems:'center',gap:6,marginTop:10,padding:'3px 12px',
          border:'1px solid rgba(200,155,60,0.2)',background:'rgba(200,155,60,0.05)'}}>
          <div style={{width:4,height:4,background:'var(--lime)',borderRadius:'50%',boxShadow:'0 0 6px var(--lime)'}}/>
          <span style={{fontFamily:'var(--font-mono)',fontSize:7,color:'var(--text3)',letterSpacing:'0.2em'}}>v2.4.1-STABLE</span>
        </div>
      </div>

      {/* Progress */}
      <ProgressSection progress={progress} statusText={statusText} agentReady={agentReady} />
    </div>
  );
}
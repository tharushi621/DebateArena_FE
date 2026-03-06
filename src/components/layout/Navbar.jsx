const NAV_ITEMS = ['ARENA','DASHBOARD','LEADERBOARD','DOCS'];

export default function Navbar({ activeItem='ARENA', onNavigate }) {
  return (
    <nav style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'18px 40px', borderBottom:'1px solid var(--border)', background:'rgba(2,4,8,0.88)', backdropFilter:'blur(12px)', position:'sticky', top:0, zIndex:100, animation:'slideInUp 0.5s ease both' }}>

      {/* Brand */}
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <svg width="36" height="36" viewBox="0 0 100 100">
          <polygon points="50,4 96,28 96,72 50,96 4,72 4,28" fill="rgba(0,212,255,0.1)" stroke="var(--electric)" strokeWidth="2" style={{ animation:'pulseGlow 2.5s ease-in-out infinite' }} />
          <text x="50" y="66" textAnchor="middle" fill="var(--electric)" style={{ fontFamily:'Orbitron', fontSize:48, fontWeight:900 }}>D</text>
        </svg>
        <div>
          <div style={{ fontFamily:'var(--font-display)', fontSize:14, fontWeight:800, letterSpacing:'0.22em', color:'var(--electric)', lineHeight:1 }}>DEBATE ARENA</div>
          <div style={{ fontFamily:'var(--font-mono)', fontSize:8, color:'var(--text3)', letterSpacing:'0.2em' }}>GATF v2.4 · ONLINE</div>
        </div>
      </div>

      {/* Links */}
      <div style={{ display:'flex', gap:2 }}>
        {NAV_ITEMS.map(name => {
          const active = name === activeItem;
          return (
            <button key={name} onClick={() => onNavigate?.(name)} style={{ fontFamily:'var(--font-body)', fontSize:12, fontWeight:600, letterSpacing:'0.18em', padding:'8px 16px', background:'transparent', border:'none', cursor:'pointer', color: active ? 'var(--electric)' : 'var(--text3)', borderBottom:`2px solid ${active ? 'var(--electric)' : 'transparent'}`, transition:'color 0.2s' }}
              onMouseEnter={e => e.target.style.color='var(--electric)'}
              onMouseLeave={e => { if (!active) e.target.style.color='var(--text3)'; }}
            >{name}</button>
          );
        })}
      </div>

      {/* Status */}
      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
        <div style={{ width:7, height:7, borderRadius:'50%', background:'var(--lime)', boxShadow:'0 0 8px var(--lime)', animation:'blink 2.5s infinite' }} />
        <span style={{ fontFamily:'var(--font-mono)', fontSize:9, color:'var(--lime)', letterSpacing:'0.12em' }}>4 AGENTS ACTIVE</span>
      </div>
    </nav>
  );
}
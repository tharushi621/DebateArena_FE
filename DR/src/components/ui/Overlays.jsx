export function BadgePopup({ badge }) {
  if (!badge) return null;
  return (
    <div style={{ position:'fixed', top:76, right:22, zIndex:300, padding:'16px 20px', display:'flex', gap:12, alignItems:'center', background:'rgba(4,8,18,0.98)', border:'2px solid var(--electric)', boxShadow:'0 0 40px rgba(0,212,255,0.35), 0 0 80px rgba(0,212,255,0.15)', animation:'badgePop 0.5s cubic-bezier(0.34,1.56,0.64,1) both', maxWidth:260 }}>
      <span style={{ fontSize:28 }}>{badge.icon}</span>
      <div>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:8, letterSpacing:'0.2em', color:'var(--electric)', marginBottom:3 }}>⚡ BADGE UNLOCKED</div>
        <div style={{ fontFamily:'var(--font-display)', fontSize:12, fontWeight:800, color:'var(--text)', marginBottom:2 }}>{badge.label}</div>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:9, color:'var(--lime)' }}>+{badge.xp} XP AWARDED</div>
      </div>
    </div>
  );
}

export function ComboNotification({ show, count }) {
  if (!show) return null;
  return (
    <div style={{ position:'fixed', top:'28%', left:'50%', zIndex:400, pointerEvents:'none', animation:'comboSlam 0.4s ease both' }}>
      <div style={{ fontFamily:'var(--font-display)', fontSize:44, fontWeight:900, color:'var(--lime)', textShadow:'0 0 30px var(--lime), 0 0 60px rgba(57,255,20,0.4)', letterSpacing:'0.08em', whiteSpace:'nowrap' }}>
        COMBO x{count}!
      </div>
    </div>
  );
}
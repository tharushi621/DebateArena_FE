import { getHpColor } from '../../utils/helpers';

export default function HealthBar({ hp, label, flipped=false }) {
  const color = getHpColor(hp);
  const pct   = Math.max(0, Math.min(100, hp));
  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', flexDirection: flipped ? 'row-reverse' : 'row', marginBottom:5 }}>
        <span style={{ fontFamily:'var(--font-display)', fontSize:9, fontWeight:700, color: flipped ? 'var(--plasma)' : 'var(--electric)', letterSpacing:'0.14em' }}>{label}</span>
        <span style={{ fontFamily:'var(--font-mono)', fontSize:9, color }}>{pct.toFixed(0)} HP</span>
      </div>
      <div style={{ height:8, background: flipped ? 'rgba(255,45,120,0.07)' : 'rgba(0,212,255,0.07)', border:`1px solid ${flipped ? 'rgba(255,45,120,0.12)' : 'rgba(0,212,255,0.12)'}`, overflow:'hidden', transform: flipped ? 'scaleX(-1)' : 'none' }}>
        <div style={{ height:'100%', width:`${pct}%`, background: flipped ? 'linear-gradient(90deg,rgba(255,45,120,0.6),var(--plasma))' : `linear-gradient(90deg,${color}77,${color})`, boxShadow:`0 0 10px ${color}55`, transition:'width 0.9s cubic-bezier(0.4,0,0.2,1), background 0.5s', position:'relative' }}>
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent)', backgroundSize:'200% auto', animation:'shimmer 2s linear infinite' }} />
        </div>
      </div>
    </div>
  );
}
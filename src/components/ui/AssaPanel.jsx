import { computeAssaTotal } from '../../utils/helpers';

const DIMS = [
  { key:'T', label:'STRUCTURE (T)', color:'var(--electric)',  val:(a) => a.T },
  { key:'F', label:'LOGIC (F)',     color:'var(--electric3)', val:(a) => 1-a.F },
  { key:'E', label:'EVIDENCE (E)',  color:'var(--amber)',      val:(a) => a.E },
  { key:'C', label:'COHERENCE (C)', color:'var(--lime)',       val:(a) => a.C },
];

export default function AssaPanel({ assa }) {
  const total = computeAssaTotal(assa);
  const color = total >= 7 ? 'var(--lime)' : total >= 5 ? 'var(--amber)' : 'var(--plasma)';

  return (
    <div>
      {/* Big score */}
      <div style={{ textAlign:'center', padding:'16px 12px', border:'1px solid var(--border)', background:'rgba(0,212,255,0.02)', marginBottom:16, position:'relative', overflow:'hidden' }}>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:8, color:'var(--text3)', letterSpacing:'0.22em', marginBottom:6 }}>ASSA SCORE</div>
        <div style={{ fontFamily:'var(--font-display)', fontSize:38, fontWeight:900, lineHeight:1, color, textShadow:`0 0 24px ${color}` }}>{total.toFixed(1)}</div>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:8, color:'var(--text3)', marginTop:4 }}>/ 10.0</div>
        <div style={{ position:'absolute', inset:0, border:'1px solid rgba(0,212,255,0.2)', animation:'ringExpand 2.5s ease-out infinite' }} />
      </div>

      {/* Breakdown */}
      <div style={{ fontFamily:'var(--font-mono)', fontSize:8, color:'var(--text3)', letterSpacing:'0.22em', marginBottom:10 }}>BREAKDOWN</div>
      {DIMS.map(d => {
        const v = d.val(assa);
        return (
          <div key={d.key} style={{ marginBottom:9 }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:3 }}>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:8, color:'var(--text3)', letterSpacing:'0.08em' }}>{d.label}</span>
              <span style={{ fontFamily:'var(--font-display)', fontSize:8, fontWeight:700, color:d.color }}>{(v*10).toFixed(1)}</span>
            </div>
            <div style={{ height:4, background:'var(--surface3)' }}>
              <div style={{ height:'100%', width:`${v*100}%`, background:d.color, boxShadow:`0 0 6px ${d.color}`, transition:'width 0.9s cubic-bezier(0.4,0,0.2,1)' }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
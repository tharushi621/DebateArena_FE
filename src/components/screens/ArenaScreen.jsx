import HexBackground from '../ui/HexBackground';
import HealthBar from '../ui/HealthBar';
import AssaPanel from '../ui/AssaPanel';
import ChatBubble from '../ui/ChatBubble';
import { BadgePopup, ComboNotification } from '../ui/Overlays';
import { useDebateSession } from '../../hooks';
import { FSM_STATES, MOCK_FACT_CHECKS, BADGES } from '../../utils/constants';
import { xpProgress, getLevel } from '../../utils/helpers';

export default function ArenaScreen({ config }) {
  const { messages, input, loading, userHp, aiHp, xp, turnCount, fsmState, assa, lastScore, badgePopup, comboCount, showCombo, hpFlash, earnedBadges, chatRef, setInput, submitArgument, feedback } = useDebateSession(config);
  const fsmIdx = FSM_STATES.indexOf(fsmState);
  const level  = getLevel(xp);
  const xpPct  = xpProgress(xp);

  return (
    <div style={{ height:'100vh', background:'var(--bg)', display:'flex', flexDirection:'column', overflow:'hidden', position:'relative' }}>
      <HexBackground />

      {/* TOP BAR */}
      <div style={{ height:54, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 22px', background:'rgba(2,4,8,0.96)', borderBottom:'1px solid var(--border)', backdropFilter:'blur(10px)', flexShrink:0, zIndex:60 }}>
        <div style={{ display:'flex', alignItems:'center', gap:16 }}>
          <span style={{ fontFamily:'var(--font-display)', fontSize:12, fontWeight:800, letterSpacing:'0.22em', color:'var(--electric)' }}>DEBATE ARENA</span>
          <div style={{ width:1, height:22, background:'var(--border)' }} />
          {/* FSM stepper */}
          <div style={{ display:'flex', alignItems:'center', gap:3 }}>
            {FSM_STATES.map((s,i) => (
              <div key={s} style={{ display:'flex', alignItems:'center', gap:3 }}>
                <div style={{ fontFamily:'var(--font-mono)', fontSize:8, letterSpacing:'0.08em', padding:'3px 7px', border:`1px solid ${s===fsmState?'var(--electric)':i<fsmIdx?'rgba(0,212,255,0.3)':'var(--border)'}`, color:s===fsmState?'var(--electric)':'var(--text3)', background:s===fsmState?'rgba(0,212,255,0.1)':'transparent', boxShadow:s===fsmState?'0 0 10px rgba(0,212,255,0.25)':'none', transition:'all 0.4s' }}>{s}</div>
                {i<FSM_STATES.length-1 && <div style={{ width:10, height:1, background:i<fsmIdx?'var(--electric2)':'var(--border)' }} />}
              </div>
            ))}
          </div>
        </div>
        <div style={{ position:'absolute', left:'50%', transform:'translateX(-50%)', textAlign:'center' }}>
          <div style={{ fontFamily:'var(--font-mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.08em', maxWidth:340, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>"{config.topic}"</div>
          <div style={{ fontFamily:'var(--font-display)', fontSize:8, color:'var(--electric)', letterSpacing:'0.2em', marginTop:3 }}>TURN {turnCount+1} / 10</div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:14 }}>
          <div>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.1em', marginBottom:4 }}>LV.{level} · {xp} XP</div>
            <div style={{ width:88, height:3, background:'var(--surface3)' }}>
              <div style={{ height:'100%', width:`${xpPct}%`, background:'linear-gradient(90deg,var(--electric2),var(--electric))', boxShadow:'0 0 6px var(--electric)', transition:'width 0.5s' }} />
            </div>
          </div>
          <button className="btn-ghost">FORFEIT</button>
        </div>
      </div>

      {/* HP BARS */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 52px 1fr', gap:10, padding:'9px 22px', background:'rgba(4,8,16,0.97)', borderBottom:'1px solid var(--border)', flexShrink:0, zIndex:50, alignItems:'center', animation:hpFlash?'warningFlash 0.3s ease 2':'none' }}>
        <HealthBar hp={userHp} label={`YOU · ${config.side.toUpperCase()}`} />
        <div style={{ textAlign:'center', fontFamily:'var(--font-display)', fontSize:15, fontWeight:900, background:'linear-gradient(135deg,var(--electric),var(--plasma))', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>VS</div>
        <HealthBar hp={aiHp} label={`GATF AI · ${config.side==='proposition'?'OPPOSITION':'PROP'}`} flipped />
      </div>

      {/* MAIN LAYOUT */}
      <div style={{ flex:1, display:'grid', gridTemplateColumns:'1fr 272px', overflow:'hidden', zIndex:1 }}>

        {/* CHAT */}
        <div style={{ display:'flex', flexDirection:'column', borderRight:'1px solid var(--border)', overflow:'hidden' }}>
          <div ref={chatRef} style={{ flex:1, overflowY:'auto', padding:'18px 22px', display:'flex', flexDirection:'column', gap:14 }}>
            {messages.map((msg,i) => <ChatBubble key={i} message={msg} />)}
            {loading && (
              <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-start', gap:5, animation:'slideInUp 0.3s ease' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ fontFamily:'var(--font-display)', fontSize:8, color:'var(--plasma)', letterSpacing:'0.18em' }}>GATF AI</span>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:8, color:'var(--text3)', animation:'blink 0.75s infinite' }}>FORMULATING REBUTTAL</span>
                </div>
                <div style={{ padding:'12px 18px', border:'1px solid rgba(255,45,120,0.18)', borderLeft:'3px solid var(--plasma)', background:'rgba(255,45,120,0.04)', display:'flex', gap:5, alignItems:'center' }}>
                  {[0,1,2].map(j => <div key={j} style={{ width:6, height:6, borderRadius:'50%', background:'var(--plasma)', boxShadow:'0 0 6px var(--plasma)', animation:`blink 1s ${j*0.22}s ease infinite` }} />)}
                </div>
              </div>
            )}
          </div>
          <div style={{ padding:'14px 22px', borderTop:'1px solid var(--border)', background:'rgba(4,8,16,0.97)', flexShrink:0 }}>
            <textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&e.ctrlKey)submitArgument();}} disabled={loading} placeholder="Present your argument — cite evidence, establish warrants, acknowledge counter-positions..." rows={3} className="debate-input" />
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:9 }}>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.1em' }}>CTRL+ENTER · {input.length} CHARS</span>
              <button className="btn-argue" onClick={submitArgument} disabled={!input.trim()||loading}>▶ ARGUE</button>
            </div>
          </div>
        </div>

        {/* ANALYSIS PANEL */}
        <div style={{ background:'rgba(6,10,20,0.98)', display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ padding:'11px 15px', borderBottom:'1px solid var(--border)', flexShrink:0 }}>
            <span style={{ fontFamily:'var(--font-display)', fontSize:9, letterSpacing:'0.26em', color:'var(--text2)' }}>LIVE ANALYSIS</span>
          </div>
          <div style={{ flex:1, overflowY:'auto', padding:'14px' }}>
            <AssaPanel assa={assa} />
            <Divider />

            {/* Coach */}
            <SectionLabel>COACH INTEL</SectionLabel>
            <div style={{ padding:'11px 12px', border:'1px solid rgba(0,212,255,0.14)', borderLeft:'3px solid var(--electric)', background:'rgba(0,212,255,0.02)', fontFamily:'var(--font-body)', fontSize:12, lineHeight:1.6, color:'var(--text2)', fontStyle:'italic', marginBottom:8 }}>{feedback}</div>
            {lastScore && (
              <div style={{ display:'flex', gap:6, marginBottom:14 }}>
                <Tag color="var(--lime)" bg="rgba(57,255,20,0.07)" bd="rgba(57,255,20,0.35)">+{50+Math.round(lastScore*9)} XP</Tag>
                <Tag color="var(--plasma)" bg="rgba(255,45,120,0.07)" bd="rgba(255,45,120,0.35)">-{Math.max(0,10-lastScore).toFixed(1)} HP</Tag>
              </div>
            )}

            <Divider />

            {/* Fact check */}
            <SectionLabel>FACT CHECK · RAG</SectionLabel>
            <div style={{ marginBottom:14 }}>
              {MOCK_FACT_CHECKS.map((f,i) => (
                <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'6px 9px', marginBottom:3, background:'var(--surface3)', border:'1px solid var(--border)' }}>
                  <span style={{ fontFamily:'var(--font-body)', fontSize:11, color:'var(--text2)', flex:1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', marginRight:6 }}>{f.claim}</span>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:7, color:f.ok?'var(--lime)':'var(--amber)', letterSpacing:'0.06em', flexShrink:0 }}>{f.verdict}</span>
                </div>
              ))}
            </div>

            <Divider />

            {/* Badges */}
            <SectionLabel>BADGES</SectionLabel>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:6 }}>
              {BADGES.map(b => {
                const earned = earnedBadges.includes(b.id);
                return (
                  <div key={b.id} style={{ padding:'9px 5px', border:`1px solid ${earned?'var(--electric)':'var(--border)'}`, background:earned?'rgba(0,212,255,0.07)':'transparent', opacity:earned?1:0.3, textAlign:'center', boxShadow:earned?'0 0 12px rgba(0,212,255,0.12)':'none', transition:'all 0.5s' }}>
                    <div style={{ fontSize:16, marginBottom:3 }}>{b.icon}</div>
                    <div style={{ fontFamily:'var(--font-display)', fontSize:7, letterSpacing:'0.08em', color:earned?'var(--electric)':'var(--text3)' }}>{b.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <BadgePopup badge={badgePopup} />
      <ComboNotification show={showCombo} count={comboCount+1} />
    </div>
  );
}

function Divider() {
  return <div style={{ height:1, background:'linear-gradient(90deg,transparent,var(--border2),transparent)', margin:'14px 0' }} />;
}
function SectionLabel({ children }) {
  return <div style={{ fontFamily:'var(--font-mono)', fontSize:8, color:'var(--text3)', letterSpacing:'0.22em', marginBottom:8 }}>{children}</div>;
}
function Tag({ children, color, bg, bd }) {
  return <span style={{ fontFamily:'var(--font-mono)', fontSize:8, padding:'2px 7px', border:`1px solid ${bd}`, color, background:bg }}>{children}</span>;
}
export default function ChatBubble({ message }) {
  const isUser = message.role === 'user';
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems: isUser ? 'flex-end' : 'flex-start', gap:5, animation:'slideInUp 0.35s ease both' }}>

      {/* Label row */}
      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
        {isUser ? (
          <>
            {message.assa != null && (
              <span style={{ fontFamily:'var(--font-mono)', fontSize:8, padding:'1px 7px', border:`1px solid ${message.assa>=7?'var(--lime)':message.assa>=5?'var(--amber)':'var(--plasma)'}55`, color:message.assa>=7?'var(--lime)':message.assa>=5?'var(--amber)':'var(--plasma)', background:`rgba(${message.assa>=7?'57,255,20':message.assa>=5?'255,170,0':'255,45,120'},0.07)` }}>ASSA {message.assa}</span>
            )}
            {message.analysing && (
              <span style={{ fontFamily:'var(--font-mono)', fontSize:8, color:'var(--text3)', animation:'blink 0.9s infinite' }}>ANALYSING...</span>
            )}
            <span style={{ fontFamily:'var(--font-display)', fontSize:8, color:'var(--electric)', letterSpacing:'0.18em' }}>YOU</span>
            <div style={{ width:18, height:18, border:'1px solid var(--electric)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:9 }}>🧑</div>
          </>
        ) : (
          <>
            <div style={{ width:18, height:18, border:'1px solid var(--plasma)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:9 }}>🤖</div>
            <span style={{ fontFamily:'var(--font-display)', fontSize:8, color:'var(--plasma)', letterSpacing:'0.18em' }}>GATF AI</span>
            <span style={{ fontFamily:'var(--font-mono)', fontSize:8, padding:'1px 5px', border:'1px solid rgba(255,45,120,0.28)', color:'rgba(255,107,157,0.8)' }}>{message.phase}</span>
          </>
        )}
      </div>

      {/* Bubble */}
      <div style={{
        maxWidth:'76%', padding:'12px 16px',
        fontFamily:'var(--font-body)', fontSize:15, fontWeight:400, lineHeight:1.62,
        ...(isUser ? {
          background:'linear-gradient(135deg,rgba(0,212,255,0.08),rgba(0,212,255,0.02))',
          border:'1px solid rgba(0,212,255,0.22)', borderRight:'3px solid var(--electric)',
        } : {
          background:'linear-gradient(135deg,rgba(255,45,120,0.08),rgba(255,45,120,0.02))',
          border:'1px solid rgba(255,45,120,0.18)', borderLeft:'3px solid var(--plasma)',
        }),
      }}>
        {message.text}
      </div>
    </div>
  );
}
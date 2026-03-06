export default function HexBackground() {
  return (
    <div style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:0, overflow:'hidden' }}>
      <svg width="100%" height="100%" style={{ position:'absolute', inset:0, opacity:0.055 }}>
        <defs>
          <pattern id="hexPat" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
            <polygon points="30,2 57,17 57,47 30,62 3,47 3,17" fill="none" stroke="#00d4ff" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hexPat)" />
      </svg>
      <div style={{ position:'absolute', top:'15%', left:'10%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(0,212,255,0.055) 0%, transparent 65%)', animation:'orbFloat 9s ease-in-out infinite' }} />
      <div style={{ position:'absolute', bottom:'15%', right:'8%', width:600, height:600, borderRadius:'50%', background:'radial-gradient(circle, rgba(255,45,120,0.045) 0%, transparent 65%)', animation:'orbFloat 13s ease-in-out infinite reverse' }} />
      <div style={{ position:'absolute', top:'55%', left:'45%', width:350, height:350, borderRadius:'50%', background:'radial-gradient(circle, rgba(57,255,20,0.03) 0%, transparent 65%)', animation:'orbFloat 10s ease-in-out infinite 3s' }} />
      <div style={{ position:'absolute', left:0, right:0, height:1, background:'linear-gradient(90deg, transparent 0%, rgba(0,212,255,0.5) 50%, transparent 100%)', animation:'scanDown 7s linear infinite' }} />
    </div>
  );
}
export default function Corners({ color='var(--electric)', size=50, opacity=0.45 }) {
  const b = { position:'absolute', width:size, height:size, opacity };
  return (
    <>
      <div style={{ ...b, top:0,    left:0,  borderTop:   `1px solid ${color}`, borderLeft:  `1px solid ${color}` }} />
      <div style={{ ...b, top:0,    right:0, borderTop:   `1px solid ${color}`, borderRight: `1px solid ${color}` }} />
      <div style={{ ...b, bottom:0, left:0,  borderBottom:`1px solid ${color}`, borderLeft:  `1px solid ${color}` }} />
      <div style={{ ...b, bottom:0, right:0, borderBottom:`1px solid ${color}`, borderRight: `1px solid ${color}` }} />
    </>
  );
}
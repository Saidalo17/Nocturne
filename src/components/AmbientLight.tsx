/** Тёплый свет зала: отсветы люстр и ламп, два медленных луча. */
export function AmbientLight() {
  return (
    <>
      <div className="glow glow-a" />
      <div className="glow glow-b" />
      <div className="glow glow-c" />
      <div className="beam beam-left" />
      <div className="beam beam-right" />
      <div className="lamp lamp-top" />
      <div className="lamp lamp-left" />
      <div className="lamp lamp-right" />
    </>
  );
}

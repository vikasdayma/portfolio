const ITEMS = [
  "REACT",
  "NEXT.JS",
  "TYPESCRIPT",
  "TAILWIND CSS",
  "FRAMER MOTION",
  "GSAP",
  "THREE.JS",
  "REACT THREE FIBER",
];
export default function Marquee() {
  return (
    <div className="marquee-wrap mt-4">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <span key={k}>
            {ITEMS.map((item) => (
              <span key={item}>
                <em>★</em>
                {item}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

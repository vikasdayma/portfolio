const ITEMS = ["REACT", "TYPESCRIPT", "THREE.JS", "GSAP", "SUPABASE", "TAILWIND CSS", "REACT THREE FIBER", "NEXT.JS"];

export default function Marquee() {
  return (
    <div className="marquee-wrap">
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

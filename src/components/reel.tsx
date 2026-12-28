import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { reel } from "@/data/profile";

export function Reel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % reel.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = reel[index];

  return (
    <section
      className="reel"
      aria-roledescription="carousel"
      aria-label="Work and interests"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="reel-stage">
        {reel.map((item, itemIndex) => (
          <figure key={item.src} className={itemIndex === index ? "is-on" : ""}>
            <img src={item.src} alt="" />
          </figure>
        ))}
        <figcaption className="reel-caption">
          <div className="frame">
            <p className="kicker">{slide.kicker}</p>
            <h2 className="display mt-2 text-4xl md:text-5xl">{slide.title}</h2>
          </div>
        </figcaption>
      </div>
      <div className="reel-controls frame">
        <button type="button" aria-label="Previous" onClick={() => setIndex((current) => (current - 1 + reel.length) % reel.length)}>
          <ChevronLeft size={18} aria-hidden />
        </button>
        <div className="reel-dots" role="tablist">
          {reel.map((item, itemIndex) => (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={itemIndex === index}
              aria-label={item.kicker}
              className={itemIndex === index ? "is-on" : ""}
              onClick={() => setIndex(itemIndex)}
            />
          ))}
        </div>
        <button type="button" aria-label="Next" onClick={() => setIndex((current) => (current + 1) % reel.length)}>
          <ChevronRight size={18} aria-hidden />
        </button>
      </div>
    </section>
  );
}

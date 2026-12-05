export default function GradientBars({ bars = 16 }) {
  return (
    <div className="gradient-bars-bg" aria-hidden="true">
      {Array.from({ length: bars }).map((_, idx) => {
        const delay = `${(idx * 0.22).toFixed(2)}s`;
        return (
          <div
            key={idx}
            className="gradient-bar"
            style={{ animationDelay: delay }}
          />
        );
      })}
    </div>
  );
}

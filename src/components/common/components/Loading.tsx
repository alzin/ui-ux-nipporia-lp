// Route loading state: three squares that fade in turn (opacity only, so calm mode
// keeps it; motion.css stops it in still mode and limits the loop in calm mode).
const Loading = () => {
  return (
    <section aria-busy="true" className="flex min-h-[calc(100svh-4rem)] w-full items-center justify-center bg-paper">
      <span aria-hidden="true" className="flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`np-loop inline-block h-3 w-3 ring-1 ring-ink ${i === 1 ? "bg-nano" : "bg-ink"}`}
            style={{ animation: `np-blink 1.2s ease-in-out ${i * 0.2}s infinite` }}
          />
        ))}
      </span>
    </section>
  );
};

export default Loading;

type Part = string | { lime: string };

// One large sentence whose words light up as it passes through the screen (CSS only, see .statement).
export default function Statement({ parts }: { parts: Part[] }) {
  let i = 0;
  return (
    <section className="statement py-24 sm:py-40">
      <div className="container-x">
        <p className="max-w-[1120px] font-heading text-[clamp(1.75rem,4.1vw,3.6rem)] font-semibold leading-[1.2] tracking-[-0.035em]">
          {parts.map((p) => {
            const lime = typeof p !== "string";
            return (lime ? p.lime : p).split(" ").map((w) => (
              <span key={i} className={`w ${lime ? "text-lime" : ""}`} style={{ "--i": i++, ...(lime ? { "--to": "#B2EC36" } : {}) } as React.CSSProperties}>
                {w}{" "}
              </span>
            ));
          })}
        </p>
      </div>
    </section>
  );
}

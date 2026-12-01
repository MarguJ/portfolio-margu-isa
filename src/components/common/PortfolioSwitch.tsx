export function PortfolioSwitch({ target }: { target: "isa" | "margu" }) {
  return (
    <a
      href={`#${target}`}
      className="portfolio-switch"
      title={
        target === "isa"
          ? "Ver portfolio de Isabella"
          : "Ver portfolio de Joaquin"
      }
    >
      {target === "isa" ? "IP" : "JGM"}
    </a>
  );
}

import { useEffect, useMemo, useState } from "react";
import { marguAsset, navigation } from "../../data/portfolio";

type Portfolio = keyof typeof navigation;

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);
  const stableIds = useMemo(() => [...ids], [ids]);
  useEffect(() => {
    const update = () => {
      const passed = stableIds.filter(
        (id) =>
          document.getElementById(id)?.getBoundingClientRect().top! <= 120,
      );
      setActive(passed.at(-1) ?? stableIds[0]);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [stableIds]);
  return active;
}

export function Nav({ portfolio }: { portfolio: Portfolio }) {
  const links = navigation[portfolio];
  const active = useActiveSection(links.map(([id]) => id));
  const [open, setOpen] = useState(false);
  return (
    <header className={`nav ${portfolio}`}>
      <nav aria-label="Navegación principal">
        {portfolio === "margu" && (
          <a className="brand" href="#inicio">
            <img src={`${marguAsset}JGM.svg`} alt="JGM" />
          </a>
        )}
        <button
          className="menu"
          aria-label="Abrir menú"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
        <div className={`navlinks ${open ? "open" : ""}`}>
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              aria-current={active === id ? "true" : undefined}
              className={active === id ? "active" : ""}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

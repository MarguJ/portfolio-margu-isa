import { useEffect, useState } from "react";
import "./index.css";
import { IsaPortfolio } from "./components/isa/IsaPortfolio";
import { MarguPortfolio } from "./components/margu/MarguPortfolio";

function App() {
  const [portfolio, setPortfolio] = useState<"isa" | "margu">(
    window.location.hash === "#isa" ? "isa" : "margu",
  );

  useEffect(() => {
    const selectPortfolio = () => {
      if (
        window.location.hash === "#isa" ||
        window.location.hash === "#margu"
      ) {
        setPortfolio(window.location.hash.slice(1) as "isa" | "margu");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("hashchange", selectPortfolio);
    return () => window.removeEventListener("hashchange", selectPortfolio);
  }, []);

  return portfolio === "isa" ? <IsaPortfolio /> : <MarguPortfolio />;
}

export default App;

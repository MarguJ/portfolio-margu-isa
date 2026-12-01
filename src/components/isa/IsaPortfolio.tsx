import { Nav } from "../common/Nav";
import { PortfolioSwitch } from "../common/PortfolioSwitch";
import {
  IsaAbout,
  IsaContact,
  IsaExperience,
  IsaHero,
  IsaProjects,
} from "./IsaSections";
export function IsaPortfolio() {
  return (
    <div className="portfolio isa-site">
      <Nav portfolio="isa" />
      <main>
        <IsaHero />
        <IsaAbout />
        <IsaProjects />
        <IsaExperience />
        <IsaContact />
      </main>
      <PortfolioSwitch target="margu" />
    </div>
  );
}

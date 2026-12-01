import { Nav } from "../common/Nav";
import { PortfolioSwitch } from "../common/PortfolioSwitch";
import {
  MarguAbout,
  MarguContact,
  MarguExperience,
  MarguHero,
  MarguProjects,
} from "./MarguSections";
export function MarguPortfolio() {
  return (
    <div className="portfolio margu-site">
      <Nav portfolio="margu" />
      <main>
        <MarguHero />
        <MarguAbout />
        <MarguExperience />
        <MarguProjects />
        <MarguContact />
      </main>
      <PortfolioSwitch target="isa" />
    </div>
  );
}

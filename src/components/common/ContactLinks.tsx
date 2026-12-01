import { sharedAsset } from "../../data/portfolio";

type Link = { label: string; href: string; icon: string; newTab?: boolean };
export function ContactLinks({ links }: { links: Link[] }) {
  return (
    <div className="contact-links">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.newTab ? "_blank" : undefined}
          rel={link.newTab ? "noreferrer" : undefined}
        >
          <img src={link.icon} alt="" />
          {link.label}
        </a>
      ))}
    </div>
  );
}
export const contactIcons = {
  whatsapp: `${sharedAsset}Whatsapp.png`,
  linkedin: `${sharedAsset}LinkedIn.png`,
};

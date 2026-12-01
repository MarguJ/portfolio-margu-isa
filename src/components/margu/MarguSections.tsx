import { useState, type ReactNode } from "react";
import { contacts, marguAsset, marguProjects } from "../../data/portfolio";
import { ContactLinks, contactIcons } from "../common/ContactLinks";
import { SectionTitle } from "../common/SectionTitle";

function InfoSection({
  id,
  title,
  image,
  imageAlt,
  children,
}: {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="margu-info">
      <div>
        <SectionTitle>{title}</SectionTitle>
        {children}
      </div>
      <img src={`${marguAsset}${image}`} alt={imageAlt} />
    </section>
  );
}
function ProjectDetail({
  project,
}: {
  project: (typeof marguProjects)[number];
}) {
  return (
    <article className="margu-detail">
      <img src={`${marguAsset}${project.image}`} alt="" />
      <div>
        <h3>Sobre este proyecto</h3>
        <p>— ESCRIBÍ ACÁ LA DESCRIPCIÓN DEL PROYECTO —</p>
        <h4>Mi aporte</h4>
        <p>— ESCRIBÍ ACÁ TU APORTE —</p>
        <h4>Proyección futura</h4>
        <p>— ESCRIBÍ ACÁ LA PROYECCIÓN FUTURA —</p>
      </div>
    </article>
  );
}
export function MarguHero() {
  return (
    <section id="inicio" className="margu-hero">
      <div>
        <h1>Joaquin Gael Margules</h1>
        <p>Desarrollador Full-Stack y apasionado en la mecánica</p>
        <p className="muted">
          Estudiante de TIC en ORT Belgrano e ingresante a ingeniería mecánica
          en la UTN.
        </p>
        <p className="tools-title">
          Herramientas con las que trabajo actualmente:
        </p>
        <div className="tools">
          {["React.png", "TS.png", "Express-js.png", "Prisma.png"].map(
            (file) => (
              <img
                key={file}
                src={`${marguAsset}${file}`}
                alt={file.split(".")[0]}
              />
            ),
          )}
        </div>
        <a className="margu-button" href="#sobre-mi">
          Conoce mas <span>→</span>
        </a>
      </div>
      <img src={`${marguAsset}Neumatico.png`} alt="Neumático de automóvil" />
    </section>
  );
}
export function MarguAbout() {
  return (
    <InfoSection
      id="sobre-mi"
      title="Sobre mi"
      image="Formula 1.png"
      imageAlt="Auto de Fórmula 1"
    >
      <p>
        Apasionado de los autos y buscando experiencia en trabajos de mecánica
        automotriz.
        <br />
        Programador junior Full-Stack capaz de trabajar junto con IA.
        <br />
        Líder del proyecto Fischer Stock Management.
      </p>
      <a
        className="margu-button"
        href={contacts.margu.instagram}
        target="_blank"
        rel="noreferrer"
      >
        Mirá mi Instagram <span>→</span>
      </a>
    </InfoSection>
  );
}
export function MarguExperience() {
  return (
    <InfoSection
      id="experiencia"
      title="Mi experiencia"
      image="Codigo.png"
      imageAlt="Código de programación"
    >
      <p>Experiencia...</p>
      <p>
        ...haciendo páginas web, back end y conectándolo con el front end,
        <br />
        ...trabajando con Unity (C#)
        <br />
        ...liderando 2 de mis 3 proyectos en TIC.
      </p>
    </InfoSection>
  );
}
export function MarguProjects() {
  const [detail, setDetail] = useState<string | null>(null);
  const selected = marguProjects.find((project) => project.name === detail);
  return (
    <section id="proyectos" className="margu-projects">
      <SectionTitle>Mis proyectos</SectionTitle>
      {selected ? (
        <>
          <ProjectDetail project={selected} />
          <button className="return-projects" onClick={() => setDetail(null)}>
            ← Volver a proyectos
          </button>
        </>
      ) : (
        <div className="margu-card-grid">
          {marguProjects.map((project) => (
            <article className="margu-card" key={project.name}>
              <img
                src={`${marguAsset}${project.image}`}
                alt={`Proyecto ${project.name}`}
              />
              <h3>{project.name}</h3>
              <button onClick={() => setDetail(project.name)}>
                Ver proyecto <span>→</span>
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
export function MarguContact() {
  return (
    <section id="contacto" className="margu-contact">
      <SectionTitle>Contacto</SectionTitle>
      <p>
        Contactame si te interesa, abierto a nuevas oportunidades, proyectos y
        desafíos.
      </p>
      <ContactLinks
        links={[
          {
            label: "WhatsApp",
            href: contacts.margu.whatsapp,
            icon: contactIcons.whatsapp,
            newTab: true,
          },
          {
            label: "Mail",
            href: `mailto:${contacts.margu.email}`,
            icon: `${marguAsset}Mail.svg`,
          },
          {
            label: "LinkedIn",
            href: contacts.margu.linkedin,
            icon: contactIcons.linkedin,
            newTab: true,
          },
        ]}
      />
    </section>
  );
}

import { useState } from "react";
import { contacts, isaAsset, isaProjects } from "../../data/portfolio";
import { ContactLinks, contactIcons } from "../common/ContactLinks";

export function IsaHero() {
  return (
    <section id="inicio" className="isa-hero paper">
      <div>
        <h1>Isabella Pesoba</h1>
        <p className="eyebrow">UX/UI y Psicología</p>
        <h2>Diseñar es comprender la mente</h2>
        <p>
          Estudiante de diseño UX/UI interesada en arte, diseño y en explorar
          como piensan, sinten e interactuan las personas.
        </p>
        <a className="isa-button" href="#sobre-mi">
          Conocer mas <span>→</span>
        </a>
      </div>
      <img
        src={`${isaAsset}hero-estatua-flores.png`}
        alt="Busto clásico decorado con flores"
      />
    </section>
  );
}
export function IsaAbout() {
  return (
    <section id="sobre-mi" className="isa-about">
      <div className="teal">
        <h2>Sobre mi</h2>
        <p>
          Me interesa todo aquello que nos hace humanos: cómo pensamos, qué
          sentimos, por qué actuamos de determinada manera y cómo nos
          relacionamos con lo que nos rodea. Por eso, la psicología y la
          filosofía son dos mundos que me llaman tanto la atención.
        </p>
        <p>
          Al mismo tiempo, encuentro en el diseño una forma de expresar mis
          ideas, experimentar y transformar mi creatividad en algo visual. Me
          gusta observar, imaginar y buscar distintas maneras de comunicar.
        </p>
      </div>
      <img
        src={`${isaAsset}sobre-mi-pensador.jpg`}
        alt="Escultura de El pensador"
      />
    </section>
  );
}
export function IsaProjects() {
  const [page, setPage] = useState(0);
  const [opened, setOpened] = useState<string | null>(null);
  const current = isaProjects.slice(page * 2, page * 2 + 2);
  const selected = isaProjects.find((project) => project.name === opened);
  return (
    <section id="proyectos" className="isa-projects paper">
      <h2>Mis Proyectos</h2>
      {selected ? (
        <article className="isa-detail isa-detail-focus">
          <button
            className="detail-close"
            onClick={() => setOpened(null)}
            aria-label="Cerrar proyecto"
          >
            ×
          </button>
          <h3>{selected.name}</h3>
          <img src={`${isaAsset}${selected.image}`} alt="" />
          <div>
            <p>{selected.text[0]}</p>
            {selected.text[1] && <p>{selected.text[1]}</p>}
          </div>
        </article>
      ) : (
        <div className="isa-carousel">
          {page > 0 && (
            <button
              className="carousel-arrow prev"
              onClick={() => setPage(0)}
              aria-label="Proyectos anteriores"
            >
              ‹
            </button>
          )}
          <div className="project-grid">
            {current.map((project) => (
              <button
                className="isa-card"
                key={project.name}
                onClick={() => setOpened(project.name)}
              >
                <img
                  src={`${isaAsset}${project.image}`}
                  alt={`Proyecto ${project.name}`}
                />
                <span>{project.tags}</span>
              </button>
            ))}
          </div>
          {page === 0 && (
            <button
              className="carousel-arrow next"
              onClick={() => setPage(1)}
              aria-label="Más proyectos"
            >
              ›
            </button>
          )}
        </div>
      )}
    </section>
  );
}
export function IsaExperience() {
  return (
    <section id="experiencia" className="isa-experience">
      <img
        src={`${isaAsset}experiencia-foto.jpg`}
        alt="Escritorio con libro, taza de café y portátil"
      />
      <div className="teal">
        <h2>Experiencia</h2>
        <p>
          Mi recorrido en el diseño se construyó a través de la práctica, la
          exploración y el aprendizaje constante. Cada proyecto me permitió
          desarrollar nuevas habilidades, experimentar con distintas
          herramientas y descubrir cómo el diseño puede resolver problemas,
          comunicar ideas y conectar con las personas.
        </p>
        <img
          className="flowers"
          src={`${isaAsset}experiencia-flores.png`}
          alt="Flores decorativas"
        />
      </div>
    </section>
  );
}
export function IsaContact() {
  return (
    <section id="contacto" className="isa-contact marble">
      <h2>Contacto</h2>
      <p>
        Contactame si te interesa, abierto a nuevas oportunidades, proyectos y
        desafíos.
      </p>
      <ContactLinks
        links={[
          {
            label: "WhatsApp",
            href: contacts.isa.whatsapp,
            icon: contactIcons.whatsapp,
            newTab: true,
          },
          {
            label: "Instagram",
            href: contacts.isa.instagram,
            icon: `${isaAsset}Instagram.svg`,
            newTab: true,
          },
          {
            label: "LinkedIn",
            href: contacts.isa.linkedin,
            icon: contactIcons.linkedin,
            newTab: true,
          },
        ]}
      />
    </section>
  );
}

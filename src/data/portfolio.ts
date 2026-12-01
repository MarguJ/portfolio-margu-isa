export const isaAsset = "/src/assets/isa/";
export const marguAsset = "/src/assets/margu/";
export const sharedAsset = "/src/assets/shared/";

export const contacts = {
  isa: {
    whatsapp: "PEGAR_LINK_DE_WHATSAPP",
    instagram: "PEGAR_LINK_DE_INSTAGRAM",
    linkedin: "PEGAR_LINK_DE_LINKEDIN",
  },
  margu: {
    whatsapp: "PEGAR_LINK_DE_WHATSAPP",
    email: "PEGAR_CORREO",
    linkedin: "PEGAR_LINK_DE_LINKEDIN",
    instagram: "PEGAR_LINK_DE_INSTAGRAM",
  },
};

export const isaProjects = [
  {
    name: "Neurolearning",
    image: "proyecto-neurolearning.png",
    tags: "UX/UI Design · Investigación · Diseño inclusivo",
    text: [
      "Una aplicación de videojuegos educativos diseñada para niños con autismo, donde la investigación y la accesibilidad fueron el punto de partida de cada decisión de diseño.",
      "Diseñar también es aprender a mirar el mundo desde otras perspectivas.",
    ],
  },
  {
    name: "Space Cooks",
    image: "proyecto-space-cooks.png",
    tags: "Game Design · UX/UI · Modelado 3D",
    text: [
      "Space Cookies es un videojuego de cocina en el que trabajé tanto en modelado 3d como en el diseño de su interfaz UX/UI. Fue una oportunidad para explorar cómo los elementos visuales, las interacciones y la organización de la información construyen la experiencia de juego.",
      "Cada interacción es una oportunidad para crear una experiencia.",
    ],
  },
  {
    name: "Fischer Stock Management",
    image: "proyecto-fischer.png",
    tags: "UX/UI Design · Diseño de sistemas · Investigación de procesos",
    text: [
      "Este proyecto consistió en diseñar una aplicación que facilitara el relevamiento y la gestión del stock de una empresa. El desafío principal fue comprender los procesos de trabajo de cada empleado y adaptar la estructura y las funcionalidades de la aplicación a sus tareas cotidianas.",
      "Comprender a las personas es tan importante como comprender el problema.",
    ],
  },
  {
    name: "Commeme",
    image: "proyecto-commeme.png",
    tags: "Branding · Identidad visual · Diseño gráfico",
    text: [
      "Commeme es un proyecto de identidad de marca en el que trabajé en la construcción de un universo visual propio. Desde la elección de la paleta cromática hasta la tipografía y los recursos gráficos, cada elemento fue pensado para transmitir la esencia de la marca y generar una identidad reconocible.",
      "",
    ],
  },
] as const;

export const marguProjects = [
  { name: "Fischer Stock Management", image: "FSMLOGO.png" },
  { name: "Kentuki", image: "Kentuki.png" },
  { name: "Pac-Car", image: "Pac-Car.png" },
] as const;

export const navigation = {
  isa: [
    ["inicio", "Inicio"],
    ["sobre-mi", "Sobre mi"],
    ["proyectos", "Proyectos"],
    ["experiencia", "Experiencia"],
    ["contacto", "Contacto"],
  ],
  margu: [
    ["inicio", "Inicio"],
    ["sobre-mi", "Sobre mí"],
    ["experiencia", "Experiencia"],
    ["proyectos", "Proyectos"],
    ["contacto", "Contacto"],
  ],
} as const;

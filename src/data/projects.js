
import portfolioImg from "../assets/portfolio.jpg";
import pharmastockImg from "../assets/pharmastock.webp";
import weatherImg from "../assets/weather.webp";
import outilsBureautique from "../assets/outilsBureautique.jpg";
import contact from "../assets/contact.png";

const projects = [
  {
    id: "1",
    title: "Portfolio Interactif",
    short: "Portfolio en React avec gestion de projets",
    description:
      "Projet de validation: portfolio interactif avec routes, formulaire contact, authentification simple, etc.",
    images: [portfolioImg],
    tech: ["React", "React Router", "useState"],
    category: "Web",
  },
  {
    id: "2",
    title: "PharmaStock (Démo)",
    short: "Gestion de produits (front-end)",
    description:
      "Interface en HTML/JS qui se connecte à un backend PHP (exercice).",
    images: [pharmastockImg],
    tech: ["HTML", "JavaScript", "PHP"],
    category: "web",
  },

  {
    id: "3",
    title: "Weather",
    short: "Visualisation de le Météo",
    description:
      "React",
    images: [weatherImg],
    tech: ["HTML", "JavaScript", "PHP"],
    category: "web",
  },


   {
    id: "4",
    title: "ResAccess",
    short: "Reservation des équipements",
    description:
      "React",
    images: [outilsBureautique],
    tech: ["React", "Mongo", "..."],
    category: "application",
  },

     {
    id: "5",
    title: "EasyContact",
    short: "Gestionnaire de Contacts ",
    description:
      "Java",
    images: [contact],
    tech: ["React", "Mongo", "..."],
    category: "web",
  },

];

export default projects;

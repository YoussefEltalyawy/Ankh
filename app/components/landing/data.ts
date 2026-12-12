export interface LandingTheme {
  id: string;
  name: string;
  dashboard: string;
  accent: string;
}

export const LANDING_THEMES: LandingTheme[] = [
  {
    id: "alexandriaArchive",
    name: "Alexandria's Archive",
    dashboard: "/landing/dash-alexandriaArchive.webp",
    accent: "#C0A062",
  },
  {
    id: "marsaMatruhCoastalDrive",
    name: "Matruh's Coastal Drive",
    dashboard: "/landing/dash-marsaMatruhCoastalDrive.webp",
    accent: "#daa742",
  },
  {
    id: "cozyDamietta",
    name: "Cozy Damietta",
    dashboard: "/landing/dash-cozyDamietta.webp",
    accent: "#ffb973",
  },
  {
    id: "northCoastShore",
    name: "North Coast's Shore",
    dashboard: "/landing/dash-northCoastShore.webp",
    accent: "#19a89e",
  },
  {
    id: "sinaiSunsetLodge",
    name: "Sinai's Sunset Lodge",
    dashboard: "/landing/dash-sinaiSunsetLodge.webp",
    accent: "#d64933",
  },
  {
    id: "cairoLateDrive",
    name: "Cairo's Late Drive",
    dashboard: "/landing/dash-cairoLateDrive.webp",
    accent: "#ffd24b",
  },
];

export const GITHUB_URL = "https://github.com/YoussefEltalyawy/Ankh";
export const CONTACT_EMAIL = "talyawy@proton.me";

export interface LandingTheme {
  id: string;
  name: string;
  place: string;
  wallpaper: string;
  dashboard: string;
  mobileDashboard: string;
  accent: string;
}

export const LANDING_THEMES: LandingTheme[] = [
  {
    id: "alexandriaArchive",
    name: "Alexandria's Archive",
    place: "Alexandria",
    wallpaper: "/alexandriaArchive-d.jpg",
    dashboard: "/landing/dash-alexandriaArchive.webp",
    mobileDashboard: "/landing/mobile-alexandriaArchive.webp",
    accent: "#C0A062",
  },
  {
    id: "marsaMatruhCoastalDrive",
    name: "Matruh's Coastal Drive",
    place: "Marsa Matruh",
    wallpaper: "/marsaMatruhCoastalDrive-d.jpg",
    dashboard: "/landing/dash-marsaMatruhCoastalDrive.webp",
    mobileDashboard: "/landing/mobile-marsaMatruhCoastalDrive.webp",
    accent: "#daa742",
  },
  {
    id: "cozyDamietta",
    name: "Cozy Damietta",
    place: "Damietta",
    wallpaper: "/cozyDamietta.jpg",
    dashboard: "/landing/dash-cozyDamietta.webp",
    mobileDashboard: "/landing/mobile-cozyDamietta.webp",
    accent: "#ffb973",
  },
  {
    id: "northCoastShore",
    name: "North Coast's Shore",
    place: "North Coast",
    wallpaper: "/northCoastShore-d.jpg",
    dashboard: "/landing/dash-northCoastShore.webp",
    mobileDashboard: "/landing/mobile-northCoastShore.webp",
    accent: "#19a89e",
  },
  {
    id: "sinaiSunsetLodge",
    name: "Sinai's Sunset Lodge",
    place: "South Sinai",
    wallpaper: "/sinaiSunsetLodge.jpg",
    dashboard: "/landing/dash-sinaiSunsetLodge.webp",
    mobileDashboard: "/landing/mobile-sinaiSunsetLodge.webp",
    accent: "#d64933",
  },
  {
    id: "cairoLateDrive",
    name: "Cairo's Late Drive",
    place: "Cairo",
    wallpaper: "/cairoLateDrive-d.jpg",
    dashboard: "/landing/dash-cairoLateDrive.webp",
    mobileDashboard: "/landing/mobile-cairoLateDrive.webp",
    accent: "#ffd24b",
  },
];

export const GITHUB_URL = "https://github.com/YoussefEltalyawy/Ankh";
export const CONTACT_EMAIL = "talyawy@proton.me";

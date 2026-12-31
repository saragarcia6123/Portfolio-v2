function getImages(id: string, total: number) {
  const images = [];
  for (let i = 1; i <= total; i++) {
    images.push(`/project-images/${id}/${id}-${i}.webp`);
  }
  return images;
}

export const projects: Project[] = [
  {
    id: "devportal",
    title: "DevPortal",
    description:
      "Secure full-stack custom authentication portal leveraging FastAPI and React.",
    images: getImages("devportal", 2),
    skills: [
      "Python",
      "FastAPI",
      "Redis",
      "React",
      "PostgreSQL",
      "Docker",
      "Tanstack",
    ],
    repoLink:
      "https://github.com/saragarcia6123/DevPortal",
    liveLink: null,
  },
  {
    id: "meteo",
    title: "Meteorology Dashboard",
    description:
      "Weather Dashboard with AEMET API featuring ML predictions for daily temperature forecast.",
    images: getImages("meteo", 4),
    skills: [
      "Python",
      "Streamlit",
      "FastAPI",
      "Supabase",
      "Pandas",
      "Plotly",
      "Keras",
    ],
    repoLink:
      "https://github.com/HAB-Equipo-Meteorologia/Proyecto-Meteorologico",
    liveLink: null,
  },
  {
    id: "brand-plots",
    title: "Leads Summary Sheet",
    description:
      "Generates a collection of diverse plots for various insights into leads and time interval analysis.",
    images: getImages("brand-plots", 6),
    skills: ["Python", "Streamlit", "Pandas", "Seaborn", "MatplotLib", "SciPy"],
    repoLink: "https://github.com/saragarcia6123/brand-data-summary-sheet",
    liveLink: "https://leads-summary-sheet.streamlit.app/",
  },
  {
    id: "audio-recorder",
    title: "Live Audio Visualizer",
    description:
      "Generates realtime audio visualization with Jetpack Compose. Part of a larger app made during Work Experience.",
    images: [
      "/project-images/audio-recorder/audio-recorder-1.gif",
      "/project-images/audio-recorder/audio-recorder-2.webp",
    ],
    skills: ["Kotlin", "Android", "Android Studio", "Jetpack Compose"],
    repoLink: "https://github.com/saragarcia6123/audio-recorder-visualizer",
    liveLink: null,
  },
  {
    id: "sentiverse",
    title: "Sentiverse",
    description:
      "Full-stack application that analyzes song lyrics and classifies them into emotionally opposite pairs.",
    images: getImages("sentiverse", 4),
    skills: [
      "Typescript",
      "React",
      "TailwindCSS",
      "Python",
      "FastAPI",
      "Strawberry",
      "PyTorch",
      "GraphQL",
    ],
    repoLink: "https://github.com/saragarcia6123/Sentiverse",
    liveLink: null,
  },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  images: string[];
  skills: string[];
  repoLink: string | null;
  liveLink: string | null;
};

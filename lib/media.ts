const projectCategory = (number: number) => {
  if ([12, 16, 20].includes(number)) return "Chicken Houses";
  if (number >= 32 && number <= 36) return "Pool Covers";
  if ((number >= 24 && number <= 31) || number === 48) return "Custom Fabrication";
  if (number === 13) return "Tents & Enclosed Structures";
  if (number === 11) return "Sheds";
  if (number === 49) return "Membrane Structures";
  if (number >= 37 && number <= 51 && number !== 48 && number !== 49) return "Carports";
  return "Blinds & Enclosures";
};

export const media = {
  logo: "/images/cps-logo.webp",
  hero: "/images/cps-project-52.webp",
  about: "/images/cps-project-49.webp",
  cta: "/images/cps-project-22.webp",
  imagePlaceholder:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' fill='%23e8e2d6'/%3E%3C/svg%3E",
  projects: Array.from({ length: 41 }, (_, index) => {
    const number = index + 11;
    const category = projectCategory(number);
    return {
      src: `/images/cps-project-${number}.webp`,
      category,
      title: `${category} project ${number}`,
      aspect: number % 5 === 0 ? "tall" : number % 3 === 0 ? "square" : "wide",
    };
  }),
  videos: Array.from({ length: 8 }, (_, index) => ({
    src: `/videos/cps-video-${index + 1}.mp4`,
    poster: `/images/cps-poster-${index + 1}.webp`,
  })),
};

export interface Project {
  label: string;
  description: string;
  image: string;
  mobileImg: string;
  technologiesUsed: string;
  link: string;
}

export const projects: Project[] = [
  {
    label: "MTB Group Ride",
    description: "Bringing MTB Riders Together",
    image: "/mtb_group_ride_desktop.png",
    mobileImg: "/mtb_group_ride_mobile.png",
    technologiesUsed: "Next.js, Prisma, Postgres, MapLibre",
    link: "https://mtbgroupride.com/"
  },
  {
    label: "Design System",
    description: "Typography, spacing and color exploration",
    image: "/mtb_group_ride_desktop.png",
    mobileImg: "/mtb_group_ride_mobile.png",
    technologiesUsed: "Figma, Design Tokens, CSS",
    link: "https://mtbgroupride.com/"
  },
  {
    label: "Web Application",
    description: "Full-stack application with modern architecture",
    image: "/mtb_group_ride_desktop.png",
    mobileImg: "/mtb_group_ride_mobile.png",
    technologiesUsed: "Next.js, PostgreSQL, Prisma",
    link: "https://mtbgroupride.com/"
  },
  {
    label: "Mobile App",
    description: "Cross-platform mobile application",
    image: "/mtb_group_ride_desktop.png",
    mobileImg: "/mtb_group_ride_mobile.png",
    technologiesUsed: "React Native, TypeScript, Expo",
    link: "https://mtbgroupride.com/"
  },
];


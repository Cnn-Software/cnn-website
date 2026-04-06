import {
  Camera,
  Droplets,
  Lock,
  LucideIcon,
  Route,
  Shield,
  Trees,
  Wifi,
  Zap,
} from "lucide-react";

export const fadeIn = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  },
};
export const floatUp = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export const staggerContainer = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

type EstateFeature = {
  icon: LucideIcon
  title: string
  desc: string
}

export const ESTATE_FEATURES: EstateFeature[] = [
  {
    icon: Shield,
    title: "Government Reserved Area",
    desc: "Located in a highly secure, government-approved residential zone.",
  },
  {
    icon: Camera,
    title: "CCTV Surveillance",
    desc: "24/7 high-definition monitoring across all estate access points and streets.",
  },
  {
    icon: Wifi,
    title: "Estate-wide WiFi",
    desc: "High-speed fiber optic internet connectivity integrated into the estate grid.",
  },
  {
    icon: Lock,
    title: "Perimeter Fencing",
    desc: "Imposing boundary walls with a fortified, manned security gatehouse.",
  },
  {
    icon: Route,
    title: "Road Network",
    desc: "Fully paved internal roads with comprehensive, covered drainage systems.",
  },
  {
    icon: Zap,
    title: "Underground Electricity",
    desc: "Modern power distribution with no unsightly overhead cables.",
  },
  {
    icon: Droplets,
    title: "Central Water System",
    desc: "Treated, pressurized water supply to every plot within the estate.",
  },
  {
    icon: Trees,
    title: "Recreational Spaces",
    desc: "Dedicated green zones, parks, and communal areas for residents.",
  },
];


export const DEVELOPMENT_PROGRESS =[
            {
              stage: "Phase 01",
              title: "Land Clearing & Survey",
              status: "Completed",
              img: "/land-clearing.png",
            },
            {
              stage: "Phase 02",
              title: "Perimeter Fencing",
              status: "Ongoing",
              img: "/perimeter-fencing.png",
            },
            {
              stage: "Phase 03",
              title: "Road & Drainage Network",
              status: "Completed",
              img: "/drainage-system.png",
            },
            {
              stage: "Phase 04",
              title: "Utility Connections",
              status: "Planned",
              img: "/utility-connections.png",
            },
          ]


          export const routes = [
            {
              name: "The Estate",
              path: "/#estate",
            },
            {
              name: "About",
              path: "/about",
            },
            {
              name: "Location",
              path: "/#location",
            },
            {
              name: "Contact",
              path: "/contact",
            },
          ];
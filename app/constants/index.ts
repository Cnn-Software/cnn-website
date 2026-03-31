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
              img: "https://images.unsplash.com/photo-1765972280045-7d0e47b376e3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGFuZCUyMGNsZWFyaW5nJTIwYW5kJTIwc3VydmV5fGVufDB8fDB8fHwy",
            },
            {
              stage: "Phase 02",
              title: "Perimeter Fencing",
              status: "Ongoing",
              img: "https://images.unsplash.com/photo-1551287248-8daa33215f85?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHdhbGwlMjBmZW5jZXxlbnwwfHwwfHx8Mg%3D%3D",
            },
            {
              stage: "Phase 03",
              title: "Road & Drainage Network",
              status: "Completed",
              img: "https://images.unsplash.com/photo-1749211783782-8ffe9ca5e681?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fGRyYWluYWdlJTIwc3lzdGVtfGVufDB8fDB8fHwy",
            },
            {
              stage: "Phase 04",
              title: "Utility Connections",
              status: "Planned",
              img: "/cnn-street-lights.png",
            },
          ]
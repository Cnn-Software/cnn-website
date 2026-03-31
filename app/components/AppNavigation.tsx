"use client";
import { useState } from "react";
import CustomPillButton from "./ui/CustomPillButton";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const navLinks = [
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
export function AppNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("");

  const router = useRouter();
  const handleNavigation = (path: string) => {
    if (path.includes("#")) {
      const id = path.split("#")[1];
      if (window.location.pathname === "/") {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        router.push(`/#${id}`);
      }
    } else {
      router.push(path);
    }

    setIsOpen(false);
  };

  return (
    <header className=" z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="shrink-0">
            <Link href="/" className="flex flex-col">
              <img
                src="/cnn-logo.png"
                className="h-[55px] rounded-t-md"
                alt=""
              />
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  setCurrentPage(link.path);
                  handleNavigation(link.path);
                }}
                className="text-sm font-medium transition-colors cursor-pointer hover:text-foreground/80 relative group text-foreground/60"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <CustomPillButton
              href="/portal"
              text="Sign in"
              className="rounded-none border border-r-[#ff790a] border-b-[#ff790a]  bg-foreground text-background hover:bg-accent hover:text-accent-foreground transition-colors"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

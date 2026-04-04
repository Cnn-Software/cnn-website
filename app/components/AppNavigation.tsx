"use client";
import { useState } from "react";
import CustomPillButton from "./ui/CustomPillButton";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { routes } from "../constants";
import MobileHamMenu from "./MobileHamMenu";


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
    <header className=" z-70 sticky top-0 w-full bg-background/95 bg-white  border-b border-border">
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

          <nav className="hidden lg:flex items-center space-x-8">
            {routes.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  setCurrentPage(link.path);
                  handleNavigation(link.path);
                }}
                className="text-base font-medium transition-colors cursor-pointer hover:text-foreground/80 relative group text-foreground/60"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <CustomPillButton
              href="/portal"
              text="Sign in"
              className="  bg-[#ff790a] text-white font-semibold rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
            />
          </div>

          <MobileHamMenu/>
        </div>
      </div>
    </header>
  );
}

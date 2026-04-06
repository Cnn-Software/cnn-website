"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { routes } from "../constants";

function AppNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const { scrollY } = useScroll();

  // Smart scroll behavior: hide on scroll down, show on scroll up
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  // Handle navigation with smooth scroll
  const handleNavigation = (path: string) => {
    setIsOpen(false);

    if (path.includes("#")) {
      const id = path.split("#")[1];
      if (pathname === "/") {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/#${id}`);
      }
    } else {
      router.push(path);
    }
  };

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => window.innerWidth >= 1024 && setIsOpen(false);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{
          y: hidden ? -100 : 0,
          backgroundColor: scrolled
            ? "rgba(255, 255, 255, 0.95)"
            : "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(12px) saturate(180%)",
        }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300  ${
          scrolled ? "border-stone-200/50 shadow-sm" : "border-transparent"
        }`}
      >
        <div className="container mx-auto px-5 lg:px-0">
          <div className="flex h-20 items-center justify-between">
            <Link
              href="/"
              className="relative z-50 group  overflow-hidden rounded-full scale-[0.8]"
            >
              <img src="/cnn-logo.png" className="h-[60px] " alt="" />
            </Link>

            {/* Desktop Navigation - Centered, minimal */}
            <nav className="hidden lg:flex items-center gap-3">
              {routes.map((link) => {
                const isActive =
                  pathname === link.path ||
                  pathname.startsWith(link.path + "/");
                const isHash = link.path.includes("#");

                return (
                  <button
                    key={link.path}
                    onClick={() => handleNavigation(link.path)}
                    className="relative px-4 py-2 text-sm font-medium text-stone-600 hover:text-stone-950 transition-colors group cursor-pointer"
                  >
                    <span className="relative z-10">{link.name}</span>

                    {/* Active/Hover indicator */}
                    <motion.div
                      className={`absolute inset-0 rounded-full bg-stone-100 ${
                        isActive && !isHash
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-100"
                      } transition-opacity`}
                      layoutId="nav-bg"
                    />

                    {/* Underline for non-active */}
                    {!isActive && (
                      <span className="absolute bottom-1 left-4 right-4 h-px bg-stone-950 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Desktop CTA - Refined */}
            <div className="hidden lg:flex items-center gap-6">
              <button
                onClick={() => router.push("/portal")}
                className="group relative px-6 py-2.5 bg-[#ff790a] text-white text-sm font-medium rounded-full overflow-hidden transition-transform  active:scale-[0.98]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Client Portal
                  <ArrowUpRight className="w-4 h-4 transition-transform " />
                </span>
              </button>
            </div>

            {/* Mobile Toggle - Architectural minimalism */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden relative z-50 p-2 -mr-2 text-stone-950"
              aria-label="Toggle menu"
            >
              <motion.div
                animate={{ rotate: isOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu
                    className={`w-6 h-6 lg:text-white ${scrolled ? "text-black" : "text-white"}`}
                  />
                )}
              </motion.div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu - Full screen, editorial */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden bg-stone-50"
          >
            <div className="container mx-auto px-6 pt-24 pb-8 h-full flex flex-col">
              <nav className="flex-1 flex flex-col justify-center gap-2">
                {routes.map((link, idx) => (
                  <motion.button
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => handleNavigation(link.path)}
                    className="text-left py-4 border-b border-stone-200 group"
                  >
                    <span className="text-3xl font-light text-stone-950 group-hover:text-[#ff790a] group-hover:pl-4 transition-all duration-300">
                      {link.name}
                    </span>
                  </motion.button>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-8"
              >
                <button
                  onClick={() => handleNavigation("/portal")}
                  className="w-full py-4  text-white rounded-full text-lg font-medium bg-[#ff790a] transition-colors"
                >
                  Client Portal
                </button>

                <div className="mt-8 flex justify-between text-sm text-stone-500">
                  <span>Awka, Anambra State</span>
                  <span>+234 707 111 5939</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default AppNavigation;

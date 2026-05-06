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
import { Menu, X, ArrowUpRight, XIcon } from "lucide-react";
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
              className="relative z-50 group  overflow-hidden  scale-[0.8]"
            >
              <img src="/developers-logo.png" className="h-[60px] " alt="" />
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
                    className="relative px-4 py-2 text-sm font-medium text-black hover:text-stone-950 transition-colors group cursor-pointer"
                  >
                    <span className="relative z-10">{link.name}</span>

                    {/* Active/Hover indicator */}
                    <motion.div
                      className={`absolute inset-0  ${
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
                  <Menu className={`w-6 h-6  text-black`} />
                )}
              </motion.div>
            </button>
          </div>
        </div>
      </motion.header>

<AnimatePresence>
  {isOpen && (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-40 bg-black/40"
      />

      {/* Sidebar */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
        className="fixed top-0 right-0 h-full w-full max-w-sm z-50 bg-white shadow-2xl overflow-hidden"
      >
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top-right accent arc */}
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#ff790a]/[0.03]" />
          
          {/* Bottom-left soft blob */}
          <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-gray-100/80" />
          
          {/* Subtle grid pattern */}
          <div 
            className="absolute inset-0 opacity-[0.015]"
            style={{
              backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}
          />
          
          {/* Vertical accent line */}
          <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-gray-200 to-transparent" />
        </div>

        <div className="relative h-full flex flex-col px-8 pt-6 pb-10">
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase">
              Menu
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 -mr-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <XIcon size={22} className="text-gray-600" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 flex flex-col justify-center gap-1">
            {routes.map((link, idx) => (
              <motion.button
                key={link.path}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.1 + idx * 0.05,
                  duration: 0.3,
                  ease: "easeOut",
                }}
                onClick={() => handleNavigation(link.path)}
                className="group text-left py-3 px-2 rounded-lg hover:bg-gray-50/80 transition-colors"
              >
                <span className="text-2xl font-light text-gray-900 group-hover:text-[#ff790a] transition-colors duration-200">
                  {link.name}
                </span>
              </motion.button>
            ))}
          </nav>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="space-y-6"
          >
            <button
              onClick={() => handleNavigation("/portal")}
              className="w-full py-3.5 text-white text-base font-medium rounded-full bg-[#ff790a] hover:bg-[#e86d00] active:scale-[0.98] transition-all"
            >
              Client Portal
            </button>

            <div className="flex items-center justify-between text-sm text-gray-400">
              <span>Awka, Anambra</span>
              <span className="w-1 h-1 rounded-full bg-gray-300" />
              <span>+234 707 111 5939</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </>
  )}
</AnimatePresence>
    </>
  );
}

export default AppNavigation;

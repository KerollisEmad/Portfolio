"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Menu, X } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/components/language-provider";

export function Header() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const { language, toggleLanguage } = useLanguage();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const initialTheme = savedTheme || "dark";

    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");

    // Handle scroll
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "experience",
      "projects",
      "skills",
      "contact",
    ];

    const updateActiveSection = () => {
      const markerY = 120;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= markerY && rect.bottom >= markerY) {
          setActiveSection(`#${id}`);
          return;
        }
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  const navItems = [
    { href: "#home", label: "Home", labelAr: "الرئيسية" },
    { href: "#about", label: "About", labelAr: "عني" },
    { href: "#experience", label: "Experience", labelAr: "الخبرة" },
    { href: "#projects", label: "Projects", labelAr: "المشاريع" },
    { href: "#skills", label: "Skills", labelAr: "المهارات" },
    { href: "#contact", label: "Contact", labelAr: "التواصل" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "py-1" : "py-2"
      }`}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="relative rounded-2xl border border-border/60 bg-background/50 backdrop-blur-xl">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/15 via-transparent to-violet-500/15 opacity-70 pointer-events-none" />
          <div className="relative flex items-center justify-between h-14 px-3 md:px-4">
            {/* Logo */}
            <Link
              href="#home"
              className="font-mono text-lg font-bold text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="text-primary">{"<"}</span>
              Dev
              <span className="text-primary">{"/>"}</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 rounded-full border border-border/60 bg-background/50 p-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        className="absolute inset-0 rounded-full bg-primary/10"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative z-10">
                      {language === "ar" ? item.labelAr : item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                onClick={toggleLanguage}
                className="rounded-full px-3 bg-background/40 border border-border/60 hover:bg-background/60"
                aria-label="Toggle language"
              >
                {language === "en" ? "AR" : "EN"}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full bg-background/40 border border-border/60 hover:bg-background/60"
                aria-label="Toggle theme"
              >
                {theme === "light" ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="md:hidden rounded-full bg-background/40 border border-border/60 hover:bg-background/60"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.nav
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="md:hidden overflow-hidden border-t border-border/60"
              >
                <div className="p-3">
                  <div className="flex flex-col gap-1">
                    {navItems.map((item) => {
                      const isActive = activeSection === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                            isActive
                              ? "bg-primary/10 text-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-background/60"
                          }`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {language === "ar" ? item.labelAr : item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

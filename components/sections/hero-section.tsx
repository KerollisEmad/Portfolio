"use client";

import { Button } from "@/components/ui/button";
import {
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Download,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useLanguage } from "@/components/language-provider";

export function HeroSection() {
  const { language } = useLanguage();
  const [currentTech, setCurrentTech] = useState(0);
  const technologies =
    language === "ar" ? ["React.js", "Next.js"] : ["React.js", "Next.js"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTech((prev) => (prev + 1) % technologies.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);

  const socialLinks = [
    { icon: Github, href: "https://github.com/KerollisEmad", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/kerollis-emad-2ba57a38a",
      label: "LinkedIn",
    },
    { icon: Mail, href: "mailto:Kerollis.emad.0@gmail.com", label: "Email" },
    {
      icon: MessageCircle,
      href: "https://wa.me/201055495620",
      label: "WhatsApp",
    },
  ];

  const floatingSymbols = [
    {
      symbol: "<>",
      top: "12%",
      left: "8%",
      duration: 8,
      delay: 0,
      size: "text-2xl md:text-3xl",
    },
    {
      symbol: "{}",
      top: "22%",
      right: "10%",
      duration: 10,
      delay: 0.5,
      size: "text-3xl md:text-4xl",
    },
    {
      symbol: "[]",
      top: "55%",
      left: "5%",
      duration: 9,
      delay: 1,
      size: "text-xl md:text-2xl",
    },
    {
      symbol: "()",
      top: "68%",
      right: "8%",
      duration: 11,
      delay: 1.5,
      size: "text-2xl md:text-3xl",
    },
    {
      symbol: "//",
      top: "38%",
      left: "15%",
      duration: 7,
      delay: 0.8,
      size: "text-lg md:text-xl",
    },
    {
      symbol: "=>",
      top: "18%",
      right: "22%",
      duration: 12,
      delay: 0.3,
      size: "text-xl md:text-2xl",
    },
    {
      symbol: ";</>",
      top: "75%",
      left: "18%",
      duration: 13,
      delay: 2,
      size: "text-lg md:text-xl",
    },
    {
      symbol: "#",
      top: "45%",
      right: "18%",
      duration: 9,
      delay: 1.2,
      size: "text-2xl md:text-3xl",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 px-4 overflow-hidden"
    >
      {/* Floating dev symbols */}
      {floatingSymbols.map((item, index) => (
        <motion.span
          key={index}
          className={`absolute font-mono font-bold text-primary/25 select-none pointer-events-none ${item.size}`}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
          }}
          animate={{
            x: [-20, 20, -20],
            y: [0, -10, 0, 10, 0],
            opacity: [0.2, 0.45, 0.2],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: item.delay,
          }}
        >
          {item.symbol}
        </motion.span>
      ))}

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6"
            >
              {language === "ar" ? "Available Now" : "Available Now"}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.3,
                ease: "easeOut",
              }}
              className="
    mx-auto
    flex
    w-full
    max-w-5xl
    flex-col
    items-center
    px-4
    text-center
    tracking-tight
  "
            >
              {/* Name */}
              <span
                className="
      block
      text-3xl
      font-bold
      leading-tight
      sm:text-4xl
      md:text-5xl
      lg:text-6xl
      xl:text-7xl
    "
              >
                {language === "ar" ? (
                  "كيرولس عماد"
                ) : (
                  <>
                    Hi, I'm <span className="text-primary">Kerollis Emad</span>
                  </>
                )}
              </span>

              {/* Job Title */}
              <span
                className="
      mt-2
      block
      text-2xl
      font-semibold
      leading-tight
      sm:mt-3
      sm:text-3xl
      md:text-4xl
      lg:text-5xl
    "
              >
                {language === "ar" ? (
                  "مطور واجهات أمامية"
                ) : (
                  <>
                    a{" "}
                    <span className="text-muted-foreground">
                      Frontend Developer
                    </span>
                  </>
                )}
              </span>

              {/* Technology */}
              <span
                className="
      mt-5
      flex
      h-10
      items-center
      justify-center
      sm:mt-6
      sm:h-12
      md:h-14
    "
              >
                {/* Separator */}
                <span
                  className="
        mr-2
        text-xl
        font-light
        text-muted-foreground/60
        sm:mr-3
        sm:text-2xl
        md:text-3xl
      "
                >
                  |
                </span>

                {/* Animated Technology */}
                <span
                  className="
        relative
        inline-grid
        min-w-[150px]
        justify-items-start
        overflow-hidden
        text-left
        sm:min-w-[190px]
        md:min-w-[230px]
        lg:min-w-[260px]
      "
                >
                  {/* Prevent layout shift */}
                  <span
                    aria-hidden="true"
                    className="
          invisible
          col-start-1
          row-start-1
          whitespace-nowrap
          text-xl
          font-semibold
          sm:text-2xl
          md:text-3xl
          lg:text-4xl
        "
                  >
                    TypeScript
                  </span>

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={currentTech}
                      initial={{
                        opacity: 0,
                        y: 18,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: -18,
                      }}
                      transition={{
                        duration: 0.4,
                        ease: "easeOut",
                      }}
                      className="
            col-start-1
            row-start-1
            whitespace-nowrap
            text-xl
            font-semibold
            text-primary
            sm:text-2xl
            md:text-3xl
            lg:text-4xl
          "
                    >
                      {technologies[currentTech]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 text-muted-foreground"
            >
              {language === "ar"
                ? "أبني تجارب رقمية احترافية"
                : "Building Digital Experiences"}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              {language === "ar"
                ? "شغوف بصناعة تطبيقات ويب جميلة وسريعة وسهلة الاستخدام، مع كود نظيف وتصميم حديث."
                : "Passionate about creating beautiful, accessible, and performant web applications with clean code and modern design principles."}
            </motion.p>
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
            >
              <Button size="lg" className="gap-2 text-base" asChild>
                <a href="/Kerollis_Emad_CV.pdf" download="Kerollis-Emad-CV.pdf">
                  <Download className="h-5 w-5" />
                  {language === "ar" ? "تحميل السيرة الذاتية" : "Download CV"}
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 text-base bg-transparent"
                asChild
              >
                <a href="#contact">
                  {language === "ar" ? "تواصل معي" : "Contact Me"}
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
            </motion.div>
            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex gap-4 justify-center lg:justify-start"
            >
              {socialLinks.map((social, index) => (
                <div key={index} className="relative">
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors block"
                    aria-label={social.label}
                    onMouseEnter={() => setHoveredSocial(index)}
                    onMouseLeave={() => setHoveredSocial(null)}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                  <AnimatePresence>
                    {hoveredSocial === index && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-foreground text-background text-sm rounded-md whitespace-nowrap pointer-events-none"
                      >
                        {social.label}
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-foreground rotate-45"></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex-1 flex justify-center lg:justify-end "
          >
            <motion.div
              className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 z-20"
              animate={{ y: [0, -12, 0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.div
                className="absolute inset-0 rounded-full bg-primary/25 blur-3xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.75, 0.4] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute inset-6 rounded-full bg-violet-500/20 blur-2xl"
                animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.35, 0.7, 0.35] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/50 shadow-2xl">
                <Image
                  src="/frontend-developer-portrait.png"
                  alt="Profile"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

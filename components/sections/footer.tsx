"use client"

import { Github, Linkedin, Mail, MessageCircle, InstagramIcon } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/components/language-provider"

export function Footer() {
  const { language } = useLanguage()
  const quickLinks = [
    { href: "#home", label: "Home", labelAr: "الرئيسية" },
    { href: "#about", label: "About", labelAr: "من أنا" },
    { href: "#experience", label: "Experience", labelAr: "الخبرات" },
    { href: "#projects", label: "Projects", labelAr: "المشاريع" },
    { href: "#skills", label: "Skills", labelAr: "المهارات" },
    { href: "#contact", label: "Contact", labelAr: "التواصل" },
  ]

  const socialLinks = [
    { icon: Github, href: "https://github.com/KerollisEmad", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/kerollis-emad-2ba57a38a", label: "LinkedIn" },
    { icon: Mail, href: "mailto:kerollis.emad.0@gmail.com", label: "Email" },
    { icon: MessageCircle, href: "https://wa.me/201055495620", label: "WhatsApp" },
    { icon: InstagramIcon, href: "https://www.instagram.com/kerollis.3mad?igsh=NHlseDhnOHFreXhm&utm_source=qr", label: "Instagram" },
  ]

  return (
    <footer className="bg-secondary/30 border-t border-border py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-3">{"<Dev />"}</h3>
            <p className="text-muted-foreground leading-relaxed">
              {language === "ar"
                ? "مطور واجهات أمامية أصنع تجارب ويب جميلة وعالية الأداء."
                : "Frontend Developer crafting beautiful and performant web experiences."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-3">{language === "ar" ? "روابط سريعة" : "Quick Links"}</h4>
            <nav className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {language === "ar" ? link.labelAr : link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold mb-3">{language === "ar" ? "تواصل" : "Connect"}</h4>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-background hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()}{" "}
            {language === "ar" ? "مطور واجهات أمامية. جميع الحقوق محفوظة." : "Frontend Developer. All rights reserved."}
          </p>
          <p className="mt-2">
            {language === "ar" ? "تم البناء باستخدام Next.js وTailwind CSS وFramer Motion" : "Built with Next.js, Tailwind CSS, and Framer Motion"}
          </p>
        </div>
      </div>
    </footer>
  )
}

"use client"

import { motion } from "framer-motion"
import { GraduationCap, MapPin, Phone, Mail, Briefcase, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { useLanguage } from "@/components/language-provider"

export function AboutSection() {
  const { language } = useLanguage()
  const infoItems = [
    { icon: GraduationCap, label: "Education", labelAr: "التعليم", value: "Computer Science", valueAr: "علوم الحاسوب" },
    { icon: Award, label: "Field", labelAr: "المجال", value: "Frontend Development", valueAr: "تطوير الواجهات" },
    { icon: Briefcase, label: "Projects", labelAr: "المشاريع", value: "10+ Completed", valueAr: "10+ مكتمل" },
    { icon: MapPin, label: "Location", labelAr: "الموقع", value: "Alexandria, Egypt", valueAr: "الإسكندرية, مصر" },
    { icon: Phone, label: "Phone", labelAr: "الهاتف", value: "+20 1055495620", valueAr: "+20 1055495620" },
    { icon: Mail, label: "Email", labelAr: "البريد الإلكتروني", value: "Kerollis.emad.0@gmail.com", valueAr: "Kerollis.emad.0@gmail.com" },
  ]

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{language === "ar" ? "من أنا" : "About Me"}</h2>
          <p className="text-muted-foreground text-lg">
            {language === "ar" ? "تعرف عليّ بشكل أفضل" : "Get to know me better"}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center lg:items-stretch">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative w-full min-h-[360px] h-[420px] md:h-[560px] lg:h-auto rounded-2xl overflow-hidden border border-border/60 shadow-xl"
          >
            <Image
              src="/developer-working-on-modern-workspace.jpg"
              alt={language === "ar" ? "من أنا" : "About Me"}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-balance">
              {language === "ar" ? "مطور واجهات أمامية" : "Frontend Developer"}
            </h3>
            <p className="text-muted-foreground mb-4 leading-relaxed text-pretty">
              {language === "ar"
                ? "خريج جديد من كلية تكنولوجيا المعلومات بجامعة المنيا (يوليو 2026). قضيت سنوات الجامعة في البناء والتطبيق العملي، وليس الدراسة النظرية فقط."
                : "Fresh graduate in Information Technology from Minia University (July 2026). I spent my college years actually building, not just studying."}
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed text-pretty">
              {language === "ar"
                ? "أنهيت دبلومة Frontend في Route Academy، ودرست كورس React المتقدم في Yahya Tech مع التركيز على أحدث الخصائص ودمج الذكاء الاصطناعي، كما تطوعت في GDG Minia كمطور واجهات لبناء المنصة الرسمية مع الفريق."
                : "Completed Route Academy's frontend diploma, took Yahya Tech's React course focusing on the latest features and AI integration, and volunteered at GDG Minia as a Frontend Developer building their official platform with the team."}
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed text-pretty">
              {language === "ar"
                ? "أنجزت مشاريع حقيقية باستخدام React وTypeScript وNext.js وTailwind CSS."
                : "Shipped real projects using React, TypeScript, Next.js, and Tailwind CSS."}
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed text-pretty">
              {language === "ar"
                ? "أهتم بالكود النظيف، وتجربة المستخدم الجيدة، وبناء حلول تعمل بكفاءة. حاليًا أبحث عن أول فرصة عمل كـ Frontend Developer."
                : "I care about clean code, good UI, and shipping things that work. Currently looking for my first frontend role."}
            </p>

            {/* Info Cards Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {infoItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-4 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground mb-1">{language === "ar" ? item.labelAr : item.label}</p>
                        <p className="font-semibold text-sm">{language === "ar" ? item.valueAr : item.value}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Code, Users } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function ExperienceSection() {
  const { language } = useLanguage()
  const experiences = [
    {
      role: "Frontend Developer Trainee",
      roleAr: "متدرب تطوير واجهات أمامية",
      company: "Route Academy",
      companyAr: "Route Academy",
      duration: "January 2025 - August 2025",
      durationAr: "يناير 2025 - أغسطس 2025",
      description:
        "Completed a comprehensive Frontend Development Diploma covering the full modern stack. Built multiple real-world projects at every stage — from design to JavaScript to full React applications. Gained hands-on experience with performance optimization, clean code structure, and project deployment.",
      descriptionAr:
        "أكملت دبلومة متكاملة في تطوير الواجهات تغطي المسار الحديث بالكامل. نفذت مشاريع واقعية في كل مرحلة من التصميم وحتى تطبيقات React الكاملة، مع خبرة عملية في تحسين الأداء وتنظيم الكود ونشر المشاريع.",
      technologies: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Redux", "Tailwind", "React Query"],
      icon: GraduationCap,
    },
    {
      role: "Frontend Developer (Volunteer)",
      roleAr: "مطور واجهات أمامية (متطوع)",
      company: "GDG Minia — Google Developer Groups",
      companyAr: "GDG Minia — مجموعات مطوري جوجل",
      duration: "October 2025 - June 2026",
      durationAr: "أكتوبر 2025 - يونيو 2026",
      description:
        "Volunteered as a Frontend Developer on the official GDG Minia platform (gdg-minia.space). Built the full project architecture from scratch and developed the complete Admin Dashboard including event management, team management, and the MTC module for managing student enrollment, tracks, and tasks. Collaborated with a frontend team and integrated all work into one cohesive production-level project.",
      descriptionAr:
        "تطوعت كمطور واجهات في المنصة الرسمية لـ GDG Minia. بنيت هيكل المشروع من الصفر وطورت لوحة تحكم كاملة لإدارة الفعاليات والفريق ووحدة MTC الخاصة بالطلاب والمسارات والمهام، مع تعاون كامل مع الفريق حتى خروج المشروع بشكل إنتاجي متكامل.",
      technologies: ["React", "Git", "GitHub","soft skills","teamwork", 'project management'],
      icon: Users,
    },
    {
      role: "Advanced React 19 Developer",
      roleAr: "مطور React 19 متقدم",
      company: "Yahya Tech",
      companyAr: "Yahya Tech",
      duration: "May 2026 - June 2026",
      durationAr: "مايو 2026 - يونيو 2026",
      description:
        "Completed an intensive React course focused on the latest React 19 features and modern AI-integrated development. Built 3 real-world projects using AI tools professionally, including connecting and working with AI APIs. Gained practical experience with modern development workflows and AI-assisted coding.",
      descriptionAr:
        "أنهيت تدريبًا مكثفًا في React 19 يركز على أحدث الخصائص ودمج الذكاء الاصطناعي. نفذت 3 مشاريع عملية باستخدام أدوات الذكاء الاصطناعي وواجهات API، واكتسبت خبرة قوية في أساليب التطوير الحديثة.",
      technologies: ["React 19", "TypeScript", "AI Integration", "Git"],
      icon: Code,
    },
  ]

  return (
    <section id="experience" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{language === "ar" ? "الخبرات" : "Experience"}</h2>
          <p className="text-muted-foreground text-lg">
            {language === "ar" ? "رحلتي في التعلم والتطوير" : "My learning and development journey"}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block"></div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative ${index % 2 === 0 ? "md:pr-[50%]" : "md:pl-[50%]"}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 top-6 w-4 h-4 bg-primary rounded-full border-4 border-background -translate-x-1/2 hidden md:block z-10"></div>

                <Card className="hover:shadow-xl transition-shadow ml-8 md:ml-0">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <exp.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-1">{language === "ar" ? exp.roleAr : exp.role}</CardTitle>
                        <p className="text-primary font-semibold">{language === "ar" ? exp.companyAr : exp.company}</p>
                        <p className="text-sm text-muted-foreground mt-1">{language === "ar" ? exp.durationAr : exp.duration}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {language === "ar" ? exp.descriptionAr : exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

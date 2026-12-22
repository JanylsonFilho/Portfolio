"use client"

import { Card } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"
import { ScrollReveal } from "@/components/scroll-reveal"

const skills = {
  languages: ["TypeScript", "JavaScript", "Python", "Java", "SQL", "Clojure"],
  frontend: ["React", "Next.js", "Vite", "TanStack Query", "Tailwind CSS", "Bootstrap 5", "HTML5", "CSS3"],
  backend: ["Node.js", "Express", "Spring Boot", "REST APIs", "Webhooks", "JWT", "Zod"],
  databases: ["PostgreSQL", "MySQL", "MongoDB", "Sequelize"],
  devops: ["AWS Lambda", "Amazon S3", "Serverless Framework", "Docker", "OpenShift", "CircleCI", "CI/CD", "Git"],
  practices: ["Jest", "Automated Testing", "SOLID", "Clean Code", "Scrum", "Kanban"],
}

export default function Skills() {
  const { t } = useLanguage()

  const skillCategories = [
    { title: t.skills.languages, skills: skills.languages },
    { title: t.skills.frontend, skills: skills.frontend },
    { title: t.skills.backend, skills: skills.backend },
    { title: t.skills.databases, skills: skills.databases },
    { title: t.skills.devops, skills: skills.devops },
    { title: t.skills.practices, skills: skills.practices },
  ]

  return (
    <section id="skills" className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.skills.title}</h2>
            <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-6" />
            <p className="text-lg text-muted-foreground">{t.skills.description}</p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, idx) => (
              <ScrollReveal key={idx} delay={idx * 70}>
                <Card className="p-6 h-full">
                  <h3 className="text-xl font-semibold mb-6 text-primary">{category.title}</h3>
                  <ul className="space-y-3">
                    {category.skills.map((skill, skillIdx) => (
                      <li key={skillIdx} className="flex items-center gap-3 text-muted-foreground">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

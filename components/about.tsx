'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { Wrench, LineChart, Globe } from 'lucide-react'
import Image from 'next/image'

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  const competencies = [
    {
      title: 'Automatisation E2E & API',
      subtitle: 'Frameworks sur mesure',
      icon: Wrench,
      gradient: 'from-blue-500 to-blue-600',
      bgLight: 'bg-blue-50',
      borderLight: 'border-blue-200/50',
      dotColor: 'bg-blue-500',
      description: 'Création de frameworks de test fiables, maintenables et intégrés aux pipelines CI/CD.',
      items: [
        'Cypress, Playwright, Selenium, Appium',
        'Tests web, API et mobile',
        'Frameworks from scratch',
        'Smoke tests & non-régression',
      ],
    },
    {
      title: 'Stratégie QA & Pilotage',
      subtitle: 'Indicateurs & priorisation',
      icon: LineChart,
      gradient: 'from-violet-500 to-purple-600',
      bgLight: 'bg-violet-50',
      borderLight: 'border-violet-200/50',
      dotColor: 'bg-violet-500',
      description: 'Structuration des campagnes de test, priorisation des risques et suivi des indicateurs qualité.',
      items: [
        'Plans de test Agile/Scrum',
        'KPI de couverture et qualité',
        'Gestion des anomalies',
        'Stratégie de non-régression',
      ],
    },
    {
      title: 'Accompagnement d\'équipe',
      subtitle: 'Coaching & intégration',
      icon: Globe,
      gradient: 'from-emerald-500 to-teal-600',
      bgLight: 'bg-emerald-50',
      borderLight: 'border-emerald-200/50',
      dotColor: 'bg-emerald-500',
      description: 'Intégration rapide dans les équipes produit, QA et développement pour améliorer les pratiques qualité.',
      items: [
        'Coaching QA/dev',
        'Support technique',
        'Reprise d\'environnements existants',
        'Méthodologie structurée',
      ],
    },
  ]

  const clients = [
    { name: 'M6 Publicité', logo: '/logo/m6-publicity-logo.png' },
    { name: 'Adobe Stock', logo: '/logo/adobe-stock-logo.png' },
    { name: 'HUBSIDE', logo: '/logo/hubside-logo.png' },
    { name: 'Weborama', logo: '/logo/weborama-logo.png' },
  ]

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-16 sm:py-20 lg:py-28 bg-white"
    >
      {/* Transition d'entrée depuis le Hero */}
      <div className="absolute top-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-b from-blue-50/30 to-white" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* === HEADER === */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs sm:text-sm font-medium text-primary bg-primary/10 px-3 py-1.5 rounded-full">
              À propos
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Qui suis-<span className="text-primary">je</span> ?
          </h2>
          
          <div className="max-w-4xl space-y-4">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Freelance QA Automation senior, j'aide les équipes produit et tech à sécuriser leurs livraisons grâce à une stratégie de test claire, pragmatique et automatisée.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              J'interviens aussi bien pour auditer un existant, créer un framework de test from scratch, automatiser des parcours E2E/API, intégrer les tests dans une pipeline CI/CD ou renforcer une stratégie de non-régression.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Avec plus de <span className="font-semibold text-foreground">11 ans d'expérience</span> sur des applications web, API et mobiles, j'ai accompagné des environnements exigeants comme{' '}
              <span className="font-medium text-foreground">M6 Publicité, Adobe Stock, HUBSIDE, Weborama ou Availpro</span>.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              <span className="font-semibold text-foreground">Mon objectif :</span> rendre la qualité mesurable, réduire les régressions et donner aux équipes un feedback rapide, fiable et exploitable.
            </p>
          </div>
        </motion.div>

        {/* === COMPETENCIES === */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {competencies.map((comp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative"
            >
              <div className={`relative h-full ${comp.bgLight} rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-7 border ${comp.borderLight} transition-all duration-300 group-hover:shadow-xl group-hover:shadow-${comp.dotColor}/5`}>
                
                {/* Icon */}
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br ${comp.gradient} flex items-center justify-center mb-4 sm:mb-5 shadow-lg shadow-${comp.dotColor}/20`}>
                  <comp.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">
                  {comp.title}
                </h3>
                <p className={`text-sm font-semibold bg-gradient-to-r ${comp.gradient} bg-clip-text text-transparent mb-3`}>
                  {comp.subtitle}
                </p>
                
                {/* Description */}
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                  {comp.description}
                </p>

                {/* List */}
                <ul className="space-y-2.5">
                  {comp.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-foreground/80">
                      <span className={`w-1.5 h-1.5 ${comp.dotColor} rounded-full mt-2 flex-shrink-0`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

       {/* Transition de sortie vers la section suivante */}
        <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-b from-white to-white pointer-events-none" />

        {/* Clients banner avec défilement horizontal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="relative mt-12 sm:mt-16 lg:mt-20 text-center bg-white py-10 sm:py-14"
        >
          <p className="text-xs sm:text-sm text-muted-foreground mb-8 sm:mb-10 font-medium tracking-wide uppercase">
            Ils m'ont fait confiance
          </p>
          
          {/* Conteneur du défilement */}
          <div className="relative w-full overflow-hidden">
            {/* Gradient de fondu sur les bords */}
            <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />
            
            {/* Piste de défilement */}
            <div className="flex gap-12 sm:gap-16 lg:gap-20 animate-scroll">
              {/* Première série de logos */}
              {clients.map((client) => (
                <div
                  key={client.name}
                  className="relative group flex-shrink-0"
                >
                  <div className="relative h-8 sm:h-10 lg:h-12 w-auto flex items-center">
                    <Image
                      src={client.logo}
                      alt={`Logo ${client.name}`}
                      width={0}
                      height={0}
                      sizes="(max-width: 640px) 120px, (max-width: 1024px) 140px, 160px"
                      className="h-full w-auto object-contain"
                      style={{ width: 'auto' }}
                    />
                  </div>
                  {/* Tooltip au survol */}
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                    {client.name}
                  </span>
                </div>
              ))}
              {/* Duplication pour l'effet infini */}
              {clients.map((client) => (
                <div
                  key={`${client.name}-duplicate`}
                  className="relative group flex-shrink-0"
                  aria-hidden="true"
                >
                  <div className="relative h-8 sm:h-10 lg:h-12 w-auto flex items-center">
                    <Image
                      src={client.logo}
                      alt={`Logo ${client.name}`}
                      width={0}
                      height={0}
                      sizes="(max-width: 640px) 120px, (max-width: 1024px) 140px, 160px"
                      className="h-full w-auto object-contain"
                      style={{ width: 'auto' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Styles pour l'animation de défilement */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}
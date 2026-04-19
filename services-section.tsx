'use client'

import { Palette, Code2, Zap } from 'lucide-react'

export function ServicesSection() {
  const services = [
    {
      icon: Palette,
      title: 'Website Design',
      description: 'Stunning, modern designs that capture your brand essence and engage visitors',
    },
    {
      icon: Code2,
      title: 'Website Development',
      description: 'Fast, scalable, and secure websites built with the latest technologies',
    },
    {
      icon: Zap,
      title: 'SEO Optimization',
      description: 'Optimize your online presence to rank higher and attract more customers',
    },
  ]

  return (
    <section id="services" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions to elevate your digital presence
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group p-8 rounded-xl bg-background border border-border hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all transform hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-accent/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
                  <Icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

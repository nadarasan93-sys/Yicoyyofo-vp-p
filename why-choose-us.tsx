'use client'

import { Check, Zap, Smartphone, Search, Sparkles } from 'lucide-react'

export function WhyChooseUs() {
  const reasons = [
    { icon: Zap, title: 'Fast Delivery', description: 'Quick turnaround without compromising quality' },
    { icon: Smartphone, title: 'Mobile Responsive', description: 'Perfect experience on all devices and screen sizes' },
    { icon: Search, title: 'SEO Friendly', description: 'Optimized for search engines from day one' },
    { icon: Sparkles, title: 'Premium Design Quality', description: 'Attention to detail in every pixel' },
  ]

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Why Choose Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We&apos;re committed to delivering excellence in every project
          </p>
        </div>

        {/* Grid of reasons */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <div
                key={index}
                className="p-6 rounded-xl bg-background border border-border hover:border-accent/50 transition-all group"
              >
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{reason.title}</h3>
                <p className="text-sm text-muted-foreground">{reason.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

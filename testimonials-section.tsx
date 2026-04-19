'use client'

import { Star } from 'lucide-react'

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Founder, Digital Innovation Co.',
      content: 'EliteWeb transformed our online presence completely. The attention to detail and professionalism was outstanding.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'CEO, Tech Ventures',
      content: 'We saw a 300% increase in leads within the first month of launching our new website. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Emma Rodriguez',
      role: 'Marketing Director, Global Solutions',
      content: 'The team delivered ahead of schedule and the final product exceeded all our expectations. True professionals.',
      rating: 5,
    },
  ]

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Client Testimonials</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our satisfied clients have to say
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 rounded-xl bg-background border border-border hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground mb-6 leading-relaxed">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author */}
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { Check, Crown } from 'lucide-react'

export function PricingSection() {
  const plans = [
    {
      name: 'Standard Plan',
      price: '₹4999',
      description: 'Perfect for getting started',
      features: ['1 Page Website', 'Basic Design', 'Mobile Responsive'],
      highlighted: false,
    },
    {
      name: 'Medium Plan',
      price: '₹7999',
      description: 'Great for growing businesses',
      features: ['3-5 Pages', 'Modern UI Design', 'SEO Ready'],
      highlighted: false,
    },
    {
      name: 'Premium Plan',
      price: '₹12999',
      priceNote: '+',
      description: 'For ambitious enterprises',
      features: ['Unlimited Pages', 'Advanced Animations', 'Full Custom Design'],
      highlighted: true,
    },
  ]

  return (
    <section id="pricing" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your business needs
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl transition-all transform hover:scale-105 ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-accent/20 to-accent/5 border-2 border-accent shadow-lg shadow-accent/20 md:scale-105'
                  : 'bg-background border border-border hover:border-accent/50'
              }`}
            >
              {/* Premium Badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="flex items-center gap-1 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    <Crown size={16} />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                  {plan.priceNote && <span className="text-accent text-2xl">{plan.priceNote}</span>}
                  <p className="text-muted-foreground text-sm mt-2">One-time payment</p>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 px-4 rounded-lg font-semibold mb-8 transition-all transform hover:scale-105 ${
                    plan.highlighted
                      ? 'bg-accent text-accent-foreground hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20'
                      : 'bg-background border border-accent text-accent hover:bg-accent/10'
                  }`}
                >
                  Get Started
                </button>

                {/* Features List */}
                <div className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

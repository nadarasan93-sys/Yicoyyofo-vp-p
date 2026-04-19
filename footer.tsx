'use client'

import { Github, Linkedin, Twitter } from 'lucide-react'
import Link from 'next/link'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center font-bold text-accent-foreground">
                E
              </div>
              <span className="text-lg font-bold text-foreground">EliteWeb</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Premium web design and development for businesses that want to stand out.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#services" className="text-muted-foreground hover:text-accent transition-colors text-sm">
                  Website Design
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-muted-foreground hover:text-accent transition-colors text-sm">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-muted-foreground hover:text-accent transition-colors text-sm">
                  SEO Optimization
                </Link>
              </li>
            </ul>
          </div>

          {/* Pricing */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Pricing</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#pricing" className="text-muted-foreground hover:text-accent transition-colors text-sm">
                  Standard Plan
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-muted-foreground hover:text-accent transition-colors text-sm">
                  Medium Plan
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-muted-foreground hover:text-accent transition-colors text-sm">
                  Premium Plan
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-card rounded-lg flex items-center justify-center text-muted-foreground hover:bg-accent/20 hover:text-accent transition-all"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-card rounded-lg flex items-center justify-center text-muted-foreground hover:bg-accent/20 hover:text-accent transition-all"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-card rounded-lg flex items-center justify-center text-muted-foreground hover:bg-accent/20 hover:text-accent transition-all"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border mb-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} EliteWeb. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-accent transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-accent transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

"use client"

import { GraduationCap, MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="bg-[#0A1F44] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-[#0A1F44]" />
              </div>
              <div>
                <h3 className="text-white font-serif text-lg font-bold">
                  Angels Palace
                </h3>
                <p className="text-[#D4AF37] text-xs tracking-wider uppercase">
                  International School
                </p>
              </div>
            </div>
            <p className="text-white/60 leading-relaxed max-w-md">
              Empowering young minds since 2006. We are committed to providing 
              world-class education that nurtures academic excellence, character 
              development, and global citizenship.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["About Us", "Academics", "Admissions", "Campus Life", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/60 hover:text-[#D4AF37] transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">
                  123 Education Avenue, Knowledge City, KC 12345
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="text-white/60 hover:text-[#D4AF37] transition-colors text-sm"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <a
                  href="mailto:admissions@angelspalace.edu"
                  className="text-white/60 hover:text-[#D4AF37] transition-colors text-sm"
                >
                  admissions@angelspalace.edu
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2026 Angels Palace International School. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/40 hover:text-[#D4AF37] transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-white/40 hover:text-[#D4AF37] transition-colors text-sm">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

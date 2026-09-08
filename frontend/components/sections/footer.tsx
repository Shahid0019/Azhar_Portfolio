import { Link } from "next-view-transitions";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-foreground/10 bg-background">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <p className="cinematic-text text-xl font-light text-foreground mb-4">
              CINEMA
            </p>
            <p className="text-foreground/60 text-sm font-light leading-relaxed">
              Crafting visual stories that move people emotionally while maintaining
              the highest production standards.
            </p>
          </div>

          <div>
            <p className="cinematic-text text-sm font-light text-foreground mb-4 uppercase">
              Quick Links
            </p>
            <ul className="space-y-2 text-sm text-foreground/60 font-light">
              <li>
                <a href="#projects" className="hover:text-foreground transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-foreground transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-foreground transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-foreground transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="cinematic-text text-sm font-light text-foreground mb-4 uppercase">
              Services
            </p>
            <ul className="space-y-2 text-sm text-foreground/60 font-light">
              <li>Cinematography</li>
              <li>Music Videos</li>
              <li>Commercial Shoots</li>
              <li>Brand Films</li>
            </ul>
          </div>

          <div>
            <p className="cinematic-text text-sm font-light text-foreground mb-4 uppercase">
              Connect
            </p>
            <ul className="flex flex-col gap-2 text-foreground/60">
              {/* Instagram */}
              <li>
                <Link
                  href="https://www.instagram.com/azharehmad?igsh=OW1lOXlpa3d6cnk0&utm_source=qr"
                  className="block flex items-center gap-2 hover:text-foreground hover:scale-110 transition-all duration-300"
                  aria-label="Instagram"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span className="">Instagram</span>
                </Link>
              </li>


              {/* YouTube */}
              <li>
                <Link
                  href="https://youtube.com/@azharehmed?si=HfxyO5e-YzJT3Lrv"
                  className="block flex items-center gap-2 hover:text-foreground hover:scale-110 transition-all duration-300"
                  aria-label="YouTube"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 7.1C2.3 7.8 2 9.4 2 12s.3 4.2.5 4.9a3 3 0 0 0 2.1 2.1C5.3 19.2 12 19.2 12 19.2s6.7 0 7.4-.2a3 3 0 0 0 2.1-2.1c.2-.7.5-2.3.5-4.9s-.3-4.2-.5-4.9a3 3 0 0 0-2.1-2.1C18.7 4.8 12 4.8 12 4.8s-6.7 0-7.4.2a3 3 0 0 0-2.1 2.1Z" />
                    <path d="m10 15 5-3-5-3v6Z" />
                  </svg>
                  <span className="">YouTube</span>
                </Link>
              </li>

              {/* whatsapp */}
              <li>
                <Link
                  href="https://wa.me/9797014877"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block flex items-center gap-2 hover:text-foreground hover:scale-110 transition-all duration-300"
                  aria-label="WhatsApp"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                  </svg>
                  <span className="">+91-9797014877</span>
                </Link>
              </li>
              {/* Email */}
              <li>
                <Link
                  href="mailto:azharadmad2034@gmail.com"
                  className="flex items-center gap-2 min-w-0 hover:text-foreground hover:scale-110 transition-all duration-300"
                  aria-label="Email"
                >
                  <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span className="break-all">azharadmad2034@gmail.com</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-foreground/50 font-light">
          <p>© {currentYear} Cinematographer. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
          <Link href="/admin/login" className="hover:text-foreground transition-colors text-xs">
            Admin Login
          </Link>
            <span className="hover:text-foreground transition-colors">
              @AzharCinematographer
            </span>

          </div>
        </div>
      </div>
    </footer>
  );
}

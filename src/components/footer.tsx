
import Link from "next/link"
import { Mail, Phone, Facebook, Instagram, MapPin } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/">
              <Image src="/Image/logo/image (3).png" alt="DFAC Logo" width={120} height={40} data-ai-hint="logo" />
            </Link>
            <p className="text-muted-foreground">Tu socio en construcción en Querétaro y el Bajío.</p>
            <div className="flex space-x-4">
                <Link href="https://www.facebook.com/profile.php?id=100083655130654" target="_blank" rel="noopener noreferrer" aria-label="Facebook DFAC Querétaro" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
                <Link href="https://www.instagram.com/queretarodfac/" target="_blank" rel="noopener noreferrer" aria-label="Instagram DFAC Querétaro" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
                <Link href="https://www.tiktok.com/@accesorios.dfac" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-muted-foreground hover:text-primary"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg></Link>
            </div>
            <div className="rounded-lg overflow-hidden border h-[180px] relative">
              <iframe
                title="Ubicación de DFAC Querétaro en Google Maps"
                src="https://maps.google.com/maps?q=DFAC+QUERETARO+Prol+Bernardo+Quintana+2481&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://www.google.com/maps/place/DFAC+QUERETARO/data=!4m2!3m1!1s0x0:0x6a0637a1ad6716ca?sa=X&ved=1t:2428&ictx=111"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-2 right-2 bg-white/95 text-primary font-semibold text-xs px-3 py-1.5 rounded-md shadow-md hover:bg-white transition"
              >
                Ver en Google Maps ↗
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Navegación</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Inicio</Link></li>
              <li><Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">Productos</Link></li>
              <li><Link href="/#catalog" className="text-muted-foreground hover:text-primary transition-colors">Catálogo</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">Nosotros</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors">Preguntas frecuentes</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contacto</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Contacto Querétaro</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start space-x-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                 <a
                   href="https://www.google.com/maps/place/DFAC+QUERETARO/data=!4m2!3m1!1s0x0:0x6a0637a1ad6716ca?sa=X&ved=1t:2428&ictx=111"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="hover:text-primary transition-colors"
                 >Prol. Bernardo Quintana 2481, Felipe Carrillo Puerto, 76113 Santiago de Querétaro, Qro.</a>
              </li>
              <li className="flex items-start space-x-2 text-muted-foreground">
                <Phone className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:4422517168" className="hover:text-primary transition-colors">442 251 7168</a>
                  <a href="tel:4422517169" className="hover:text-primary transition-colors">442 251 7169</a>
                  <a href="https://wa.me/524421550415" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">442 155 0415 <span className="text-xs text-muted-foreground">(WhatsApp)</span></a>
                  <a href="https://wa.me/525546134738" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">55 4613 4738 <span className="text-xs text-muted-foreground">(WhatsApp)</span></a>
                </div>
              </li>
              <li className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="h-5 w-5 text-primary" />
                <a href="mailto:ventas.qro.dfac@gmail.com" className="hover:text-primary transition-colors">ventas.qro.dfac@gmail.com</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Términos de Servicio</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Política de Privacidad</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} DFAC. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

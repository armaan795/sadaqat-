import { Outlet, Link, useLocation } from "react-router-dom";
import { Menu, X, Heart, MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "../lib/utils";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Prayer Times", path: "/prayer-times" },
  { name: "Events", path: "/events" },
  { name: "Classes", path: "/classes" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-mosque-green text-white/90 text-sm py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-mosque-gold" />
              123 Faith Road, London, UK
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-mosque-gold" />
              +44 20 1234 5678
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/donations" className="text-mosque-gold hover:text-white transition-colors font-medium">
              Zakat & Sadaqah
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled ? "bg-white shadow-md py-3" : "bg-white/95 backdrop-blur-sm py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-mosque-green rounded-full flex items-center justify-center">
              <span className="text-mosque-gold font-serif font-bold text-xl">S</span>
            </div>
            <div>
              <h1 className="font-serif font-bold text-xl text-mosque-green leading-tight">
                Sadakat
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-gray-500 font-medium">
                Community Centre
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-mosque-green",
                  location.pathname === link.path ? "text-mosque-green" : "text-gray-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/donations"
              className="bg-mosque-gold hover:bg-mosque-gold-light text-mosque-green font-semibold px-6 py-2.5 rounded-full transition-all flex items-center gap-2 shadow-sm"
            >
              <Heart className="w-4 h-4" />
              Donate Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-mosque-green p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-4 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "block py-2 text-lg font-medium",
                  location.pathname === link.path ? "text-mosque-green" : "text-gray-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/donations"
              className="bg-mosque-green text-white font-semibold px-6 py-3 rounded-lg text-center mt-2 flex items-center justify-center gap-2"
            >
              <Heart className="w-5 h-5 text-mosque-gold" />
              Donate Now
            </Link>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-mosque-green text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-mosque-green font-serif font-bold text-xl">S</span>
              </div>
              <div>
                <h2 className="font-serif font-bold text-xl text-white leading-tight">
                  Sadakat
                </h2>
                <p className="text-[10px] uppercase tracking-widest text-mosque-gold font-medium">
                  Community Centre
                </p>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              Serving the community through faith, unity, and knowledge. A welcoming space for all to learn, pray, and grow together.
            </p>
            <Link
              to="/donations"
              className="inline-flex items-center gap-2 text-mosque-gold hover:text-white font-medium transition-colors"
            >
              <Heart className="w-4 h-4" /> Support Our Mosque
            </Link>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-mosque-gold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_LINKS.slice(0, 5).map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/80 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-mosque-gold mb-6">Services</h3>
            <ul className="space-y-3">
              <li><Link to="/services" className="text-white/80 hover:text-white transition-colors text-sm">Nikah (Marriage)</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white transition-colors text-sm">Janazah (Funeral)</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white transition-colors text-sm">Counselling</Link></li>
              <li><Link to="/services" className="text-white/80 hover:text-white transition-colors text-sm">Shahadah</Link></li>
              <li><Link to="/classes" className="text-white/80 hover:text-white transition-colors text-sm">Qur'an Classes</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-mosque-gold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-mosque-gold shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm">123 Faith Road<br />London, UK<br />AB12 3CD</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-mosque-gold shrink-0" />
                <span className="text-white/80 text-sm">+44 20 1234 5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-mosque-gold shrink-0" />
                <span className="text-white/80 text-sm">info@sadakat.org.uk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Sadakat Community Centre. All rights reserved. Registered Charity No. 1234567.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-mosque-gold hover:text-mosque-green transition-all">
              <span className="sr-only">Facebook</span>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-mosque-gold hover:text-mosque-green transition-all">
              <span className="sr-only">Instagram</span>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Donate & WhatsApp */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        <a
          href="https://wa.me/442012345678"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          aria-label="Contact on WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
        </a>
        <Link
          to="/donations"
          className="w-14 h-14 bg-mosque-gold text-mosque-green rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          aria-label="Donate"
        >
          <Heart className="w-6 h-6 fill-current" />
        </Link>
      </div>
    </div>
  );
}

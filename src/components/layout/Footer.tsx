import { Link } from "react-router-dom"
import { Globe, MessageCircle, ExternalLink, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2">
            <img src={`${import.meta.env.BASE_URL}images/yolaila.png`} alt="YOLAILA" className="h-[120px] w-auto object-contain brightness-0 invert opacity-90" />
          </Link>
          <p className="text-sm text-slate-400 mt-4 leading-relaxed">
            Votre partenaire d'exception pour l'immobilier de luxe au Maroc. 
            Découvrez une sélection exclusive de propriétés prestigieuses.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Globe className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><MessageCircle className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><ExternalLink className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-serif font-medium mb-6">Propriétés</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/buy?category=Villa" className="hover:text-primary transition-colors">Villas de luxe</Link></li>
            <li><Link to="/buy?category=Appartement" className="hover:text-primary transition-colors">Appartements haut standing</Link></li>
            <li><Link to="/buy?category=Maison" className="hover:text-primary transition-colors">Maisons & Riads</Link></li>
            <li><Link to="/buy?category=Bureau" className="hover:text-primary transition-colors">Immobilier d'entreprise</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-serif font-medium mb-6">L'Agence</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/about" className="hover:text-primary transition-colors">À propos de nous</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors">Nos services premium</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Estimation immobilière</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-serif font-medium mb-6">Contact</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li>Bd Moulay Youssef</li>
            <li>Casablanca, Maroc</li>
            <li className="pt-2"><a href="tel:+212500000000" className="hover:text-primary transition-colors">+212 5 00 00 00 00</a></li>
            <li><a href="mailto:contact@agencepremium.ma" className="hover:text-primary transition-colors">contact@agencepremium.ma</a></li>
          </ul>
        </div>
      </div>
      
      <div className="container mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} L'Agence Premium. Tous droits réservés.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
          <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
        </div>
      </div>
    </footer>
  )
}

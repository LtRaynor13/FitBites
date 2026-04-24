export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-400 to-amber-400 flex items-center justify-center">
              <WaffleLogo />
            </div>
            <div>
              <p className="text-white font-black text-lg leading-tight">Fit Bites</p>
              <p className="text-xs text-gray-500">Protein Bar</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {[
              { href: '#', label: 'Inicio' },
              { href: '#menu', label: 'Menú' },
              { href: '#nosotros', label: 'Nosotros' },
              { href: '#contacto', label: 'Contacto' },
            ].map((link) => (
              <a key={link.href} href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="text-center md:text-right">
            <p className="text-xs">
              © {new Date().getFullYear()} Fit Bites. Todos los derechos reservados.
            </p>
            <p className="text-xs mt-1 text-gray-600">Hecho con ❤️ para los amantes del buen sabor</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function WaffleLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="18" height="18" rx="3" fill="white" fillOpacity="0.9" />
      <line x1="2" y1="7.5" x2="20" y2="7.5" stroke="#f59e0b" strokeWidth="1.5" />
      <line x1="2" y1="11" x2="20" y2="11" stroke="#f59e0b" strokeWidth="1.5" />
      <line x1="2" y1="14.5" x2="20" y2="14.5" stroke="#f59e0b" strokeWidth="1.5" />
      <line x1="7.5" y1="2" x2="7.5" y2="20" stroke="#f59e0b" strokeWidth="1.5" />
      <line x1="11" y1="2" x2="11" y2="20" stroke="#f59e0b" strokeWidth="1.5" />
      <line x1="14.5" y1="2" x2="14.5" y2="20" stroke="#f59e0b" strokeWidth="1.5" />
    </svg>
  );
}

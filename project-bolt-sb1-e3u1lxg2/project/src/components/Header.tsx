import { useState } from 'react';
import { Menu, X, ShoppingBag, LogIn, LogOut, User } from 'lucide-react';
import { User as UserType } from '../types';

interface HeaderProps {
  user: UserType | null;
  onLoginClick: () => void;
  onLogout: () => void;
}

export default function Header({ user, onLoginClick, onLogout }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '#menu', label: 'Menú' },
    { href: '#nosotros', label: 'Nosotros' },
    { href: '#contacto', label: 'Contacto' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-400 to-amber-400 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <WaffleLogo />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-black text-gray-800 tracking-tight">Fit Bite</span>
              <span className="text-[10px] font-medium text-rose-400 tracking-widest uppercase">Delicias Saludables</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-gray-600 hover:text-rose-500 transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-400 rounded-full group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://wa.me/1234567890?text=Hola%2C%20me%20gustar%C3%ADa%20hacer%20un%20pedido%20en%20Fit%20Bite"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gradient-to-r from-rose-400 to-amber-400 text-white text-sm font-bold px-4 py-2 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all"
            >
              <ShoppingBag size={16} />
              Ordenar por WhatsApp
            </a>
            {user ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-full">
                  <User size={14} className="text-rose-500" />
                  <span className="text-xs font-semibold text-rose-600 capitalize">{user.name}</span>
                  <span className="text-[10px] bg-rose-200 text-rose-700 px-1.5 py-0.5 rounded-full capitalize">{user.role}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="text-gray-400 hover:text-red-400 transition-colors p-1.5"
                  title="Cerrar sesión"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="flex items-center gap-2 border-2 border-rose-300 text-rose-500 text-sm font-bold px-4 py-1.5 rounded-full hover:bg-rose-50 transition-all"
              >
                <LogIn size={15} />
                Ingresar
              </button>
            )}
          </div>

          <button
            className="md:hidden p-2 text-gray-600 hover:text-rose-500 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-rose-100 px-4 py-4 flex flex-col gap-4 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base font-semibold text-gray-700 hover:text-rose-500 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/1234567890?text=Hola%2C%20me%20gustar%C3%ADa%20hacer%20un%20pedido%20en%20Fit%20Bite"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-rose-400 to-amber-400 text-white font-bold px-4 py-2.5 rounded-full shadow"
            onClick={() => setMenuOpen(false)}
          >
            <ShoppingBag size={16} />
            Ordenar por WhatsApp
          </a>
          {user ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <User size={14} className="text-rose-500" />
                <span className="text-sm font-semibold text-gray-700">{user.name}</span>
                <span className="text-xs bg-rose-100 text-rose-600 px-2 py-0.5 rounded-full capitalize">{user.role}</span>
              </div>
              <button onClick={() => { onLogout(); setMenuOpen(false); }} className="text-red-400 text-sm font-medium flex items-center gap-1">
                <LogOut size={14} /> Salir
              </button>
            </div>
          ) : (
            <button
              onClick={() => { onLoginClick(); setMenuOpen(false); }}
              className="flex items-center justify-center gap-2 border-2 border-rose-300 text-rose-500 font-bold px-4 py-2.5 rounded-full"
            >
              <LogIn size={15} />
              Ingresar
            </button>
          )}
        </div>
      )}
    </header>
  );
}

function WaffleLogo() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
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

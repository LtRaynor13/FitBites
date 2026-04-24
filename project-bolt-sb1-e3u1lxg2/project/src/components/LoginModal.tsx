import { useState } from 'react';
import { X, Eye, EyeOff, User, Shield } from 'lucide-react';
import { User as UserType, UserRole } from '../types';

interface LoginModalProps {
  onClose: () => void;
  onLogin: (user: UserType) => void;
}

const demoAccounts: Record<string, { password: string; role: UserRole; name: string }> = {
  'cliente@fitbite.mx': { password: '123456', role: 'cliente', name: 'María García' },
  'admin@fitbite.mx': { password: 'admin123', role: 'administrador', name: 'Admin Fit Bite' },
};

export default function LoginModal({ onClose, onLogin }: LoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      const account = demoAccounts[email.toLowerCase()];
      if (account && account.password === password) {
        onLogin({ name: account.name, email, role: account.role });
        onClose();
      } else {
        setError('Correo o contraseña incorrectos. Usa las cuentas demo.');
      }
      setLoading(false);
    }, 800);
  };

  const fillDemo = (type: 'cliente' | 'admin') => {
    if (type === 'cliente') {
      setEmail('cliente@fitbite.mx');
      setPassword('123456');
    } else {
      setEmail('admin@fitbite.mx');
      setPassword('admin123');
    }
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-rose-400 to-amber-400 px-8 pt-8 pb-12 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors p-1"
          >
            <X size={22} />
          </button>
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">🧇</span>
          </div>
          <h2 className="text-2xl font-black text-white text-center">Bienvenido a Fit Bite</h2>
          <p className="text-white/80 text-center text-sm mt-1">Inicia sesión para continuar</p>
        </div>

        <div className="-mt-6 px-8 pb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex gap-2 mb-6">
              <button
                type="button"
                onClick={() => fillDemo('cliente')}
                className="flex-1 flex items-center justify-center gap-2 border-2 border-rose-200 text-rose-600 text-xs font-bold py-2 rounded-xl hover:bg-rose-50 transition-colors"
              >
                <User size={14} />
                Demo Cliente
              </button>
              <button
                type="button"
                onClick={() => fillDemo('admin')}
                className="flex-1 flex items-center justify-center gap-2 border-2 border-amber-200 text-amber-600 text-xs font-bold py-2 rounded-xl hover:bg-amber-50 transition-colors"
              >
                <Shield size={14} />
                Demo Admin
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5">Correo electrónico</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="correo@ejemplo.com"
                  required
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5">Contraseña</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-400 transition-colors pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl px-4 py-3 font-medium">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-rose-500 to-amber-500 text-white font-bold py-3 rounded-xl hover:opacity-90 transition-all shadow-md disabled:opacity-60 disabled:cursor-not-allowed mt-1"
              >
                {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
              </button>
            </form>

            <div className="mt-4 p-3 bg-gray-50 rounded-xl">
              <p className="text-[11px] text-gray-500 font-medium text-center mb-1">Cuentas demo disponibles:</p>
              <div className="flex flex-col gap-1">
                <p className="text-[11px] text-gray-500 text-center">
                  <span className="font-bold text-rose-500">Cliente:</span> cliente@fitbite.mx / 123456
                </p>
                <p className="text-[11px] text-gray-500 text-center">
                  <span className="font-bold text-amber-500">Admin:</span> admin@fitbite.mx / admin123
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

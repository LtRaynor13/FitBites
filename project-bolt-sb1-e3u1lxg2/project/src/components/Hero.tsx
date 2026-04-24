import { ShoppingBag, Star, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-rose-50 via-amber-50 to-pink-50 pt-16">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-rose-200 rounded-full opacity-30 blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-80 h-80 bg-amber-200 rounded-full opacity-30 blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-pink-200 rounded-full opacity-30 blur-3xl" />
        <FloatingElements />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-sm border border-rose-100 w-fit">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs font-semibold text-gray-600">+200 clientes felices</span>
            </div>

            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-800 leading-tight tracking-tight">
                Saborea lo{' '}
                <span className="relative">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-500">
                    mejor
                  </span>
                  <span className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-rose-400 to-amber-400 rounded-full" />
                </span>
                <br />
                de cada bocado
              </h1>
            </div>

            <p className="text-lg text-gray-500 leading-relaxed max-w-md">
              Waffles, muffins, galletas y shakes artesanales preparados con ingredientes pensados para tu bienestar. Todo hecho con dedicación en <strong className="text-rose-500">Fit Bites</strong>.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/1234567890?text=Hola%2C%20me%20gustar%C3%ADa%20hacer%20un%20pedido%20en%20Fit%20Bite"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-bold px-7 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all text-base"
              >
                <WhatsAppIcon />
                Ordenar por WhatsApp
              </a>
              <a
                href="#menu"
                className="flex items-center gap-2 bg-white text-gray-700 font-bold px-7 py-4 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition-all border border-gray-100 text-base"
              >
                <ShoppingBag size={18} />
                Ver Menú
              </a>
            </div>

            <div className="flex items-center gap-8 pt-2">
              {[
                { num: '20+', label: 'Productos' },
                { num: '7', label: 'Categorías' },
                { num: '100%', label: 'Artesanal' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-2xl font-black text-gray-800">{stat.num}</span>
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex justify-center items-center relative">
            <div className="relative w-[420px] h-[420px]">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-200 to-amber-200 rounded-[40%_60%_60%_40%/40%_40%_60%_60%] opacity-60 blur-sm" />
              <img
                src="https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Waffle delicioso"
                className="relative w-full h-full object-cover rounded-[40%_60%_60%_40%/40%_40%_60%_60%] shadow-2xl"
              />
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-rose-50">
                <span className="text-2xl">🧇</span>
                <div>
                  <p className="text-xs font-bold text-gray-800">Waffle del día</p>
                  <p className="text-xs text-rose-500 font-semibold">¡Recién hecho!</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-amber-50">
                <span className="text-2xl">🧋</span>
                <div>
                  <p className="text-xs font-bold text-gray-800">Waffle Dulce</p>
                  <p className="text-xs text-amber-500 font-semibold">S/ 23</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
        <span className="text-xs text-gray-400 font-medium">Explorar</span>
        <ChevronDown size={18} className="text-gray-400" />
      </div>
    </section>
  );
}

function FloatingElements() {
  const items = [
    { emoji: '🧁', top: '15%', left: '5%', size: 'text-3xl', delay: '0s' },
    { emoji: '🍪', top: '70%', left: '8%', size: 'text-2xl', delay: '0.5s' },
    { emoji: '🥤', top: '20%', right: '5%', size: 'text-3xl', delay: '1s' },
    { emoji: '🍓', top: '60%', right: '10%', size: 'text-2xl', delay: '1.5s' },
    { emoji: '✨', top: '40%', left: '2%', size: 'text-xl', delay: '0.8s' },
  ];

  return (
    <>
      {items.map((item, i) => (
        <div
          key={i}
          className={`absolute ${item.size} opacity-40 animate-float`}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            animationDelay: item.delay,
          }}
        >
          {item.emoji}
        </div>
      ))}
    </>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

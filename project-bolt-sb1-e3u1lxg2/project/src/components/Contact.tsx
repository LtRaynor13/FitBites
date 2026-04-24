import { MapPin, Clock, Phone, Instagram, Facebook } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-rose-100 text-rose-600 text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase">
            Contáctanos
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-800 leading-tight">
            Estamos para{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-500">
              servirte
            </span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg max-w-xl mx-auto">
            ¿Tienes preguntas o quieres hacer un pedido especial? ¡Escríbenos!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 flex flex-col gap-5">
            {[
              {
                icon: MapPin,
                color: 'bg-rose-100 text-rose-500',
                title: 'Ubicación',
                lines: ['Av. Los Pumas 375', 'Chorrillos 15064'],
              },
              {
                icon: Clock,
                color: 'bg-amber-100 text-amber-500',
                title: 'Horarios',
                lines: ['Lun – Dom: 8:00 – 22:00'],
              },
              {
                icon: Phone,
                color: 'bg-emerald-100 text-emerald-500',
                title: 'Teléfono / WhatsApp',
                lines: ['+51 915 369 852'],
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 bg-gray-50 rounded-2xl p-5 border border-gray-100">
                <div className={`w-11 h-11 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0`}>
                  <item.icon size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-sm mb-1">{item.title}</p>
                  {item.lines.map((line) => (
                    <p key={line} className="text-gray-500 text-sm">{line}</p>
                  ))}
                </div>
              </div>
            ))}

            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
              <p className="font-bold text-gray-800 text-sm mb-3">Síguenos</p>
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/fitbites.proteinbar/"
                  target="blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-transform shadow-sm"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://www.tiktok.com/@fitbites.proteinbar"
                  target="blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-transform shadow-sm"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="https://wa.me/1234567890"
                  target="blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-green-500 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-transform shadow-sm"
                >
                  <WhatsAppIcon />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-gradient-to-br from-rose-50 to-amber-50 rounded-3xl p-8 border border-rose-100">
            <h3 className="text-xl font-black text-gray-800 mb-6">Envíanos un mensaje</h3>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5">Nombre</label>
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5">Correo</label>
                  <input
                    type="email"
                    placeholder="tu@correo.com"
                    className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-400 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5">Asunto</label>
                <input
                  type="text"
                  placeholder="¿En qué podemos ayudarte?"
                  className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-400 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5">Mensaje</label>
                <textarea
                  rows={4}
                  placeholder="Escribe tu mensaje aquí..."
                  className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-400 transition-colors resize-none"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all"
                >
                  Enviar Mensaje
                </button>
                <a
                  href="https://wa.me/1234567890?text=Hola%20Fit%20Bite%2C%20tengo%20una%20consulta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border-2 border-emerald-400 text-emerald-600 font-bold py-3 px-5 rounded-xl hover:bg-emerald-50 transition-colors"
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

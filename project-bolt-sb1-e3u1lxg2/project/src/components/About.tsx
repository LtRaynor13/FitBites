import { Heart, Award, Leaf, Clock } from 'lucide-react';

const features = [
  {
    icon: Heart,
    title: 'Hecho con Amor',
    desc: 'Cada producto es preparado con dedicación y atención a cada detalle.',
    bg: 'bg-yellow-200',
    iconColor: 'text-black-400'
  },
  {
    icon: Award,
    title: 'Calidad Premium',
    desc: 'Usamos ingredientes de alta calidad para lograr un sabor excepcional en cada bocado.',
    bg: 'bg-yellow-200',
    iconColor: 'text-black-400'
  },
  {
    icon: Leaf,
    title: 'Ingredientes Naturales',
    desc: 'Seleccionamos productos frescos y naturales para ofrecer opciones más saludables.',
    bg: 'bg-yellow-200',
    iconColor: 'text-black-400'
  },
  {
    icon: Clock,
    title: 'Preparación Rápida',
    desc: 'Tu pedido listo en minutos, siempre fresco y recién preparado.',
    bg: 'bg-yellow-200',
    iconColor: 'text-black-400'
  },
];

export default function About() {
  return (
    <section id="nosotros" className="py-20 bg-gradient-to-br from-rose-50 via-white to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block bg-amber-100 text-amber-600 text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase">
              Nuestra Historia
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-800 leading-tight mb-6">
              Más que un{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-500">
                sabor
              </span>
              , una experiencia
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
                En <strong className="text-yellow-500">Fit Bites</strong> nos dedicamos a crear snacks y bebidas saludables elaborados de forma artesanal, combinando sabor y nutrición en cada producto.
                Nuestro objetivo es ofrecer opciones deliciosas que se adapten a un estilo de vida activo, sin ingredientes procesados ni excesos innecesarios.
                Creemos que comer saludable no tiene por qué ser aburrido, por eso cuidamos cada detalle en la preparación de nuestros productos.
            </p>
            <div className="flex flex-wrap gap-6">
              {[
                { num: '1+', label: 'Años de experiencia' },
                { num: '200+', label: 'Clientes felices' },
                { num: '20+', label: 'Productos únicos' },
              ].map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-3xl font-black text-gray-800">{s.num}</span>
                  <span className="text-xs text-gray-500 font-medium">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-50"
              >
                <div className={`w-11 h-11 rounded-xl ${f.bg} flex items-center justify-center mb-3`}>
                  <f.icon size={22} className='f.iconColor' />
                </div>
                <h3 className="font-bold text-gray-800 text-sm mb-1.5">{f.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

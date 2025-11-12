import { Award, Briefcase, GraduationCap } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Briefcase, label: 'Años de Experiencia', value: '3' },
    { icon: Award, label: 'Proyectos Completados', value: '20+' },
    { icon: GraduationCap, label: 'Certificaciones', value: '10+' },
  ];

  return (
    <section id="sobre-mí" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Sobre Mí</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/images/imagen_Kevin2.jpg"
              alt="Kevin Desarrollador"
              className="rounded-2xl shadow-lg w-full h-96 object-cover"
            />
          </div>
          <div>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Soy un desarrollador con una pasión especial por crear interfaces de usuario
              intuitivas y experiencias digitales memorables. Mi enfoque combina habilidades técnicas
              sólidas con un ojo agudo para el diseño y la usabilidad.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Algunas de las tecnologias principales en la que me especializo son React, Node.js, y tecnologías modernas de                     desarrollo web. Disfruto trabajando en equipos ágiles donde puedo contribuir con mi experiencia en frontend,                      siempre buscando la mejor solución para cada desafío.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
                  <stat.icon className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

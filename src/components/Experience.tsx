import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: 'Senior Full Stack Developer',
      company: 'TechCorp Solutions',
      period: '2022 - Presente',
      description:
        'Liderando el desarrollo de aplicaciones web escalables usando React, Node.js y PostgreSQL. Mentoreo a desarrolladores junior y colaboro en la arquitectura de sistemas.',
      achievements: [
        'Implementé una arquitectura de microservicios que redujo el tiempo de carga en 40%',
        'Lideré un equipo de 5 desarrolladores en proyectos críticos',
        'Optimicé el rendimiento de la aplicación principal mejorando el Core Web Vitals',
      ],
    },
    {
      title: 'Frontend Developer',
      company: 'StartupHub',
      period: '2019 - 2020',
      description:
        'Creación de interfaces de usuario responsivas y accesibles. Trabajo colaborativo con diseñadores UX/UI.',
      achievements: [
        'Rediseñé la plataforma principal mejorando la UX en un 60%',
        'Implementé un sistema de diseño reutilizable',
        'Aumenté la velocidad de desarrollo de nuevas features en 30%',
      ],
    },
  ];

  return (
    <section id="experiencia" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Experiencia Profesional</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.title}</h3>
                  <div className="flex items-center gap-2 text-blue-600 mb-3">
                    <Briefcase size={20} />
                    <span className="font-semibold">{exp.company}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-500 bg-gray-100 px-4 py-2 rounded-lg">
                  <Calendar size={18} />
                  <span className="font-medium">{exp.period}</span>
                </div>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">{exp.description}</p>
              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-semibold text-gray-900 mb-3">Logros Destacados:</h4>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-gray-600">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

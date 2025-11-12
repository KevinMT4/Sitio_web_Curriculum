import { Code, Database, Layout, Server } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      icon: Code,
      title: 'Frontend',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Vue.js', 'HTML5/CSS3'],
    },
    {
      icon: Server,
      title: 'Backend',
      skills: ['Node.js', 'Express', 'Python'],
    },
    {
      icon: Database,
      title: 'Base de Datos',
      skills: ['PostgreSQL', 'MongoDB', 'Supabase', 'MySQL'],
    },
    {
      icon: Layout,
      title: 'Herramientas',
      skills: ['Git', 'Docker', 'AWS', 'CI/CD', 'Figma'],
    },
  ];

  return (
    <section id="habilidades" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Habilidades Técnicas</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center mb-4">
                <category.icon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, idx) => (
                  <li
                    key={idx}
                    className="text-gray-700 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl">
            <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
            <div className="text-gray-700">Tecnologías Dominadas</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl">
            <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
            <div className="text-gray-700">Clientes Satisfechos</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl">
            <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
            <div className="text-gray-700">Aprendizaje Continuo</div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'kevinmurilllo04@gmail.com',
      link: 'mailto:kevinmurilllo04@gmail.com',
    },
    {
      icon: Phone,
      label: 'Teléfono',
      value: '+52 618 291 0061',
      link: 'tel:+526182910061',
    },
    {
      icon: MapPin,
      label: 'Ubicación',
      value: 'Durango, México',
      link: 'https://maps.google.com',
    },
  ];

  return (
    <section id="contacto" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Contacto</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            ¿Tienes un proyecto en mente? Me encantaría escuchar sobre él. ¡Trabajemos juntos!
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <info.icon className="text-white" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">{info.label}</div>
                    <div className="text-gray-600">{info.value}</div>
                  </div>
                </a>
              ))}
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6">
              <h4 className="font-bold text-gray-900 mb-3">Disponibilidad</h4>
              <p className="text-gray-600 leading-relaxed">
                Actualmente disponible para proyectos freelance y oportunidades de colaboración.
                Respondo a todas las consultas en un plazo de 24-48 horas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

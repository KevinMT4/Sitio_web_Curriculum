import { Github, Linkedin, Mail, MapPin, Instagram } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              Hola, soy
              <span className="block bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Kevin Murillo
              </span>
            </h2>
            <p className="text-2xl text-gray-600 mb-6">
              Desarrollador Full Stack & Diseñador UX/UI
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-2xl">
              Apasionado por crear experiencias digitales excepcionales que combinan diseño elegante
              con código limpio y eficiente. Con más de 3 años transformando ideas en soluciones innovadoras.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-4 mb-8">
              <MapPin size={20} className="text-blue-600" />
              <span className="text-gray-600">Durango, México</span>
            </div>
            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href="https://github.com/KevinMT4"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/kevin-murillo-996856398"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:kevinmurilllo04@gmail.com"
                className="p-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
              >
                <Mail size={24} />
              </a>
              <a
                href="https://www.instagram.com/kmt04.sp?igsh=MTB2NnczaGE0MzF5MQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
              >
                <Instagram size={24} />
              </a>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-2xl opacity-30"></div>
              <img
                src="/images/imagen_Kevin1.jpg"
                alt="Kevin Murillo"
                className="relative rounded-2xl shadow-2xl w-full max-w-md h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

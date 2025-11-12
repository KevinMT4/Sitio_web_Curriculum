import { Play } from 'lucide-react';

export default function Video() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Conóceme Mejor</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Un breve video sobre mi enfoque de trabajo, filosofía de desarrollo y lo que me apasiona
            de la tecnología.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-500 to-cyan-500 aspect-video">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg hover:scale-110 transition-transform cursor-pointer">
                  <Play className="text-blue-600 ml-1" size={32} />
                </div>
                <p className="text-white text-lg font-medium">
                  Video de presentación profesional
                </p>
                <p className="text-blue-100 text-sm mt-2">
                  Duración: 2:30 minutos
                </p>
              </div>
            </div>
            <video
              className="w-full h-full object-cover opacity-30"
              poster=""
              controls
            >
              <source src="" type="video/mp4" />
              Tu navegador no soporta el elemento de video.
            </video>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">Pasión</div>
              <p className="text-gray-600">Por la innovación y el código limpio</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">Compromiso</div>
              <p className="text-gray-600">Con la excelencia en cada proyecto</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">Creatividad</div>
              <p className="text-gray-600">Para soluciones únicas y efectivas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

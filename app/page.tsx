'use client';

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-red-50 via-pink-50 to-red-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-2xl p-8 md:p-12 border-4 border-red-200">
        {/* Decoración superior */}
        <div className="flex justify-center mb-8">
          <div className="text-6xl animate-bounce">❤️</div>
        </div>

        {/* Contenido de la carta */}
        <div className="space-y-6 text-gray-800">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-red-600 mb-8">
            Feliz 6 meses mi amor ♥
          </h1>

          <div className="space-y-4 text-lg md:text-xl leading-relaxed">
            <p className="text-center font-medium text-gray-700">
              Hoy celebramos medio año juntos, y quiero que sepas lo especial que eres para mí.
            </p>

            <p className="indent-8">
              Gracias por estos 6 meses increíbles, por cada sonrisa, cada momento compartido, 
              cada abrazo y cada palabra de amor. Has llenado mis días de felicidad y mi corazón 
              de alegría.
            </p>

            <p className="indent-8">
              Gracias por ser tú, por tu paciencia, tu cariño y por elegirme cada día. 
              Estos meses a tu lado han sido maravillosos, y apenas es el comienzo de nuestra historia.
            </p>

            <p className="indent-8">
              Te amo hoy y siempre, y espero con ansias todos los meses y años que vienen a tu lado.
            </p>

            <p className="text-center mt-8 text-2xl font-semibold text-red-500">
              Con todo mi amor ♥
            </p>
          </div>
        </div>

        {/* Decoración inferior */}
        <div className="flex justify-center gap-4 mt-8 text-4xl">
          <span className="animate-pulse">💕</span>
          <span className="animate-pulse delay-100">💖</span>
          <span className="animate-pulse delay-200">💕</span>
        </div>
      </div>
    </div>
  );
}

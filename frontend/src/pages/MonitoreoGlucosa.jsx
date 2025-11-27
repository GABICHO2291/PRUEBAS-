import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ArrowLeft, Activity, Calendar, AlertCircle } from 'lucide-react';

const MonitoreoGlucosa = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src="https://customer-assets.emergentagent.com/job_shared-diabetes/artifacts/bws3kpgv_image.png"
                alt="Logo Diabetes Care HVQ"
                className="w-16 h-16 object-contain"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Diabetes Care HVQ</h1>
                <p className="text-sm text-gray-600">Bienvenido, {sessionStorage.getItem('userName')}</p>
              </div>
            </div>
            <img
              src="https://customer-assets.emergentagent.com/job_shared-diabetes/artifacts/ecn6sy7l_image.png"
              alt="Hospital Vozandes Quito"
              className="h-12 object-contain"
            />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button
          variant="ghost"
          onClick={() => navigate('/control')}
          className="mb-8 text-green-600 hover:text-green-700 hover:bg-green-50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a Técnicas de Control
        </Button>

        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-2xl shadow-lg">
              <Activity className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            🔍 ¿Cómo se controla el azúcar en la sangre?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Para manejar bien la diabetes tipo 2, es muy importante vigilar los niveles de azúcar en la sangre. Esto permite saber si el tratamiento (comida, ejercicios o medicinas) está funcionando correctamente.
          </p>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-6 mb-8">
          <h3 className="font-bold text-gray-900 text-lg mb-2">
            Hay dos formas principales de control:
          </h3>
        </div>

        <div className="space-y-8">
          {/* Control en casa */}
          <Card className="border-2 border-green-200">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                1️⃣ Control en casa con glucómetro (autocontrol capilar)
              </h3>

              <div className="space-y-4 mb-6">
                <p className="text-gray-700 leading-relaxed flex items-start gap-3">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Se realiza con un aparato pequeño llamado glucómetro.</span>
                </p>
                <p className="text-gray-700 leading-relaxed flex items-start gap-3">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Se pincha suavemente el dedo con una aguja pequeña (lanceta) para sacar una gota de sangre.</span>
                </p>
                <p className="text-gray-700 leading-relaxed flex items-start gap-3">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Se coloca esa gota en una tira reactiva y el glucómetro muestra el nivel de azúcar.</span>
                </p>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-r-xl p-6 mb-6">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-yellow-600" />
                  📌 ¿Cada cuánto se debe hacer?
                </h4>
                <ul className="space-y-2">
                  <li className="text-gray-700 flex items-start gap-3">
                    <span className="text-yellow-600 mt-1">•</span>
                    <span>Depende del tratamiento y de lo que indique su médico.</span>
                  </li>
                  <li className="text-gray-700 flex items-start gap-3">
                    <span className="text-yellow-600 mt-1">•</span>
                    <span>Si usa insulina, probablemente deba medir su azúcar con más frecuencia (a veces todos los días).</span>
                  </li>
                  <li className="text-gray-700 flex items-start gap-3">
                    <span className="text-yellow-600 mt-1">•</span>
                    <span>Si su nivel de azúcar es estable, una vez por semana puede ser suficiente.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-xl p-6 mb-4">
                <p className="text-gray-800 mb-3">
                  <span className="font-semibold">💬 Es importante</span> comentar con su médico o enfermera cuándo y cuántas veces debe hacerse este control.
                </p>
                <p className="text-gray-800">
                  <span className="font-semibold">✔️ Según los resultados,</span> el profesional puede ajustar su comida, su actividad física o sus medicamentos.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* HbA1c */}
          <Card className="border-2 border-purple-200">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                2️⃣ Hemoglobina glicosilada (HbA1c)
              </h3>

              <div className="space-y-4 mb-6">
                <p className="text-gray-700 leading-relaxed flex items-start gap-3">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Es un examen de sangre que mide cómo ha estado su azúcar durante los últimos 3 meses.</span>
                </p>
                <p className="text-gray-700 leading-relaxed flex items-start gap-3">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>No cambia todos los días como el glucómetro, por eso es más útil para ver el control a largo plazo.</span>
                </p>
                <p className="text-gray-700 leading-relaxed flex items-start gap-3">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Se hace con una muestra de sangre en ayunas.</span>
                </p>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-r-xl p-6">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-yellow-600" />
                  📌 ¿Cada cuánto se debe hacer?
                </h4>
                <ul className="space-y-2">
                  <li className="text-gray-700 flex items-start gap-3">
                    <span className="text-yellow-600 mt-1">•</span>
                    <span>Por lo general, 2 veces al año si la diabetes está controlada.</span>
                  </li>
                  <li className="text-gray-700 flex items-start gap-3">
                    <span className="text-yellow-600 mt-1">•</span>
                    <span>Si hay cambios en el tratamiento o el azúcar está muy alto, el médico puede pedirlo más seguido.</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mensaje final */}
        <div className="mt-8 bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">✅ Recuerde:</h3>
          <div className="space-y-3 text-lg">
            <p className="text-green-50">
              Estos controles ayudan a prevenir complicaciones y mantener su salud estable.
            </p>
            <p className="text-green-50">
              Lleve siempre un registro o muéstrele los resultados al médico en sus controles.
            </p>
            <p className="text-white font-semibold text-xl">
              ¡Usted también puede tomar el control de su salud con pequeñas acciones cada día!
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MonitoreoGlucosa;

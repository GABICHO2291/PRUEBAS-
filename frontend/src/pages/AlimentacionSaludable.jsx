import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ArrowLeft, Apple, CheckCircle, XCircle, Clock, Users } from 'lucide-react';

const AlimentacionSaludable = () => {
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

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
              <Apple className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            🥗 Alimentación Saludable
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Guía práctica de alimentación para el control de la diabetes
          </p>
        </div>

        <div className="space-y-8">
          {/* Sección 1 */}
          <Card className="border-2 border-green-200">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                1. ¿Por qué es importante la alimentación en la diabetes?
              </h3>
              <p className="text-lg text-gray-700 mb-4">Comer bien ayuda a:</p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Mantener el azúcar (glucosa) en sangre en un rango seguro.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Cuidar el corazón, los riñones y la vista.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Tener más energía para las actividades diarias.</span>
                </li>
              </ul>
              <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-6">
                <p className="text-gray-800 font-semibold">
                  No es una "dieta estricta", es aprender a elegir mejor los alimentos y la cantidad.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Sección 2 - El Plato Saludable */}
          <Card className="border-2 border-green-200">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                2. El "plato saludable" para la diabetes
              </h3>
              <p className="text-lg text-gray-700 mb-6">Imagina tu plato de almuerzo o cena:</p>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {/* Verduras */}
                <div className="bg-green-50 border-2 border-green-300 rounded-xl p-6">
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2">🥦</div>
                    <h4 className="text-xl font-bold text-gray-900">La mitad del plato (50%)</h4>
                  </div>
                  <p className="text-gray-700 font-semibold mb-3">Verduras sin mucho almidón:</p>
                  <p className="text-gray-700 text-sm mb-3">
                    Lechuga, espinaca, brócoli, coliflor, pepino, tomate, zanahoria, col, vainitas, pimiento.
                  </p>
                  <div className="bg-green-100 rounded-lg p-3">
                    <p className="text-sm text-gray-800">
                      <span className="font-semibold">Tip:</span> mientras más colores de verduras, mejor.
                    </p>
                  </div>
                </div>

                {/* Proteína */}
                <div className="bg-orange-50 border-2 border-orange-300 rounded-xl p-6">
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2">🍗</div>
                    <h4 className="text-xl font-bold text-gray-900">Un cuarto del plato (25%)</h4>
                  </div>
                  <p className="text-gray-700 font-semibold mb-3">Proteína magra:</p>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Pollo sin piel, pavo</li>
                    <li>• Pescado</li>
                    <li>• Atún en agua</li>
                    <li>• Huevo</li>
                    <li>• Queso fresco bajo en grasa</li>
                    <li>• Lenteja, fréjol, garbanzo</li>
                  </ul>
                </div>

                {/* Carbohidratos */}
                <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-6">
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2">🍚</div>
                    <h4 className="text-xl font-bold text-gray-900">Un cuarto del plato (25%)</h4>
                  </div>
                  <p className="text-gray-700 font-semibold mb-3">Carbohidratos / harinas:</p>
                  <p className="text-gray-700 text-sm mb-2">Escoge cantidades pequeñas y de mejor calidad:</p>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Arroz integral, mote, quinua, avena</li>
                    <li>• Papa o camote</li>
                    <li>• Verde/maíz/tortilla de maíz</li>
                    <li>• Pan integral</li>
                  </ul>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-6">
                <p className="text-gray-900 font-semibold flex items-start gap-2">
                  <span className="text-2xl">👉</span>
                  <span>Regla sencilla: Si llena medio plato con verduras, un cuarto con proteína y un cuarto con carbohidratos, casi siempre será una buena comida para su diabetes.</span>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Sección 3 - Alimentos que es mejor comer más */}
          <Card className="border-2 border-green-200">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <CheckCircle className="w-8 h-8 text-green-600" />
                3. Alimentos que es mejor comer más
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4 flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-gray-700">Verduras de todos los colores, todos los días.</span>
                </div>
                <div className="bg-green-50 rounded-lg p-4 flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-gray-700">Frutas frescas enteras (1 pieza pequeña): manzana, pera, naranja, mandarina, papaya, sandía, etc.</span>
                </div>
                <div className="bg-green-50 rounded-lg p-4 flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-gray-700">Granos integrales: avena, pan integral, arroz integral, quinua.</span>
                </div>
                <div className="bg-green-50 rounded-lg p-4 flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-gray-700">Lenteja, fréjol, garbanzo (dan energía y proteína).</span>
                </div>
                <div className="bg-green-50 rounded-lg p-4 flex items-start gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-gray-700">Aceites saludables: aceite de oliva.</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sección 4 - Alimentos que es mejor evitar */}
          <Card className="border-2 border-red-200">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <XCircle className="w-8 h-8 text-red-600" />
                4. Alimentos que es mejor evitar
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 rounded-lg p-4 flex items-start gap-3">
                  <span className="text-red-600 text-xl">✗</span>
                  <span className="text-gray-700">Azúcar, panela, miel, mermeladas.</span>
                </div>
                <div className="bg-red-50 rounded-lg p-4 flex items-start gap-3">
                  <span className="text-red-600 text-xl">✗</span>
                  <span className="text-gray-700">Gaseosas, jugos envasados, aguas saborizadas azucaradas.</span>
                </div>
                <div className="bg-red-50 rounded-lg p-4 flex items-start gap-3">
                  <span className="text-red-600 text-xl">✗</span>
                  <span className="text-gray-700">Dulces, caramelos, galletas, tortas, postres.</span>
                </div>
                <div className="bg-red-50 rounded-lg p-4 flex items-start gap-3">
                  <span className="text-red-600 text-xl">✗</span>
                  <span className="text-gray-700">Pan blanco, bollos, colas, bizcochos.</span>
                </div>
                <div className="bg-red-50 rounded-lg p-4 flex items-start gap-3">
                  <span className="text-red-600 text-xl">✗</span>
                  <span className="text-gray-700">Carnes procesadas: salchichas, mortadela, tocino, embutidos.</span>
                </div>
                <div className="bg-red-50 rounded-lg p-4 flex items-start gap-3">
                  <span className="text-red-600 text-xl">✗</span>
                  <span className="text-gray-700">Fritos: papas fritas, empanadas, chifles, pollo frito, etc.</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sección 5 - Cantidades y horarios */}
          <Card className="border-2 border-blue-200">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Clock className="w-8 h-8 text-blue-600" />
                5. Cantidades y horarios
              </h3>
              
              <div className="mb-6">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Coma en horarios regulares:</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4 text-center">
                    <p className="font-bold text-gray-900">Desayuno</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-4 text-center">
                    <p className="font-bold text-gray-900">Almuerzo</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-4 text-center">
                    <p className="font-bold text-gray-900">Merienda</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-3">(1–2 colaciones pequeñas si su médico lo indica)</p>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-r-lg p-6 mb-4">
                <h4 className="font-bold text-gray-900 mb-3">Evite:</h4>
                <ul className="space-y-2">
                  <li className="text-gray-700 flex items-start gap-2">
                    <span>•</span>
                    <span>Pasar muchas horas sin comer.</span>
                  </li>
                  <li className="text-gray-700 flex items-start gap-2">
                    <span>•</span>
                    <span>Hacer comidas muy grandes en la noche.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-orange-50 border-l-4 border-orange-500 rounded-r-lg p-6">
                <p className="text-gray-800">
                  Si usa medicamentos o insulina que bajan el azúcar, pregunte a su médico qué hacer si va a comer menos de lo habitual (por ejemplo, por malestar o falta de apetito).
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Sección 6 - Recomendaciones para adultos mayores */}
          <Card className="border-2 border-purple-200">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Users className="w-8 h-8 text-purple-600" />
                6. Recomendaciones especiales para adultos mayores
              </h3>
              
              <div className="space-y-6">
                <div className="bg-purple-50 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-3">🥣 Texturas suaves si tiene problemas para masticar:</h4>
                  <p className="text-gray-700">
                    Purés de verduras, sopas espesas, guisos de lentejas/fréjol, frutas maduras o picadas.
                  </p>
                </div>

                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-3">💧 Hidratación:</h4>
                  <p className="text-gray-700">
                    Tomar agua varias veces al día, incluso si no siente tanta sed. Evitar gaseosas y jugos azucarados.
                  </p>
                </div>

                <div className="bg-orange-50 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-3">💪 Proteína en cada comida:</h4>
                  <p className="text-gray-700">
                    Ayuda a cuidar la masa muscular y la fuerza. Trate de incluir: huevo, pollo, pescado, quesos frescos bajos en grasa o legumbres.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mensaje final */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">💚 Mensaje final</h3>
            <div className="space-y-4 text-lg">
              <p className="text-green-50">
                No existe una sola dieta para todos.
              </p>
              <p className="text-green-50">
                Su mejor plan de alimentación es el que se ajusta a su gusto, su bolsillo y su salud, y que pueda mantener en el tiempo.
              </p>
              <p className="text-white font-semibold text-xl">
                Siempre coméntelo con su médico o nutricionista.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AlimentacionSaludable;

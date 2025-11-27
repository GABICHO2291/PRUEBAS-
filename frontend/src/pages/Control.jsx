import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Shield, ArrowLeft, Activity, Apple, Heart, Pill } from 'lucide-react';
import { tecnicasControl } from '../mock';

const Control = () => {
  const navigate = useNavigate();

  const iconMap = {
    Activity: Activity,
    Apple: Apple,
    Heart: Heart,
    Pill: Pill
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Header */}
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

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button
          variant="ghost"
          onClick={() => navigate('/dashboard')}
          className="mb-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al menú principal
        </Button>

        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-2xl shadow-lg">
              <Activity className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Técnicas de Control
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Aprende las mejores prácticas para controlar tu diabetes y vivir una vida plena y saludable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {tecnicasControl.map((tecnica) => {
            const Icon = iconMap[tecnica.icono];
            const isClickable = tecnica.id === 1 || tecnica.id === 2; // Monitoreo de glucosa y Alimentación saludable
            const route = tecnica.id === 1 ? '/monitoreo-glucosa' : tecnica.id === 2 ? '/alimentacion-saludable' : null;
            return (
              <Card
                key={tecnica.id}
                className={`group hover:shadow-2xl transition-all duration-300 border-2 hover:border-green-300 ${isClickable ? 'cursor-pointer' : ''}`}
                onClick={() => route && navigate(route)}
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {tecnica.titulo}
                      </h3>
                      <p className="text-gray-600 font-medium">
                        {tecnica.descripcion}
                      </p>
                    </div>
                  </div>
                  <div className="bg-green-50 rounded-xl p-6 border-2 border-green-100">
                    <p className="text-gray-700 leading-relaxed">
                      {tecnica.contenido}
                    </p>
                  </div>
                  {isClickable && (
                    <div className="mt-4 text-center">
                      <span className="text-green-600 font-semibold">
                        Haz clic para ver más detalles →
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Sección de llamada a la acción */}
        <Card className="mt-12 border-2 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ¿Necesitas orientación personalizada?
            </h3>
            <p className="text-gray-700 mb-6 text-lg">
              Nuestros especialistas en diabetes pueden ayudarte a crear un plan de control personalizado.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-6 text-lg shadow-lg"
              onClick={() => window.open('https://hospitalvozandes.com/citas-medicas/', '_blank')}
            >
              Agendar Consulta
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Control;
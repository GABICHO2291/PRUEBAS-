import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Shield, ArrowLeft, BookOpen, Stethoscope, Activity, BarChart3 } from 'lucide-react';

const Informacion = () => {
  const navigate = useNavigate();

  const categories = [
    {
      title: 'Información',
      icon: BookOpen,
      description: 'Conceptos básicos, factores de riesgo, síntomas y más.',
      color: 'blue',
      gradient: 'from-blue-500 to-blue-600',
      path: '/informacion/detalles'
    },
    {
      title: 'Control',
      icon: Stethoscope,
      description: 'Aprende a controlar y monitorear tu diabetes.',
      color: 'green',
      gradient: 'from-green-500 to-green-600',
      path: '/control'
    },
    {
      title: 'Tratamiento',
      icon: Activity,
      description: 'Tratamientos y medicamentos disponibles.',
      color: 'orange',
      gradient: 'from-orange-500 to-orange-600',
      path: '/tratamiento'
    },
    {
      title: 'Encuesta',
      icon: BarChart3,
      description: 'Evalúa tu conocimiento sobre la diabetes.',
      color: 'red',
      gradient: 'from-red-500 to-red-600',
      path: '/juegos'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="https://customer-assets.emergentagent.com/job_shared-diabetes/artifacts/kv7flg0t_image.png"
                alt="Logo Diabetes HVQ"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Atención a la diabetes HVQ</h1>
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

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Información sobre la diabetes
          </h2>
          <p className="text-xl text-gray-600">
            Aprende todo lo que necesitas saber sobre la diabetes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 hover:border-blue-300"
                onClick={() => navigate(category.path)}
              >
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    <div className={`bg-gradient-to-br ${category.gradient} p-6 rounded-3xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {category.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Informacion;
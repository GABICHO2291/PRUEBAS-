import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Shield, BookOpen, Activity, Gamepad2, Heart, LogOut } from 'lucide-react';

const Dashboard = () => {
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const name = sessionStorage.getItem('userName');
    if (!name) {
      navigate('/');
    } else {
      setUserName(name);
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem('userName');
    navigate('/');
  };

  const menuItems = [
    {
      title: 'Información educativa completa',
      icon: BookOpen,
      description: 'Conceptos básicos, factores de riesgo, síntomas y más',
      gradient: 'from-blue-500 to-blue-600',
      path: '/informacion'
    },
    {
      title: 'Árbol de Decisiones Compartidas',
      icon: Activity,
      description: 'Decide tu tratamiento junto con tu médico',
      gradient: 'from-teal-500 to-cyan-600',
      path: '/tratamiento'
    },
    {
      title: 'Técnicas de control y tratamiento',
      icon: Activity,
      description: 'Aprende a controlar y monitorear tu diabetes',
      gradient: 'from-green-500 to-green-600',
      path: '/control'
    },
    {
      title: 'Apoyo emocional y espiritual',
      icon: Heart,
      description: 'Recursos, artículos y chat de apoyo con IA',
      gradient: 'from-pink-500 to-rose-600',
      path: '/apoyo-emocional'
    },
    {
      title: 'Juegos educativos interactivos',
      icon: Gamepad2,
      description: 'Evalúa tu conocimiento de forma divertida',
      gradient: 'from-purple-500 to-purple-600',
      path: '/juegos'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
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
                <p className="text-sm text-gray-600">Bienvenido, {userName}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <img
                src="https://customer-assets.emergentagent.com/job_shared-diabetes/artifacts/ecn6sy7l_image.png"
                alt="Hospital Vozandes Quito"
                className="h-12 object-contain"
              />
              <Button
                variant="outline"
                onClick={handleLogout}
                className="flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Salir
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Cuida tu salud con inteligencia
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Información completa y educación sobre diabetes para un mejor control de tu salud.
          </p>
          <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-6 max-w-4xl mx-auto">
            <p className="text-gray-700 text-base leading-relaxed">
              Esta aplicación está hecha para acompañarle en el cuidado de su diabetes. Aquí podrá entender mejor su salud y elegir, junto con su familia y su médico, las opciones que le hagan sentir mejor cada día.
            </p>
          </div>
        </div>

        {/* Menu cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 hover:border-blue-300 overflow-hidden"
                onClick={() => navigate(item.path)}
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className={`bg-gradient-to-br ${item.gradient} p-4 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Citas button */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 text-white text-center shadow-xl">
          <h3 className="text-2xl font-bold mb-4">¿Necesitas agendar una cita médica?</h3>
          <p className="text-blue-100 mb-6 text-lg">
            Agenda tu consulta con nuestros especialistas en Hospital Vozandes Quito
          </p>
          <Button
            size="lg"
            className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-6 shadow-lg"
            onClick={() => window.open('https://hospitalvozandes.com/citas-medicas/', '_blank')}
          >
            Agendar Cita Médica
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
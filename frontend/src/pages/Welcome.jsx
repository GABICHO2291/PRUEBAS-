import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Shield } from 'lucide-react';

const Welcome = () => {
  const [nombre, setNombre] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nombre.trim()) {
      sessionStorage.setItem('userName', nombre.trim());
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        {/* Left side - Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="flex items-center gap-4 mb-8">
            <img
              src="https://customer-assets.emergentagent.com/job_shared-diabetes/artifacts/bws3kpgv_image.png"
              alt="Logo Diabetes Care HVQ"
              className="w-24 h-24 object-contain"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Diabetes Care HVQ</h1>
              <p className="text-gray-600 text-sm">Tu compañero de salud personal.</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Bienvenido</h2>
            <p className="text-gray-600">
              Ingresa tu nombre para comenzar tu seguimiento de salud.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="nombre" className="text-gray-700 font-medium">
                Nombre
              </Label>
              <Input
                id="nombre"
                type="text"
                placeholder="Tu nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
                className="h-12 text-lg"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Ingresar a Diabetes Care HVQ
            </Button>
          </form>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex justify-center mb-4">
              <img
                src="https://customer-assets.emergentagent.com/job_shared-diabetes/artifacts/ecn6sy7l_image.png"
                alt="Hospital Vozandes Quito"
                className="h-16 object-contain"
              />
            </div>
            <p className="text-center text-xs text-gray-500">
              © 2025 Diabetes Care HVQ. Cuidando tu salud con tecnología.
            </p>
            <p className="text-center text-xs text-gray-400 mt-1">
              Derechos reservados - Angel Padilla Hernández
            </p>
          </div>
        </div>

        {/* Right side - Hero illustration */}
        <div className="hidden md:block">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl transform rotate-3 opacity-10"></div>
            <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-12 text-white">
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <div className="w-64 h-64 bg-blue-400 rounded-full opacity-30 absolute top-0 left-0 animate-pulse"></div>
                  <div className="w-64 h-64 bg-white bg-opacity-20 rounded-full flex items-center justify-center relative">
                    <div className="text-8xl">❤️</div>
                  </div>
                  <div className="absolute top-4 right-4 w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center opacity-80">
                    <span className="text-2xl">📊</span>
                  </div>
                  <div className="absolute bottom-4 left-4 w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center opacity-80">
                    <span className="text-2xl">🩺</span>
                  </div>
                  <div className="absolute top-1/2 right-0 w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center opacity-80">
                    <span className="text-2xl">👤</span>
                  </div>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-center mb-4">
                Cuida tu salud con inteligencia
              </h3>
              <p className="text-center text-blue-100 text-lg mb-4">
                Información completa y educación sobre diabetes para un mejor control de tu salud.
              </p>
              <div className="bg-blue-500 bg-opacity-20 rounded-xl p-6 mt-4">
                <p className="text-center text-white text-base leading-relaxed">
                  Esta aplicación le ayudará a entender mejor la diabetes y a tomar decisiones junto a su médico. Aquí podrá conocer las distintas opciones de tratamiento, sus beneficios y posibles efectos. También podrá reflexionar sobre su salud y conversar con su familia o su doctor para elegir lo mejor para usted.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
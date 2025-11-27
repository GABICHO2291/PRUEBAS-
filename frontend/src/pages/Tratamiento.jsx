import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { ArrowLeft, ArrowRight, Heart, Scale, Pill, Brain, Activity, AlertCircle, CheckCircle2, Target } from 'lucide-react';

const Tratamiento = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [hba1c, setHba1c] = useState('');
  const [priority, setPriority] = useState('');
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [treatmentPlan, setTreatmentPlan] = useState(null);

  // Función para determinar el nivel según HbA1c
  const getHbA1cLevel = (value) => {
    const val = parseFloat(value);
    if (isNaN(val)) return null;
    
    if (val < 6.5) return {
      level: 'excelente',
      color: 'green',
      emoji: '😊',
      title: '¡¡ENHORABUENA!!',
      message: 'Está controlando su diabetes adecuadamente.',
      glucemia: '130-155 mg/dl',
      riesgo: 'MUY BAJO',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-500',
      textColor: 'text-green-700'
    };
    if (val >= 6.5 && val < 8) return {
      level: 'bueno',
      color: 'green',
      emoji: '🙂',
      title: 'Está cerca de los objetivos',
      message: 'Su control es aceptable, puede mejorar.',
      glucemia: '155-180 mg/dl',
      riesgo: 'MODERADO',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-400',
      textColor: 'text-green-600'
    };
    if (val >= 8 && val < 9) return {
      level: 'elevado',
      color: 'yellow',
      emoji: '😐',
      title: 'Su glucemia es elevada',
      message: 'Necesita mejorar el control para evitar complicaciones.',
      glucemia: '180-210 mg/dl',
      riesgo: 'ALTO',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-500',
      textColor: 'text-yellow-700'
    };
    if (val >= 9 && val < 10) return {
      level: 'muy-elevado',
      color: 'orange',
      emoji: '😢',
      title: 'Su glucemia es MUY elevada',
      message: 'Es importante actuar pronto para reducir riesgos.',
      glucemia: '210-270 mg/dl',
      riesgo: 'MUY ALTO',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-500',
      textColor: 'text-orange-700'
    };
    return {
      level: 'critico',
      color: 'red',
      emoji: '😰',
      title: 'RIESGO CRÍTICO',
      message: 'Su glucemia es MUY elevada. Está en RIESGO CRÍTICO de sufrir complicaciones graves.',
      glucemia: '270-300+ mg/dl',
      riesgo: 'CRÍTICO',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-500',
      textColor: 'text-red-700'
    };
  };

  const handleHbA1cSubmit = () => {
    if (hba1c && !isNaN(parseFloat(hba1c))) {
      setStep(1);
    }
  };

  const handlePrioritySelect = (priorityOption) => {
    setPriority(priorityOption);
    setStep(2);
  };

  const handleOptionToggle = (option) => {
    if (selectedOptions.includes(option)) {
      setSelectedOptions(selectedOptions.filter(o => o !== option));
    } else {
      setSelectedOptions([...selectedOptions, option]);
    }
  };

  const handleGeneratePlan = () => {
    // Generar plan según las opciones seleccionadas
    const plan = {
      medications: selectedOptions.includes('medicamento') ? ['Sitagliptina junto con Metformina'] : [],
      lifestyle: selectedOptions.includes('alimentacion') ? ['Seguir plan de alimentación balanceada', 'Ejercicio 30 min al día'] : [],
      education: selectedOptions.includes('aprender') ? ['Ver video: ¿Qué comer para controlar la glucosa?', 'Aprender sobre aplicación de insulina'] : [],
      followUp: 'Seguimiento en 30 días'
    };
    setTreatmentPlan(plan);
    setStep(4);
  };

  const levelInfo = hba1c ? getHbA1cLevel(hba1c) : null;

  const priorities = [
    {
      id: 'complicaciones',
      icon: Heart,
      title: 'Evitar complicaciones a largo plazo',
      subtitle: 'Proteger ojos, riñón y corazón',
      color: 'red'
    },
    {
      id: 'peso',
      icon: Scale,
      title: 'Reducir peso y mejorar mi energía física',
      subtitle: 'Sentirme mejor cada día',
      color: 'green'
    },
    {
      id: 'medicamentos',
      icon: Pill,
      title: 'No quiero usar muchas pastillas ni insulina aún',
      subtitle: 'Preferir cambios de estilo de vida',
      color: 'blue'
    },
    {
      id: 'ayuda',
      icon: Brain,
      title: 'No entiendo bien. Quiero que me ayuden a decidir',
      subtitle: 'Necesito más información',
      color: 'purple'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50">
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
          onClick={() => step > 0 ? setStep(step - 1) : navigate('/dashboard')}
          className="mb-8 text-teal-600 hover:text-teal-700 hover:bg-teal-50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {step > 0 ? 'Volver' : 'Volver al menú principal'}
        </Button>

        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-4 rounded-2xl shadow-lg">
              <Activity className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Árbol de Decisiones Compartidas
          </h2>
          <p className="text-xl text-gray-600">
            Control Glucémico Personalizado
          </p>
        </div>

        {/* Step 0: Input HbA1c */}
        {step === 0 && (
          <div className="max-w-3xl mx-auto space-y-8">
            <Card className="border-2 border-teal-200">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <Target className="w-16 h-16 text-teal-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Escenario Inicial: Tu HbA1c y Glucosa
                  </h3>
                  <p className="text-gray-600">
                    Ingresa tu nivel de hemoglobina glicosilada (HbA1c) para comenzar
                  </p>
                </div>

                <div className="max-w-md mx-auto space-y-6">
                  <div>
                    <Label htmlFor="hba1c" className="text-lg font-medium text-gray-700 mb-2">
                      HbA1c (%)
                    </Label>
                    <Input
                      id="hba1c"
                      type="number"
                      step="0.1"
                      min="4"
                      max="15"
                      placeholder="Ej: 7.5"
                      value={hba1c}
                      onChange={(e) => setHba1c(e.target.value)}
                      className="h-14 text-2xl text-center font-bold"
                    />
                  </div>

                  {levelInfo && (
                    <div className={`${levelInfo.bgColor} ${levelInfo.borderColor} border-l-4 rounded-r-xl p-6 space-y-4`}>
                      <div className="text-center">
                        <div className="text-6xl mb-4">{levelInfo.emoji}</div>
                        <h4 className={`text-2xl font-bold ${levelInfo.textColor} mb-2`}>
                          {levelInfo.title}
                        </h4>
                        <p className="text-gray-700 mb-4">{levelInfo.message}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="bg-white bg-opacity-70 rounded-lg p-3">
                          <p className="text-gray-600 text-xs mb-1">Glucemia media estimada:</p>
                          <p className={`font-bold ${levelInfo.textColor}`}>{levelInfo.glucemia}</p>
                        </div>
                        <div className="bg-white bg-opacity-70 rounded-lg p-3">
                          <p className="text-gray-600 text-xs mb-1">Riesgo de complicaciones:</p>
                          <p className={`font-bold ${levelInfo.textColor}`}>{levelInfo.riesgo}</p>
                        </div>
                      </div>

                      <div className="bg-blue-50 rounded-lg p-4 mt-4">
                        <p className="text-sm text-gray-700 text-center">
                          <span className="font-semibold">💡 Tu nivel ideal es:</span> menos de 7.0% (o individualizado según tu médico)
                        </p>
                      </div>
                    </div>
                  )}

                  <Button
                    onClick={handleHbA1cSubmit}
                    disabled={!hba1c || isNaN(parseFloat(hba1c))}
                    className="w-full h-14 text-lg bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700"
                  >
                    Continuar
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Remaining steps will continue in next part... */}
      </main>
    </div>
  );
};

export default Tratamiento;
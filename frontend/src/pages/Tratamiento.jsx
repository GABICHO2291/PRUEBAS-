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

  const getHbA1cLevel = (value) => {
    const val = parseFloat(value);
    if (isNaN(val)) return null;
    
    if (val < 6.5) return {
      level: 'excelente',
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
      setStep(2);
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
    const plan = {
      medications: selectedOptions.includes('medicamento') ? ['Ponte en contacto con tu médico para decidir la mejor opción de medicamento según tu caso particular'] : [],
      lifestyle: selectedOptions.includes('alimentacion') ? ['Seguir plan de alimentación balanceada', 'Ejercicio 30 min al día'] : [],
      education: selectedOptions.includes('aprender') ? ['Ver video: ¿Qué comer para controlar la glucosa?', 'Aprender sobre aplicación de insulina'] : [],
      followUp: 'Seguimiento en 30 días',
      needsAppointment: selectedOptions.includes('consultar')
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button
          variant="ghost"
          onClick={() => {
            if (step === 2) {
              setStep(0);
            } else if (step > 0) {
              setStep(step - 1);
            } else {
              navigate('/dashboard');
            }
          }}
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

        {step === 1 && (
          <div className="max-w-5xl mx-auto">
            <Card className="border-2 border-teal-200 mb-8">
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-2 text-center">
                  ¿Qué te gustaría priorizar?
                </h3>
                <p className="text-gray-600 text-center mb-8">
                  Selecciona lo que más te interesa en este momento
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  {priorities.map((p) => {
                    const Icon = p.icon;
                    const colorMap = {
                      red: 'from-red-500 to-red-600 hover:from-red-600 hover:to-red-700',
                      green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
                      blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
                      purple: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700'
                    };
                    return (
                      <Card
                        key={p.id}
                        className="cursor-pointer transition-all duration-300 hover:shadow-2xl border-2 hover:border-teal-400"
                        onClick={() => handlePrioritySelect(p.id)}
                      >
                        <CardContent className="p-6">
                          <div className={`bg-gradient-to-br ${colorMap[p.color]} p-4 rounded-2xl w-16 h-16 flex items-center justify-center mb-4`}>
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                          <h4 className="text-xl font-bold text-gray-900 mb-2">{p.title}</h4>
                          <p className="text-gray-600">{p.subtitle}</p>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {step === 2 && (
          <div className="max-w-6xl mx-auto">
            <Card className="border-2 border-teal-200 mb-8">
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-2 text-center">
                  ¿Cuáles son mis opciones ahora?
                </h3>
                <p className="text-gray-600 text-center mb-8">
                  Opciones terapéuticas basadas en evidencia ADA 2025
                </p>

                <div className="overflow-x-auto mb-8">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-teal-50">
                        <th className="border border-gray-300 p-4 text-left font-bold text-gray-900">Opción Terapéutica</th>
                        <th className="border border-gray-300 p-4 text-left font-bold text-gray-900">Beneficios</th>
                        <th className="border border-gray-300 p-4 text-left font-bold text-gray-900">Riesgos</th>
                        <th className="border border-gray-300 p-4 text-left font-bold text-gray-900">Evidencia</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="hover:bg-green-50">
                        <td className="border border-gray-300 p-4 font-semibold">➕ Añadir segundo antidiabético oral</td>
                        <td className="border border-gray-300 p-4">Reduce HbA1c 0.5-1.5%</td>
                        <td className="border border-gray-300 p-4">Puede dar diarrea o gases</td>
                        <td className="border border-gray-300 p-4">
                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                            ADA 2025 Fuerte
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-green-50">
                        <td className="border border-gray-300 p-4 font-semibold">🥗 Cambios en alimentación y ejercicio</td>
                        <td className="border border-gray-300 p-4">Mejora HbA1c, peso, presión</td>
                        <td className="border border-gray-300 p-4">Requiere compromiso personal</td>
                        <td className="border border-gray-300 p-4">
                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                            ADA 2025 Fuerte
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-green-50">
                        <td className="border border-gray-300 p-4 font-semibold">💉 Iniciar insulina</td>
                        <td className="border border-gray-300 p-4">Controla rápidamente niveles</td>
                        <td className="border border-gray-300 p-4">Puede causar hipoglucemia</td>
                        <td className="border border-gray-300 p-4">
                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                            ADA 2025 Fuerte
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-yellow-50">
                        <td className="border border-gray-300 p-4 font-semibold">⏳ Esperar 3 meses con cambios</td>
                        <td className="border border-gray-300 p-4">Menos intervencionista</td>
                        <td className="border border-gray-300 p-4">Riesgo de complicaciones si no hay mejora</td>
                        <td className="border border-gray-300 p-4">
                          <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
                            Bajo
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <Button
                  onClick={() => setStep(3)}
                  className="w-full h-14 text-lg bg-gradient-to-r from-teal-600 to-cyan-600"
                >
                  Continuar a elección
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {step === 3 && (
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-teal-200">
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-2 text-center">
                  ¿Qué prefieres hacer?
                </h3>
                <p className="text-gray-600 text-center mb-8">
                  Puedes marcar más de una opción
                </p>

                <div className="space-y-4">
                  {[
                    { id: 'medicamento', emoji: '💊', title: 'Iniciar un segundo medicamento' },
                    { id: 'alimentacion', emoji: '🥗', title: 'Probar primero cambios en mi alimentación' },
                    { id: 'aprender', emoji: '📚', title: 'Aprender más sobre cómo funciona la insulina' },
                    { id: 'consultar', emoji: '👨‍⚕️', title: 'Volver a hablar con el médico antes de decidir' }
                  ].map((option) => (
                    <Card
                      key={option.id}
                      className={`cursor-pointer transition-all duration-300 border-2 ${
                        selectedOptions.includes(option.id) ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-teal-300'
                      }`}
                      onClick={() => handleOptionToggle(option.id)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <Checkbox
                            checked={selectedOptions.includes(option.id)}
                            className="w-6 h-6"
                          />
                          <h4 className="text-xl font-bold text-gray-900">{option.emoji} {option.title}</h4>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Button
                  onClick={handleGeneratePlan}
                  disabled={selectedOptions.length === 0}
                  className="w-full mt-8 h-14 text-lg bg-gradient-to-r from-teal-600 to-cyan-600"
                >
                  Generar mi plan personalizado
                  <CheckCircle2 className="w-5 h-5 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {step === 4 && treatmentPlan && (
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-teal-200">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-6 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">
                    🎉 Tu Plan de Salud Personalizado
                  </h3>
                </div>

                <div className="space-y-6">
                  {treatmentPlan.needsAppointment && (
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-8 text-white text-center">
                      <h4 className="font-bold text-2xl mb-4">👨‍⚕️ Consulta con tu Médico</h4>
                      <p className="text-blue-100 mb-6 text-lg">
                        Has decidido hablar con tu médico antes de tomar una decisión. Agenda tu cita para recibir orientación personalizada.
                      </p>
                      <Button
                        size="lg"
                        className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-6 shadow-lg"
                        onClick={() => window.open('https://hospitalvozandes.com/citas-medicas/', '_blank')}
                      >
                        📅 Agendar Cita Médica
                      </Button>
                    </div>
                  )}

                  {treatmentPlan.medications.length > 0 && (
                    <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-xl p-6">
                      <h4 className="font-bold text-gray-900 mb-3">💊 Medicamentos</h4>
                      <ul className="space-y-2">
                        {treatmentPlan.medications.map((med, idx) => (
                          <li key={idx} className="text-gray-700">• {med}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {treatmentPlan.lifestyle.length > 0 && (
                    <div className="bg-green-50 border-l-4 border-green-500 rounded-r-xl p-6">
                      <h4 className="font-bold text-gray-900 mb-3">❤️ Cambios de Estilo de Vida</h4>
                      <ul className="space-y-2">
                        {treatmentPlan.lifestyle.map((item, idx) => (
                          <li key={idx} className="text-gray-700">• {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {treatmentPlan.education && treatmentPlan.education.length > 0 && (
                    <div className="bg-purple-50 border-l-4 border-purple-500 rounded-r-xl p-6">
                      <h4 className="font-bold text-gray-900 mb-3">📚 Educación y Recursos</h4>
                      <ul className="space-y-2">
                        {treatmentPlan.education.map((item, idx) => (
                          <li key={idx} className="text-gray-700">• {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="bg-teal-50 border-l-4 border-teal-500 rounded-r-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3">📅 Seguimiento</h4>
                    <p className="text-gray-700">Recuerda revisar tus niveles de glucosa 3 veces por semana</p>
                    <p className="text-gray-700 mt-2">👨‍⚕️ {treatmentPlan.followUp}</p>
                  </div>
                </div>

                <div className="mt-8 flex gap-4">
                  <Button
                    onClick={() => {
                      setStep(0);
                      setHba1c('');
                      setSelectedOptions([]);
                      setTreatmentPlan(null);
                    }}
                    variant="outline"
                    className="flex-1 h-12"
                  >
                    Iniciar nuevo plan
                  </Button>
                  <Button
                    onClick={() => navigate('/dashboard')}
                    className="flex-1 h-12 bg-gradient-to-r from-teal-600 to-cyan-600"
                  >
                    Volver al inicio
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
};

export default Tratamiento;

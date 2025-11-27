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

        {/* Step 1: Priority Selection */}
        {step === 1 && (
          <div className=\"max-w-5xl mx-auto\">\n            <Card className=\"border-2 border-teal-200 mb-8\">\n              <CardContent className=\"p-8\">\n                <h3 className=\"text-3xl font-bold text-gray-900 mb-2 text-center\">\n                  \u00bfQu\u00e9 te gustar\u00eda priorizar?\n                </h3>\n                <p className=\"text-gray-600 text-center mb-8\">\n                  Selecciona lo que m\u00e1s te interesa en este momento\n                </p>\n\n                <div className=\"grid md:grid-cols-2 gap-6\">\n                  {priorities.map((p) => {\n                    const Icon = p.icon;\n                    const colorMap = {\n                      red: 'from-red-500 to-red-600 hover:from-red-600 hover:to-red-700',\n                      green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',\n                      blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',\n                      purple: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700'\n                    };\n                    return (\n                      <Card\n                        key={p.id}\n                        className=\"cursor-pointer transition-all duration-300 hover:shadow-2xl border-2 hover:border-teal-400\"\n                        onClick={() => handlePrioritySelect(p.id)}\n                      >\n                        <CardContent className=\"p-6\">\n                          <div className={`bg-gradient-to-br ${colorMap[p.color]} p-4 rounded-2xl w-16 h-16 flex items-center justify-center mb-4`}>\n                            <Icon className=\"w-8 h-8 text-white\" />\n                          </div>\n                          <h4 className=\"text-xl font-bold text-gray-900 mb-2\">{p.title}</h4>\n                          <p className=\"text-gray-600\">{p.subtitle}</p>\n                        </CardContent>\n                      </Card>\n                    );\n                  })}\n                </div>\n              </CardContent>\n            </Card>\n          </div>\n        )}\n\n        {/* Step 2: Treatment Options */}\n        {step === 2 && (\n          <div className=\"max-w-6xl mx-auto\">\n            <Card className=\"border-2 border-teal-200 mb-8\">\n              <CardContent className=\"p-8\">\n                <h3 className=\"text-3xl font-bold text-gray-900 mb-2 text-center\">\n                  \u00bfCu\u00e1les son mis opciones ahora?\n                </h3>\n                <p className=\"text-gray-600 text-center mb-8\">\n                  Opciones terap\u00e9uticas basadas en evidencia ADA 2025\n                </p>\n\n                <div className=\"overflow-x-auto\">\n                  <table className=\"w-full border-collapse\">\n                    <thead>\n                      <tr className=\"bg-teal-50\">\n                        <th className=\"border border-gray-300 p-4 text-left font-bold text-gray-900\">Opci\u00f3n Terap\u00e9utica</th>\n                        <th className=\"border border-gray-300 p-4 text-left font-bold text-gray-900\">Beneficios esperados</th>\n                        <th className=\"border border-gray-300 p-4 text-left font-bold text-gray-900\">Riesgos o efectos</th>\n                        <th className=\"border border-gray-300 p-4 text-left font-bold text-gray-900\">Nivel de evidencia</th>\n                      </tr>\n                    </thead>\n                    <tbody>\n                      <tr className=\"hover:bg-green-50\">\n                        <td className=\"border border-gray-300 p-4\">\n                          <div className=\"flex items-center gap-2\">\n                            <span className=\"text-2xl\">➕</span>\n                            <span className=\"font-semibold\">A\u00f1adir segundo antidiab\u00e9tico oral</span>\n                          </div>\n                        </td>\n                        <td className=\"border border-gray-300 p-4\">Reduce HbA1c 0.5-1.5%</td>\n                        <td className=\"border border-gray-300 p-4\">Puede dar diarrea o gases</td>\n                        <td className=\"border border-gray-300 p-4\">\n                          <span className=\"bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold\">\n                            ADA 2025 Fuerte\n                          </span>\n                        </td>\n                      </tr>\n                      <tr className=\"hover:bg-green-50\">\n                        <td className=\"border border-gray-300 p-4\">\n                          <div className=\"flex items-center gap-2\">\n                            <span className=\"text-2xl\">\ud83e\udd57</span>\n                            <span className=\"font-semibold\">Cambios en alimentaci\u00f3n y ejercicio</span>\n                          </div>\n                        </td>\n                        <td className=\"border border-gray-300 p-4\">Mejora HbA1c, peso, presi\u00f3n</td>\n                        <td className=\"border border-gray-300 p-4\">Requiere compromiso personal</td>\n                        <td className=\"border border-gray-300 p-4\">\n                          <span className=\"bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold\">\n                            ADA 2025 Fuerte\n                          </span>\n                        </td>\n                      </tr>\n                      <tr className=\"hover:bg-green-50\">\n                        <td className=\"border border-gray-300 p-4\">\n                          <div className=\"flex items-center gap-2\">\n                            <span className=\"text-2xl\">\ud83d\udc89</span>\n                            <span className=\"font-semibold\">Iniciar insulina</span>\n                          </div>\n                        </td>\n                        <td className=\"border border-gray-300 p-4\">Controla r\u00e1pidamente niveles</td>\n                        <td className=\"border border-gray-300 p-4\">Puede causar hipoglucemia</td>\n                        <td className=\"border border-gray-300 p-4\">\n                          <span className=\"bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold\">\n                            ADA 2025 Fuerte\n                          </span>\n                        </td>\n                      </tr>\n                      <tr className=\"hover:bg-yellow-50\">\n                        <td className=\"border border-gray-300 p-4\">\n                          <div className=\"flex items-center gap-2\">\n                            <span className=\"text-2xl\">\u23f3</span>\n                            <span className=\"font-semibold\">Esperar 3 meses con cambios</span>\n                          </div>\n                        </td>\n                        <td className=\"border border-gray-300 p-4\">Menos intervencionista</td>\n                        <td className=\"border border-gray-300 p-4\">Riesgo de complicaciones si no hay mejora</td>\n                        <td className=\"border border-gray-300 p-4\">\n                          <span className=\"bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold\">\n                            Bajo\n                          </span>\n                        </td>\n                      </tr>\n                    </tbody>\n                  </table>\n                </div>\n\n                <div className=\"mt-8 bg-blue-50 border-l-4 border-blue-500 rounded-r-xl p-6\">\n                  <h4 className=\"font-bold text-gray-900 mb-4 text-lg\">\u2728 Personalizaci\u00f3n seg\u00fan tu perfil</h4>\n                  <div className=\"grid md:grid-cols-2 gap-4\">\n                    <div className=\"bg-white rounded-lg p-4\">\n                      <p className=\"text-sm text-gray-600 mb-2\"><span className=\"font-semibold\">Si tienes enfermedad cardiovascular:</span></p>\n                      <p className=\"text-gray-800\">Se priorizan iSGLT2 o GLP-1</p>\n                    </div>\n                    <div className=\"bg-white rounded-lg p-4\">\n                      <p className=\"text-sm text-gray-600 mb-2\"><span className=\"font-semibold\">Si tienes obesidad:</span></p>\n                      <p className=\"text-gray-800\">Se priorizan GLP-1</p>\n                    </div>\n                    <div className=\"bg-white rounded-lg p-4\">\n                      <p className=\"text-sm text-gray-600 mb-2\"><span className=\"font-semibold\">Si tienes insuficiencia renal:</span></p>\n                      <p className=\"text-gray-800\">iSGLT2 o evitar metformina</p>\n                    </div>\n                    <div className=\"bg-white rounded-lg p-4\">\n                      <p className=\"text-sm text-gray-600 mb-2\"><span className=\"font-semibold\">Si hay riesgo de hipoglucemia:</span></p>\n                      <p className=\"text-gray-800\">Evitar sulfonilureas e insulina</p>\n                    </div>\n                  </div>\n                </div>\n\n                <Button\n                  onClick={() => setStep(3)}\n                  className=\"w-full mt-8 h-14 text-lg bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700\"\n                >\n                  Continuar a elecci\u00f3n\n                  <ArrowRight className=\"w-5 h-5 ml-2\" />\n                </Button>\n              </CardContent>\n            </Card>\n          </div>\n        )}\n\n        {/* Step 3: Patient Choice */}\n        {step === 3 && (\n          <div className=\"max-w-4xl mx-auto\">\n            <Card className=\"border-2 border-teal-200\">\n              <CardContent className=\"p-8\">\n                <h3 className=\"text-3xl font-bold text-gray-900 mb-2 text-center\">\n                  \u00bfQu\u00e9 prefieres hacer?\n                </h3>\n                <p className=\"text-gray-600 text-center mb-8\">\n                  Puedes marcar m\u00e1s de una opci\u00f3n\n                </p>\n\n                <div className=\"space-y-4\">\n                  <Card \n                    className={`cursor-pointer transition-all duration-300 border-2 ${\n                      selectedOptions.includes('medicamento') ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-teal-300'\n                    }`}\n                    onClick={() => handleOptionToggle('medicamento')}\n                  >\n                    <CardContent className=\"p-6\">\n                      <div className=\"flex items-center gap-4\">\n                        <Checkbox \n                          checked={selectedOptions.includes('medicamento')}\n                          onCheckedChange={() => handleOptionToggle('medicamento')}\n                          className=\"w-6 h-6\"\n                        />\n                        <div className=\"flex-1\">\n                          <h4 className=\"text-xl font-bold text-gray-900 mb-1\">\ud83d\udc8a Iniciar un segundo medicamento</h4>\n                          <p className=\"text-gray-600\">A\u00f1adir tratamiento oral para mejorar control</p>\n                        </div>\n                      </div>\n                    </CardContent>\n                  </Card>\n\n                  <Card \n                    className={`cursor-pointer transition-all duration-300 border-2 ${\n                      selectedOptions.includes('alimentacion') ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-teal-300'\n                    }`}\n                    onClick={() => handleOptionToggle('alimentacion')}\n                  >\n                    <CardContent className=\"p-6\">\n                      <div className=\"flex items-center gap-4\">\n                        <Checkbox \n                          checked={selectedOptions.includes('alimentacion')}\n                          onCheckedChange={() => handleOptionToggle('alimentacion')}\n                          className=\"w-6 h-6\"\n                        />\n                        <div className=\"flex-1\">\n                          <h4 className=\"text-xl font-bold text-gray-900 mb-1\">\ud83e\udd57 Probar primero cambios en mi alimentaci\u00f3n</h4>\n                          <p className=\"text-gray-600\">Enfoque en dieta y ejercicio</p>\n                        </div>\n                      </div>\n                    </CardContent>\n                  </Card>\n\n                  <Card \n                    className={`cursor-pointer transition-all duration-300 border-2 ${\n                      selectedOptions.includes('aprender') ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-teal-300'\n                    }`}\n                    onClick={() => handleOptionToggle('aprender')}\n                  >\n                    <CardContent className=\"p-6\">\n                      <div className=\"flex items-center gap-4\">\n                        <Checkbox \n                          checked={selectedOptions.includes('aprender')}\n                          onCheckedChange={() => handleOptionToggle('aprender')}\n                          className=\"w-6 h-6\"\n                        />\n                        <div className=\"flex-1\">\n                          <h4 className=\"text-xl font-bold text-gray-900 mb-1\">\ud83d\udcda Aprender m\u00e1s sobre c\u00f3mo funciona la insulina</h4>\n                          <p className=\"text-gray-600\">Educaci\u00f3n antes de decidir</p>\n                        </div>\n                      </div>\n                    </CardContent>\n                  </Card>\n\n                  <Card \n                    className={`cursor-pointer transition-all duration-300 border-2 ${\n                      selectedOptions.includes('consultar') ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-teal-300'\n                    }`}\n                    onClick={() => handleOptionToggle('consultar')}\n                  >\n                    <CardContent className=\"p-6\">\n                      <div className=\"flex items-center gap-4\">\n                        <Checkbox \n                          checked={selectedOptions.includes('consultar')}\n                          onCheckedChange={() => handleOptionToggle('consultar')}\n                          className=\"w-6 h-6\"\n                        />\n                        <div className=\"flex-1\">\n                          <h4 className=\"text-xl font-bold text-gray-900 mb-1\">\ud83d\udc68\u200d\u2695\ufe0f Volver a hablar con el m\u00e9dico antes de decidir</h4>\n                          <p className=\"text-gray-600\">Consultar con profesional de salud</p>\n                        </div>\n                      </div>\n                    </CardContent>\n                  </Card>\n                </div>\n\n                <Button\n                  onClick={handleGeneratePlan}\n                  disabled={selectedOptions.length === 0}\n                  className=\"w-full mt-8 h-14 text-lg bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700\"\n                >\n                  Generar mi plan personalizado\n                  <CheckCircle2 className=\"w-5 h-5 ml-2\" />\n                </Button>\n              </CardContent>\n            </Card>\n          </div>\n        )}\n\n        {/* Step 4: Personalized Plan */}\n        {step === 4 && treatmentPlan && (\n          <div className=\"max-w-4xl mx-auto\">\n            <Card className=\"border-2 border-teal-200\">\n              <CardContent className=\"p-8\">\n                <div className=\"text-center mb-8\">\n                  <div className=\"bg-gradient-to-br from-teal-500 to-cyan-600 p-6 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center\">\n                    <CheckCircle2 className=\"w-12 h-12 text-white\" />\n                  </div>\n                  <h3 className=\"text-3xl font-bold text-gray-900 mb-2\">\n                    \ud83c\udf89 Tu Plan de Salud Personalizado\n                  </h3>\n                  <p className=\"text-gray-600\">\n                    Generado seg\u00fan tus preferencias y necesidades\n                  </p>\n                </div>\n\n                <div className=\"space-y-6\">\n                  {treatmentPlan.medications.length > 0 && (\n                    <div className=\"bg-blue-50 border-l-4 border-blue-500 rounded-r-xl p-6\">\n                      <h4 className=\"font-bold text-gray-900 mb-3 flex items-center gap-2\">\n                        <Pill className=\"w-5 h-5 text-blue-600\" />\n                        Medicamentos\n                      </h4>\n                      <ul className=\"space-y-2\">\n                        {treatmentPlan.medications.map((med, idx) => (\n                          <li key={idx} className=\"flex items-start gap-2\">\n                            <span className=\"text-blue-600 mt-1\">\u2022</span>\n                            <span className=\"text-gray-700\">{med}</span>\n                          </li>\n                        ))}\n                      </ul>\n                    </div>\n                  )}\n\n                  {treatmentPlan.lifestyle.length > 0 && (\n                    <div className=\"bg-green-50 border-l-4 border-green-500 rounded-r-xl p-6\">\n                      <h4 className=\"font-bold text-gray-900 mb-3 flex items-center gap-2\">\n                        <Heart className=\"w-5 h-5 text-green-600\" />\n                        Cambios de Estilo de Vida\n                      </h4>\n                      <ul className=\"space-y-2\">\n                        {treatmentPlan.lifestyle.map((item, idx) => (\n                          <li key={idx} className=\"flex items-start gap-2\">\n                            <span className=\"text-green-600 mt-1\">\u2022</span>\n                            <span className=\"text-gray-700\">{item}</span>\n                          </li>\n                        ))}\n                      </ul>\n                    </div>\n                  )}\n\n                  {treatmentPlan.education.length > 0 && (\n                    <div className=\"bg-purple-50 border-l-4 border-purple-500 rounded-r-xl p-6\">\n                      <h4 className=\"font-bold text-gray-900 mb-3 flex items-center gap-2\">\n                        <Brain className=\"w-5 h-5 text-purple-600\" />\n                        Educaci\u00f3n y Recursos\n                      </h4>\n                      <ul className=\"space-y-2\">\n                        {treatmentPlan.education.map((item, idx) => (\n                          <li key={idx} className=\"flex items-start gap-2\">\n                            <span className=\"text-purple-600 mt-1\">\u2022</span>\n                            <span className=\"text-gray-700\">{item}</span>\n                          </li>\n                        ))}\n                      </ul>\n                    </div>\n                  )}\n\n                  <div className=\"bg-teal-50 border-l-4 border-teal-500 rounded-r-xl p-6\">\n                    <h4 className=\"font-bold text-gray-900 mb-3 flex items-center gap-2\">\n                      <Activity className=\"w-5 h-5 text-teal-600\" />\n                      Monitoreo y Seguimiento\n                    </h4>\n                    <p className=\"text-gray-700\">\ud83d\udcc5 Recuerda revisar tus niveles de glucosa 3 veces por semana</p>\n                    <p className=\"text-gray-700 mt-2\">\ud83d\udc68\u200d\u2695\ufe0f {treatmentPlan.followUp}</p>\n                  </div>\n                </div>\n\n                <div className=\"mt-8 flex gap-4\">\n                  <Button\n                    onClick={() => {\n                      setStep(0);\n                      setHba1c('');\n                      setPriority('');\n                      setSelectedOptions([]);\n                      setTreatmentPlan(null);\n                    }}\n                    variant=\"outline\"\n                    className=\"flex-1 h-12\"\n                  >\n                    Iniciar nuevo plan\n                  </Button>\n                  <Button\n                    onClick={() => navigate('/dashboard')}\n                    className=\"flex-1 h-12 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700\"\n                  >\n                    Volver al inicio\n                  </Button>\n                </div>\n              </CardContent>\n            </Card>\n          </div>\n        )}\n      </main>\n    </div>\n  );\n};\n\nexport default Tratamiento;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Shield, ArrowLeft, BookOpen, AlertTriangle, Activity, Stethoscope, AlertCircle, Heart, ShieldCheck } from 'lucide-react';
import { diabetesInfo } from '../mock';

const InformacionDetalles = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('conceptos');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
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
          onClick={() => navigate('/informacion')}
          className="mb-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al menú principal
        </Button>

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Información sobre la diabetes
          </h2>
          <p className="text-xl text-gray-600">
            Aprende todo lo que necesitas saber sobre la diabetes.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-8 h-auto">
            <TabsTrigger value="conceptos" className="flex items-center gap-2 py-3">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Conceptos Básicos</span>
            </TabsTrigger>
            <TabsTrigger value="factores" className="flex items-center gap-2 py-3">
              <AlertTriangle className="w-4 h-4" />
              <span className="hidden sm:inline">Factores de riesgo</span>
            </TabsTrigger>
            <TabsTrigger value="sintomas" className="flex items-center gap-2 py-3">
              <Activity className="w-4 h-4" />
              <span className="hidden sm:inline">Síntomas</span>
            </TabsTrigger>
            <TabsTrigger value="diagnostico" className="flex items-center gap-2 py-3">
              <Stethoscope className="w-4 h-4" />
              <span className="hidden sm:inline">Diagnóstico</span>
            </TabsTrigger>
            <TabsTrigger value="prevencion" className="flex items-center gap-2 py-3">
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden sm:inline">Prevención</span>
            </TabsTrigger>
            <TabsTrigger value="complicaciones" className="flex items-center gap-2 py-3">
              <AlertCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Complicaciones</span>
            </TabsTrigger>
          </TabsList>

          {/* Conceptos Básicos */}
          <TabsContent value="conceptos" className="space-y-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  {diabetesInfo.conceptosBasicos.queEsDiabetes.titulo}
                </h3>
                <p className="text-lg text-gray-700 mb-4">
                  {diabetesInfo.conceptosBasicos.queEsDiabetes.contenido}
                </p>
                <p className="text-lg text-gray-700 mb-6">
                  {diabetesInfo.conceptosBasicos.queEsDiabetes.contenido2}
                </p>

                <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
                  <h4 className="font-bold text-gray-900 mb-4 text-lg">Datos importantes:</h4>
                  <ul className="space-y-3">
                    {diabetesInfo.conceptosBasicos.queEsDiabetes.datosImportantes.map((dato, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-blue-600 mt-1">•</span>
                        <span className="text-gray-700">{dato}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {diabetesInfo.conceptosBasicos.tiposDiabetes.titulo}
                </h3>
                <p className="text-lg text-gray-700 mb-8">
                  {diabetesInfo.conceptosBasicos.tiposDiabetes.descripcion}
                </p>

                <div className="space-y-6">
                  {diabetesInfo.conceptosBasicos.tiposDiabetes.tipos.map((tipo, idx) => {
                    const bgColors = {
                      red: 'bg-red-50 border-red-200',
                      blue: 'bg-blue-50 border-blue-200',
                      green: 'bg-green-50 border-green-200'
                    };
                    const iconColors = {
                      red: 'bg-red-500',
                      blue: 'bg-blue-500',
                      green: 'bg-green-500'
                    };
                    return (
                      <div key={idx} className={`${bgColors[tipo.color]} border-2 rounded-2xl p-6`}>
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`${iconColors[tipo.color]} p-3 rounded-xl`}>
                            <Heart className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-2xl font-bold text-gray-900 mb-2">{tipo.nombre}</h4>
                            <p className="text-gray-700 font-medium">{tipo.descripcion}</p>
                          </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4 mt-4">
                          {tipo.caracteristicas.map((car, cidx) => (
                            <div key={cidx} className="flex items-start gap-2">
                              <span className="text-gray-600 mt-1">•</span>
                              <span className="text-gray-700">{car}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-12 bg-blue-50 rounded-2xl p-8">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">Resumen comparativo</h4>
                  <div className="grid md:grid-cols-3 gap-6">
                    {diabetesInfo.conceptosBasicos.tiposDiabetes.resumen.map((item, idx) => {
                      const bgColors = {
                        red: 'bg-red-100',
                        blue: 'bg-blue-100',
                        green: 'bg-green-100'
                      };
                      const textColors = {
                        red: 'text-red-600',
                        blue: 'text-blue-600',
                        green: 'text-green-600'
                      };
                      return (
                        <div key={idx} className={`${bgColors[item.color]} rounded-xl p-6 text-center`}>
                          <Heart className={`w-12 h-12 ${textColors[item.color]} mx-auto mb-4`} />
                          <h5 className="text-xl font-bold text-gray-900 mb-2">{item.tipo}</h5>
                          <p className={`${textColors[item.color]} font-semibold mb-3`}>{item.porcentaje}</p>
                          <p className="text-gray-700 text-sm">{item.descripcion}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Factores de Riesgo */}
          <TabsContent value="factores" className="space-y-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {diabetesInfo.factoresRiesgo.titulo}
                </h3>
                <p className="text-lg text-gray-700 mb-8">
                  {diabetesInfo.factoresRiesgo.descripcion}
                </p>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  {/* No modificables */}
                  <div className="bg-red-50 border-l-4 border-red-500 rounded-r-xl p-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-500" />
                      Factores no modificables
                    </h4>
                    <div className="space-y-4">
                      {diabetesInfo.factoresRiesgo.noModificables.map((factor, idx) => (
                        <div key={idx}>
                          <h5 className="font-bold text-gray-900 flex items-center gap-2 mb-1">
                            <AlertTriangle className="w-4 h-4 text-red-500" />
                            {factor.titulo}
                          </h5>
                          <p className="text-gray-700 text-sm ml-6">{factor.descripcion}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Modificables */}
                  <div className="bg-orange-50 border-l-4 border-orange-500 rounded-r-xl p-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-orange-500" />
                      Factores modificables
                    </h4>
                    <div className="space-y-4">
                      {diabetesInfo.factoresRiesgo.modificables.map((factor, idx) => (
                        <div key={idx}>
                          <h5 className="font-bold text-gray-900 flex items-center gap-2 mb-1">
                            <AlertTriangle className="w-4 h-4 text-orange-500" />
                            {factor.titulo}
                          </h5>
                          <p className="text-gray-700 text-sm ml-6">{factor.descripcion}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 border-l-4 border-green-600 rounded-r-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg flex items-center gap-2">
                    <Activity className="w-5 h-5 text-green-600" />
                    Buenas noticias
                  </h4>
                  <p className="text-gray-700">
                    {diabetesInfo.factoresRiesgo.buenasNoticias}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Síntomas */}
          <TabsContent value="sintomas" className="space-y-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {diabetesInfo.sintomas.titulo}
                </h3>
                <p className="text-lg text-gray-700 mb-8">
                  {diabetesInfo.sintomas.descripcion}
                </p>

                <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-r-lg p-6 mb-8">
                  <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                    Importante
                  </h4>
                  <p className="text-gray-700">
                    {diabetesInfo.sintomas.importante}
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  {diabetesInfo.sintomas.sintomasComunes.map((sintoma, idx) => (
                    <div key={idx} className="bg-blue-50 rounded-xl p-5 border-2 border-blue-100">
                      <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-blue-600" />
                        {sintoma.titulo}
                      </h4>
                      <p className="text-gray-700 text-sm">{sintoma.descripcion}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-red-50 border-l-4 border-red-600 rounded-r-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3">
                    {diabetesInfo.sintomas.preguntaFinal}
                  </h4>
                  <p className="text-gray-700">
                    {diabetesInfo.sintomas.mensajeFinal}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Diagnóstico */}
          <TabsContent value="diagnostico" className="space-y-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {diabetesInfo.diagnostico.titulo}
                </h3>
                <p className="text-lg text-gray-700 mb-8">
                  {diabetesInfo.diagnostico.descripcion}
                </p>

                <div className="space-y-6 mb-8">
                  {diabetesInfo.diagnostico.pruebas.map((prueba, idx) => (
                    <div key={idx} className="bg-gradient-to-r from-blue-50 to-white border-2 border-blue-100 rounded-xl p-6">
                      <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <Stethoscope className="w-5 h-5 text-blue-600" />
                        {prueba.nombre}
                      </h4>
                      <p className="text-gray-700 mb-4">{prueba.descripcion}</p>
                      <div className="bg-white rounded-lg p-4 border border-blue-200">
                        <div className="text-sm text-gray-800 whitespace-pre-line">
                          {prueba.valores}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-6 mb-8">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
                    <AlertCircle className="w-6 h-6 text-yellow-600" />
                    📌 Importante
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-yellow-600 mt-1 text-xl">•</span>
                      <span className="text-gray-800">
                        Si solo una prueba sale alta y no tiene síntomas, debe repetirse para confirmar.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-yellow-600 mt-1 text-xl">•</span>
                      <span className="text-gray-800">
                        Si dos pruebas distintas (como HbA1c y glucosa en ayunas) están altas, se confirma diabetes.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-yellow-600 mt-1 text-xl">•</span>
                      <span className="text-gray-800">
                        Si los resultados no coinciden, se repite la más alta en 1 a 3 meses.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-green-50 border-l-4 border-green-600 rounded-r-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-green-600" />
                    Importancia del diagnóstico temprano
                  </h4>
                  <p className="text-gray-700">
                    {diabetesInfo.diagnostico.importancia}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Prevención */}
          <TabsContent value="prevencion" className="space-y-8">
            <Card>
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="flex justify-center mb-4">
                    <div className="bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-2xl">
                      <ShieldCheck className="w-12 h-12 text-white" />
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    🛡️ {diabetesInfo.prevencion.titulo}
                  </h3>
                  <p className="text-lg text-gray-700 max-w-4xl mx-auto">
                    {diabetesInfo.prevencion.descripcion}
                  </p>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-6 mb-8">
                  <p className="text-gray-900 font-semibold">
                    {diabetesInfo.prevencion.introduccion}
                  </p>
                </div>

                <div className="space-y-6">
                  {diabetesInfo.prevencion.consejos.map((consejo, idx) => (
                    <div key={idx} className="bg-gradient-to-r from-green-50 to-white border-2 border-green-200 rounded-xl p-6">
                      <h4 className="text-2xl font-bold text-gray-900 mb-4">
                        {consejo.icono} {idx + 1}. {consejo.titulo}
                      </h4>
                      <ul className="space-y-3">
                        {consejo.puntos.map((punto, pidx) => (
                          <li key={pidx} className="flex items-start gap-3">
                            <span className="text-green-600 mt-1 font-bold">•</span>
                            <span className="text-gray-700">{punto}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-8 bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-8 text-white text-center">
                  <h4 className="text-2xl font-bold mb-4">✅ Recuerde:</h4>
                  <p className="text-xl text-green-50">
                    {diabetesInfo.prevencion.recuerde}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Complicaciones */}
          <TabsContent value="complicaciones" className="space-y-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {diabetesInfo.complicaciones.titulo}
                </h3>
                <p className="text-lg text-gray-700 mb-8">
                  {diabetesInfo.complicaciones.descripcion}
                </p>

                <div className="bg-green-50 border-l-4 border-green-600 rounded-r-lg p-6 mb-8">
                  <h4 className="font-bold text-gray-900 mb-3 text-lg flex items-center gap-2">
                    <Activity className="w-5 h-5 text-green-600" />
                    {diabetesInfo.complicaciones.mensajePrevencion}
                  </h4>
                  <p className="text-gray-700">
                    {diabetesInfo.complicaciones.textoPrevencion}
                  </p>
                </div>

                <div className="mb-8">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6">Complicaciones a largo plazo</h4>
                  <div className="space-y-6">
                    {diabetesInfo.complicaciones.cronicas.map((comp, idx) => {
                      const colors = [
                        'border-red-200 bg-red-50',
                        'border-orange-200 bg-orange-50',
                        'border-yellow-200 bg-yellow-50',
                        'border-green-200 bg-green-50',
                        'border-blue-200 bg-blue-50',
                        'border-purple-200 bg-purple-50',
                        'border-pink-200 bg-pink-50'
                      ];
                      return (
                        <div key={idx} className={`${colors[idx % colors.length]} border-l-4 rounded-r-xl p-6`}>
                          <h5 className="text-xl font-bold text-gray-900 mb-2">
                            {comp.nombre}
                          </h5>
                          <p className="text-gray-700 mb-2">{comp.descripcion}</p>
                          <p className="text-gray-600 text-sm">{comp.detalles}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-8">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Activity className="w-6 h-6 text-green-600" />
                    {diabetesInfo.complicaciones.comoPrevenirTitulo}
                  </h4>
                  <ul className="space-y-3">
                    {diabetesInfo.complicaciones.comoPrevenir.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-green-600 mt-1">•</span>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default InformacionDetalles;
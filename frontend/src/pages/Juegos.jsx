import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Shield, ArrowLeft, Gamepad2, Trophy, CheckCircle, XCircle } from 'lucide-react';
import { juegosEducativos } from '../mock';

const Juegos = () => {
  const navigate = useNavigate();
  const [selectedGame, setSelectedGame] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const handleStartQuiz = (game) => {
    setSelectedGame(game);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
  };

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
    const isCorrect = answerIndex === selectedGame.preguntas[currentQuestion].respuestaCorrecta;
    
    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < selectedGame.preguntas.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const handleResetQuiz = () => {
    setSelectedGame(null);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-violet-50">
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
          onClick={() => selectedGame ? handleResetQuiz() : navigate('/dashboard')}
          className="mb-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {selectedGame ? 'Volver a juegos' : 'Volver al menú principal'}
        </Button>

        {!selectedGame ? (
          <>
            <div className="text-center mb-12">
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-2xl shadow-lg">
                  <Gamepad2 className="w-12 h-12 text-white" />
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Juegos Educativos Interactivos
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Aprende sobre diabetes de manera divertida. Evalúa y mejora tus conocimientos con nuestros juegos interactivos.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {juegosEducativos.map((juego) => (
                <Card
                  key={juego.id}
                  className="group hover:shadow-2xl transition-all duration-300 border-2 hover:border-purple-300"
                >
                  <CardContent className="p-8 text-center">
                    <div className="flex justify-center mb-6">
                      <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Gamepad2 className="w-12 h-12 text-white" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {juego.titulo}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {juego.descripcion}
                    </p>
                    {juego.tipo === 'quiz' ? (
                      <Button
                        className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                        onClick={() => handleStartQuiz(juego)}
                      >
                        Iniciar Quiz
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        className="w-full"
                        disabled
                      >
                        Próximamente
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        ) : (
          <div className="max-w-3xl mx-auto">
            {!showResult ? (
              <Card className="border-2 border-purple-200">
                <CardContent className="p-8">
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-gray-900">{selectedGame.titulo}</h3>
                      <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-semibold">
                        {currentQuestion + 1} / {selectedGame.preguntas.length}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-purple-600 to-purple-700 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${((currentQuestion + 1) / selectedGame.preguntas.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-xl font-bold text-gray-900 mb-6">
                      {selectedGame.preguntas[currentQuestion].pregunta}
                    </h4>

                    <div className="space-y-3">
                      {selectedGame.preguntas[currentQuestion].opciones.map((opcion, index) => {
                        const isCorrect = index === selectedGame.preguntas[currentQuestion].respuestaCorrecta;
                        const isSelected = selectedAnswer === index;
                        
                        let buttonClass = 'w-full p-4 text-left border-2 rounded-xl transition-all duration-300 ';
                        
                        if (selectedAnswer === null) {
                          buttonClass += 'border-gray-200 hover:border-purple-300 hover:bg-purple-50';
                        } else if (isSelected && isCorrect) {
                          buttonClass += 'border-green-500 bg-green-50';
                        } else if (isSelected && !isCorrect) {
                          buttonClass += 'border-red-500 bg-red-50';
                        } else if (!isSelected && isCorrect) {
                          buttonClass += 'border-green-500 bg-green-50';
                        } else {
                          buttonClass += 'border-gray-200 opacity-50';
                        }

                        return (
                          <button
                            key={index}
                            onClick={() => selectedAnswer === null && handleAnswerSelect(index)}
                            disabled={selectedAnswer !== null}
                            className={buttonClass}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-gray-900 font-medium">{opcion}</span>
                              {selectedAnswer !== null && isCorrect && (
                                <CheckCircle className="w-6 h-6 text-green-600" />
                              )}
                              {selectedAnswer !== null && isSelected && !isCorrect && (
                                <XCircle className="w-6 h-6 text-red-600" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-2 border-purple-200">
                <CardContent className="p-12 text-center">
                  <Trophy className="w-24 h-24 text-yellow-500 mx-auto mb-6" />
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    ¡Quiz Completado!
                  </h3>
                  <p className="text-2xl text-gray-700 mb-8">
                    Tu puntuación: <span className="font-bold text-purple-600">{score}</span> de {selectedGame.preguntas.length}
                  </p>
                  
                  <div className="mb-8">
                    {score === selectedGame.preguntas.length && (
                      <p className="text-lg text-green-600 font-semibold">
                        ¡Perfecto! Tienes un excelente conocimiento sobre diabetes.
                      </p>
                    )}
                    {score >= selectedGame.preguntas.length / 2 && score < selectedGame.preguntas.length && (
                      <p className="text-lg text-blue-600 font-semibold">
                        ¡Buen trabajo! Sigues aprendiendo sobre diabetes.
                      </p>
                    )}
                    {score < selectedGame.preguntas.length / 2 && (
                      <p className="text-lg text-orange-600 font-semibold">
                        Sigue aprendiendo. Revisa la sección educativa para mejorar tus conocimientos.
                      </p>
                    )}
                  </div>

                  <div className="flex gap-4 justify-center">
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={handleResetQuiz}
                    >
                      Volver a Juegos
                    </Button>
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                      onClick={() => handleStartQuiz(selectedGame)}
                    >
                      Intentar de Nuevo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Juegos;
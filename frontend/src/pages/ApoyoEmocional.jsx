import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { ScrollArea } from '../components/ui/scroll-area';
import { Shield, ArrowLeft, Heart, BookOpen, MessageCircle, Send, Bot, User } from 'lucide-react';
import { apoyoEmocional } from '../mock';

const ApoyoEmocional = () => {
  const navigate = useNavigate();
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showArticleDetail, setShowArticleDetail] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    const messageText = inputMessage;
    setInputMessage('');
    setIsTyping(true);

    try {
      // Generar session_id único basado en el usuario
      const userName = sessionStorage.getItem('userName') || 'anonymous';
      const sessionId = `${userName}-${Date.now()}`;

      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
      const response = await fetch(`${BACKEND_URL}/api/chat/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session_id: sessionId,
          message: messageText
        })
      });

      if (!response.ok) {
        throw new Error('Error al enviar mensaje');
      }

      const data = await response.json();
      
      const aiMessage = {
        id: Date.now() + 1,
        text: data.message,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Lo siento, hubo un error al procesar tu mensaje. Por favor, inténtalo de nuevo.',
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleStartChat = () => {
    setShowChat(true);
    if (messages.length === 0) {
      const welcomeMessage = {
        id: Date.now(),
        text: '¡Hola! Soy tu asistente de apoyo emocional. Estoy aquí para escucharte y ayudarte. ¿Cómo te sientes hoy?',
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([welcomeMessage]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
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

        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-br from-pink-500 to-rose-600 p-4 rounded-2xl shadow-lg">
              <Heart className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Apoyo Emocional y Espiritual
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tu bienestar emocional es tan importante como tu salud física. Estamos aquí para acompañarte en cada paso.
          </p>
        </div>

        {!showArticleDetail ? (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Artículos y recursos */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-6 h-6 text-pink-600" />
                <h3 className="text-2xl font-bold text-gray-900">Artículos y Recursos</h3>
              </div>

              <div className="space-y-4">
                {apoyoEmocional.articulos.map((articulo) => (
                  <Card
                    key={articulo.id}
                    className="cursor-pointer transition-all duration-300 border-2 hover:shadow-lg hover:border-pink-300 border-gray-200"
                    onClick={() => {
                      setSelectedArticle(articulo);
                      setShowArticleDetail(true);
                    }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${
                            articulo.categoria === 'Emocional'
                              ? 'bg-pink-100 text-pink-700'
                              : 'bg-purple-100 text-purple-700'
                          }`}>
                            {articulo.categoria}
                          </span>
                          <h4 className="text-lg font-bold text-gray-900">{articulo.titulo}</h4>
                        </div>
                        <span className="text-sm text-gray-500">{articulo.tiempo}</span>
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {articulo.contenido}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Chat de apoyo */}
            <div>
            <div className="flex items-center gap-3 mb-6">
              <MessageCircle className="w-6 h-6 text-pink-600" />
              <h3 className="text-2xl font-bold text-gray-900">Chat de Apoyo con IA</h3>
            </div>

            {!showChat ? (
              <Card className="border-2 border-pink-200">
                <CardContent className="p-12 text-center">
                  <Bot className="w-20 h-20 text-pink-600 mx-auto mb-6" />
                  <h4 className="text-2xl font-bold text-gray-900 mb-4">
                    Habla con nuestro asistente de apoyo
                  </h4>
                  <p className="text-gray-600 mb-8">
                    Nuestro asistente con inteligencia artificial está disponible para escucharte,
                    brindarte apoyo emocional y responder tus preguntas sobre vivir con diabetes.
                  </p>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white px-8 py-6 text-lg shadow-lg"
                    onClick={handleStartChat}
                  >
                    Iniciar Conversación
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-2 border-pink-200">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-r from-pink-500 to-rose-600 p-4 rounded-t-lg">
                    <div className="flex items-center gap-3 text-white">
                      <Bot className="w-6 h-6" />
                      <div>
                        <h4 className="font-bold">Asistente de Apoyo</h4>
                        <p className="text-xs text-pink-100">En línea</p>
                      </div>
                    </div>
                  </div>

                  <ScrollArea className="h-96 p-4">
                    <div className="space-y-4">
                      {messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex items-start gap-3 ${
                            message.sender === 'user' ? 'flex-row-reverse' : ''
                          }`}
                        >
                          <div className={`p-2 rounded-full ${
                            message.sender === 'user' ? 'bg-blue-100' : 'bg-pink-100'
                          }`}>
                            {message.sender === 'user' ? (
                              <User className="w-5 h-5 text-blue-600" />
                            ) : (
                              <Bot className="w-5 h-5 text-pink-600" />
                            )}
                          </div>
                          <div className={`flex-1 ${
                            message.sender === 'user' ? 'text-right' : ''
                          }`}>
                            <div className={`inline-block max-w-xs lg:max-w-md rounded-2xl p-4 ${
                              message.sender === 'user'
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-900'
                            }`}>
                              <p className="text-sm">{message.text}</p>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">{message.timestamp}</p>
                          </div>
                        </div>
                      ))}
                      {isTyping && (
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-full bg-pink-100">
                            <Bot className="w-5 h-5 text-pink-600" />
                          </div>
                          <div className="bg-gray-100 rounded-2xl p-4">
                            <div className="flex gap-1">
                              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                            </div>
                          </div>
                        </div>
                      )}
                      <div ref={messagesEndRef} />
                    </div>
                  </ScrollArea>

                  <div className="p-4 border-t border-gray-200">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendMessage();
                      }}
                      className="flex gap-2"
                    >
                      <Input
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        placeholder="Escribe tu mensaje..."
                        className="flex-1"
                      />
                      <Button
                        type="submit"
                        size="icon"
                        className="bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </form>
                  </div>
                </CardContent>
              </Card>
            )}
            </div>
          </div>
        ) : (
          /* Vista de detalle del artículo */
          <div className="max-w-4xl mx-auto">
            <Button
              variant="ghost"
              onClick={() => {
                setShowArticleDetail(false);
                setSelectedArticle(null);
              }}
              className="mb-6 text-pink-600 hover:text-pink-700 hover:bg-pink-50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver a artículos
            </Button>

            <Card className="border-2 border-pink-200">
              <CardContent className="p-10">
                <div className="mb-6">
                  <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${
                    selectedArticle?.categoria === 'Emocional'
                      ? 'bg-pink-100 text-pink-700'
                      : 'bg-purple-100 text-purple-700'
                  }`}>
                    {selectedArticle?.categoria}
                  </span>
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    {selectedArticle?.titulo}
                  </h2>
                  <div className="flex items-center gap-2 text-gray-500">
                    <Heart className="w-5 h-5 text-pink-500" />
                    <span className="text-sm">Lectura: {selectedArticle?.tiempo}</span>
                  </div>
                </div>

                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {selectedArticle?.contenido}
                  </p>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="bg-pink-50 rounded-xl p-6">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Heart className="w-5 h-5 text-pink-600" />
                      ¿Necesitas más apoyo?
                    </h4>
                    <p className="text-gray-700 mb-4">
                      Si necesitas hablar con alguien o tienes preguntas, nuestro chat de IA está disponible para ayudarte.
                    </p>
                    <Button
                      onClick={() => {
                        setShowArticleDetail(false);
                        setShowChat(true);
                        if (messages.length === 0) {
                          const welcomeMessage = {
                            id: Date.now(),
                            text: '¡Hola! Soy tu asistente de apoyo emocional. Estoy aquí para escucharte y ayudarte. ¿Cómo te sientes hoy?',
                            sender: 'ai',
                            timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
                          };
                          setMessages([welcomeMessage]);
                        }
                      }}
                      className="bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white"
                    >
                      Ir al Chat de Apoyo
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
};

export default ApoyoEmocional;
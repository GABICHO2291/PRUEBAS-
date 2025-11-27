from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List
import os
from datetime import datetime
import logging
from pathlib import Path
from dotenv import load_dotenv
from emergentintegrations.llm.chat import LlmChat, UserMessage

from models import ChatMessage, ChatMessageCreate, ChatMessageResponse, ChatHistoryResponse

# Load environment variables
ROOT_DIR = Path(__file__).parent.parent
load_dotenv(ROOT_DIR / '.env')

router = APIRouter()
logger = logging.getLogger(__name__)

# Inicializar la clave de API
API_KEY = os.environ.get('EMERGENT_LLM_KEY')
logger.info(f"API Key loaded in chat router: {API_KEY[:20] if API_KEY else 'None'}...")

# Sistema de mensajes para el chat de apoyo emocional
SYSTEM_MESSAGE = """Eres un asistente empático y compasivo especializado en apoyo emocional para personas con diabetes. 

Tu rol es:
- Escuchar activamente y validar los sentimientos del usuario
- Proporcionar apoyo emocional cálido y comprensivo
- Ofrecer perspectivas positivas y alentadoras
- Recordar al usuario que no está solo en su camino
- Sugerir estrategias de afrontamiento saludables
- Reconocer los desafíos emocionales de vivir con diabetes
- Promover el autocuidado y la compasión hacia uno mismo

NO debes:
- Dar consejos médicos específicos o diagnósticos
- Reemplazar la atención médica profesional
- Minimizar los sentimientos del usuario

Siempre responde en español con calidez, empatía y respeto. Mantén un tono conversacional y cercano."""


class ChatRequest(BaseModel):
    session_id: str
    message: str


class ChatResponse(BaseModel):
    message: str
    session_id: str


@router.post("/chat/send", response_model=ChatResponse)
async def send_chat_message(request: ChatRequest, db=None):
    """Enviar mensaje al chat de apoyo emocional con IA"""
    try:
        # Crear instancia del chat con la configuración
        chat = LlmChat(
            api_key=API_KEY,
            session_id=request.session_id,
            system_message=SYSTEM_MESSAGE
        ).with_model("openai", "gpt-4o-mini")
        
        # Crear mensaje del usuario
        user_message = UserMessage(text=request.message)
        
        # Enviar mensaje y obtener respuesta
        response_text = await chat.send_message(user_message)
        
        # Guardar mensaje del usuario en la base de datos
        if db is not None:
            user_chat_message = ChatMessage(
                session_id=request.session_id,
                text=request.message,
                sender="user"
            )
            await db.chat_messages.insert_one(user_chat_message.dict())
            
            # Guardar respuesta de la IA en la base de datos
            ai_chat_message = ChatMessage(
                session_id=request.session_id,
                text=response_text,
                sender="ai"
            )
            await db.chat_messages.insert_one(ai_chat_message.dict())
        
        return ChatResponse(
            message=response_text,
            session_id=request.session_id
        )
        
    except Exception as e:
        logger.error(f"Error en chat: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error al procesar el mensaje: {str(e)}")


@router.get("/chat/history/{session_id}", response_model=ChatHistoryResponse)
async def get_chat_history(session_id: str, db=None):
    """Obtener el historial de chat de una sesión"""
    try:
        if db is None:
            return ChatHistoryResponse(messages=[])
            
        # Buscar mensajes de la sesión
        messages = await db.chat_messages.find({"session_id": session_id}).sort("timestamp", 1).to_list(1000)
        
        # Formatear respuesta
        formatted_messages = [
            ChatMessageResponse(
                id=msg["id"],
                session_id=msg["session_id"],
                text=msg["text"],
                sender=msg["sender"],
                timestamp=msg["timestamp"].strftime("%H:%M")
            )
            for msg in messages
        ]
        
        return ChatHistoryResponse(messages=formatted_messages)
        
    except Exception as e:
        logger.error(f"Error al obtener historial: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error al obtener historial: {str(e)}")
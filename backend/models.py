from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid


class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class StatusCheckCreate(BaseModel):
    client_name: str


class ChatMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    text: str
    sender: str  # 'user' or 'ai'
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class ChatMessageCreate(BaseModel):
    session_id: str
    text: str


class ChatMessageResponse(BaseModel):
    id: str
    session_id: str
    text: str
    sender: str
    timestamp: str


class ChatHistoryResponse(BaseModel):
    messages: List[ChatMessageResponse]
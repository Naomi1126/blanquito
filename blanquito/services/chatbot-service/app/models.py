from pydantic import BaseModel, Field
from typing import List, Literal, Optional

Role = Literal["user", "assistant", "system"]

class Message(BaseModel):
    role: Role
    content: str

class ChatRequest(BaseModel):
    conversation_id: Optional[str] = None
    messages: List[Message] = Field(default_factory=list)
    model: str = "stub"
    temperature: float = 0.2

class ChatResponse(BaseModel):
    assistant_message: Message
    conversation_id: str

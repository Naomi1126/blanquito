from fastapi import APIRouter
from app.models import ChatRequest, ChatResponse, Message

router = APIRouter(prefix="/v1", tags=["chat"])

@router.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest):
    # Bot mínimo: responde según el último mensaje del usuario
    last_user = next((m for m in reversed(req.messages) if m.role == "user"), None)
    if last_user is None:
        reply = "¿En qué te ayudo hoy?"
    else:
        reply = f"Me dijiste: '{last_user.content}'. Puedo darte pasos o ejemplos si quieres."

    return ChatResponse(
        assistant_message=Message(role="assistant", content=reply),
        conversation_id=req.conversation_id or "dev-123"
    )


import { useState, useRef, useEffect } from "react";
import { X, Send, Sparkles } from "lucide-react";
import "./AssistantWidget.scss";

const AssistantWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chatId, setChatId] = useState(null);

const [position, setPosition] = useState(null);

const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hey! 👋 I'm Alpha AI. How can I help you today?",
    },
  ]);

const dragRef = useRef({
  active: false,
  moved: false,
  startX: 0,
  startY: 0,
  initialX: 0,
  initialY: 0,
});
const messagesEndRef = useRef(null);

useEffect(() => {
  messagesEndRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [messages]);



  

  
const handleSubmit = async (e) => {
  e.preventDefault();

  const userMessage = input.trim();

  if (!userMessage || isLoading) return;

  setMessages((prev) => [
    ...prev,
    { role: "user", content: userMessage },
  ]);

  setInput("");
  setIsLoading(true);

  try {
    const response = await fetch(
      "http://localhost:5000/api/assistant/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          chatId,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong.");
    }

    // Store conversation ID for future messages
    setChatId(data.chatId);

    const assistantReply = [...(data.chat?.messages || [])]
      .reverse()
      .find((message) => message.role === "assistant")?.content;

    if (!assistantReply) {
      throw new Error("No AI response received.");
    }

    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: assistantReply },
    ]);

  } catch (error) {
    console.error("Alpha AI Error:", error);

    let errorMessage = "Something went wrong. Please try again.";

    if (error.name === "TypeError") {
      errorMessage =
        "Unable to connect to Alpha AI. Please check your internet or server connection.";
    } else if (error.message) {
      errorMessage = error.message;
    }

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: errorMessage,
      },
    ]);

  } finally {
    setIsLoading(false);
  }
};


//  for drag //

const handlePointerDown = (e) => {
  if (e.button !== 0) return;

  const rect = e.currentTarget.getBoundingClientRect();

  dragRef.current = {
    active: true,
    moved: false,
    startX: e.clientX,
    startY: e.clientY,
    initialX: rect.left,
    initialY: rect.top,
  };

  e.currentTarget.setPointerCapture(e.pointerId);
};

const handlePointerMove = (e) => {
  if (!dragRef.current.active) return;

  const dx = e.clientX - dragRef.current.startX;
  const dy = e.clientY - dragRef.current.startY;

  if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
    dragRef.current.moved = true;
  }

  if (!dragRef.current.moved) return;

  const button = e.currentTarget;
  const maxX = window.innerWidth - button.offsetWidth;
  const maxY = window.innerHeight - button.offsetHeight;

  setPosition({
    x: Math.max(0, Math.min(maxX, dragRef.current.initialX + dx)),
    y: Math.max(0, Math.min(maxY, dragRef.current.initialY + dy)),
  });
};

const handlePointerUp = (e) => {
  dragRef.current.active = false;

  const rect = e.currentTarget.getBoundingClientRect();

  const buttonWidth = rect.width;
  const buttonHeight = rect.height;

  const snapToLeft = rect.left + buttonWidth / 2 < window.innerWidth / 2;

  const newX = snapToLeft
    ? 16
    : window.innerWidth - buttonWidth - 16;

  const newY = Math.max(
    16,
    Math.min(
      rect.top,
      window.innerHeight - buttonHeight - 16
    )
  );

  if (dragRef.current.moved) {
    setPosition({
      x: newX,
      y: newY,
    });
  }

  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
    e.currentTarget.releasePointerCapture(e.pointerId);
  }
};

  
  return (
    <div className="assistant-widget">
      {isOpen && (
        <div className="assistant-widget__panel">
          <div className="assistant-widget__header">
            <div className="assistant-widget__identity">
              <div className="assistant-widget__avatar">
                <Sparkles size={20} />
              </div>

              <div>
                <h3>Alpha AI</h3>
                <span>Here to help you build</span>
              </div>
            </div>

            <button
              className="assistant-widget__close"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              <X size={20} />
            </button>
          </div>

          <div className="assistant-widget__messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`assistant-widget__message assistant-widget__message--${message.role}`}
              >
                {message.content}
              </div>
            ))}

           {isLoading && (
  <div className="assistant-widget__typing">
    <span>Alpha AI</span>
    <div className="assistant-widget__dots">
      <span />
      <span />
      <span />
    </div>
  </div>
)}
            
            <div ref={messagesEndRef} />
          </div>

          <form
            className="assistant-widget__input-area"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              placeholder="Ask Alpha AI anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}


<button
  className="assistant-widget__trigger"
  onPointerDown={handlePointerDown}
  onPointerMove={handlePointerMove}
  onPointerUp={handlePointerUp}
  onClick={() => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }

    setIsOpen(!isOpen);
  }}
  style={
    position
      ? {
          position: "fixed",
          left: `${position.x}px`,
          top: `${position.y}px`,
          right: "auto",
          bottom: "auto",
        }
      : {}
  }
  aria-label={isOpen ? "Close Alpha AI" : "Open Alpha AI"}
>
  {isOpen ? (
    <X size={25} />
  ) : (
    <span className="assistant-widget__orb">
      <span className="assistant-widget__orb-core">
        <Sparkles size={26} />
      </span>

      <span className="assistant-widget__orb-particle orb-particle--one" />
      <span className="assistant-widget__orb-particle orb-particle--two" />
      <span className="assistant-widget__orb-particle orb-particle--three" />
    </span>
  )}
</button>

    </div>
  );
};

export default AssistantWidget;

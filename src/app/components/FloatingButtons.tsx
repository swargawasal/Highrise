import { useState, useRef, useEffect, useCallback } from "react";
import { X, Send, ChevronRight, MapPin, BookOpen, UtensilsCrossed } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────
type Role = "assistant" | "user";
interface Message {
  id: number;
  role: Role;
  text: string;
  type?: "dish-cards" | "quick-actions" | "text";
}

// ─── Dish Data ────────────────────────────────────────────────────────────────
const dishes = [
  {
    name: "Arabian Mandi",
    emoji: "🍖",
    desc: "Slow-cooked whole lamb with aromatic basmati rice & tangy salsa. A true Arabian feast.",
    price: "AED 185",
    tag: "Best Seller",
  },
  {
    name: "Chicken Alfaham",
    emoji: "🔥",
    desc: "Charcoal-grilled whole chicken marinated in Emirati spices. Crispy outside, juicy inside.",
    price: "AED 95",
    tag: "Customer Favorite",
  },
  {
    name: "Grill Chicken Platter",
    emoji: "🍗",
    desc: "Half chicken grilled to perfection with garlic butter sauce, fries & garden salad.",
    price: "AED 72",
    tag: "Chef's Pick",
  },
  {
    name: "Butter Chicken",
    emoji: "🍛",
    desc: "Tender chicken in rich, creamy tomato-butter masala. Served with soft garlic naan.",
    price: "AED 78",
    tag: "Indian Special",
  },
  {
    name: "Shawarma Royale",
    emoji: "🌯",
    desc: "Slow-roasted chicken or beef wrapped in fresh bread with garlic sauce & pickles.",
    price: "AED 32",
    tag: "Street Favorite",
  },
];

// ─── Contextual scroll messages ────────────────────────────────────────────
const scrollMessages: Record<string, string> = {
  menu: "Looking for something special? 😋 Our Arabian Mandi and Alfaham are customer favorites 🔥 Want me to walk you through the top dishes?",
  gallery: "Beautiful, isn't it? 📸 Every corner of Highrise is designed for a perfect dining experience. Would you like to reserve a table?",
  reservation: "Ready to dine with us? 🍽️ Fill in the form and we'll confirm your table within 24 hours!",
  location: "We're at Level 32, Highrise Tower on Sheikh Zayed Road — stunning city views included! 🌆",
  dishes: "These are just a few of our stars 🌟 Want the full dish breakdown with ingredients and pricing?",
};

// ─── Bot replies ──────────────────────────────────────────────────────────
function getBotReply(text: string): string {
  const l = text.toLowerCase();
  if (l.includes("mandi") || l.includes("lamb"))
    return "Arabian Mandi 🍖 is our showstopper — slow-cooked whole lamb on fragrant basmati rice. Best for groups! Shall I help you reserve a table for this?";
  if (l.includes("alfaham") || l.includes("charcoal"))
    return "Chicken Alfaham 🔥 is hands-down our #1 bestseller. Charcoal-grilled with Emirati spices — you simply can't leave without trying it!";
  if (l.includes("shawarma"))
    return "Our Shawarma Royale 🌯 is freshly carved, wrapped to order with garlic sauce and crispy pickles. A crowd pleaser at AED 32!";
  if (l.includes("butter chicken") || l.includes("indian"))
    return "Butter Chicken 🍛 is silky, rich, and utterly comforting. Paired with our hand-puffed garlic naan — pure magic! 😍";
  if (l.includes("grill") || l.includes("grilled"))
    return "Our Grill Platter 🍗 is the go-to for grill lovers — juicy, charred, and served with fries and salad. Want to add it to a table reservation?";
  if (l.includes("menu") || l.includes("food") || l.includes("eat"))
    return "I'd love to help you explore our menu! 🍽️ Shall I recommend popular dishes, or are you looking for something specific — Arabian, Indian, or Grills?";
  if (l.includes("book") || l.includes("reserv") || l.includes("table"))
    return "Wonderful! 🎉 I'll take you to our reservation form right now. Just scroll up or click the button — we'd love to host you!";
  if (l.includes("location") || l.includes("where") || l.includes("address"))
    return "We're at Level 32, Highrise Tower, Sheikh Zayed Road, Dubai. Open daily — Mon–Thu 12 PM–11 PM, Fri–Sat till midnight! 📍";
  if (l.includes("hour") || l.includes("open") || l.includes("time") || l.includes("when"))
    return "Our doors are open:\n🕛 Mon–Thu: 12 PM – 11 PM\n🕛 Fri–Sat: 12 PM – 12 AM\n🕐 Sunday: 1 PM – 10 PM\nWe'd love to see you! 😊";
  if (l.includes("price") || l.includes("cost") || l.includes("expensive") || l.includes("cheap"))
    return "Our menu ranges from AED 32 for Shawarma to AED 185 for the full Arabian Mandi. Premium quality, fair prices — always worth it! 💛";
  if (l.includes("whatsapp") || l.includes("order") || l.includes("delivery"))
    return "You can order directly on WhatsApp! 📲 I'll open the chat for you with a pre-filled message. Tap 'Order on WhatsApp' below!";
  if (l.includes("hello") || l.includes("hi") || l.includes("hey") || l.includes("salam"))
    return "Ahlan wa Sahlan! 👋 Welcome to Highrise Restaurant. I'm your digital host — here to help you find the perfect dish or reserve your table. What can I do for you?";
  if (l.includes("thank") || l.includes("shukran"))
    return "You're so welcome! 😊 Enjoy every bite at Highrise. If you need anything at all, I'm right here. Bon appétit! 🍽️✨";
  return "That's a great question! 😊 For the best experience, I'd suggest trying our Arabian Mandi or Chicken Alfaham — both are absolute must-tries. Want to see all our popular dishes?";
}

// ─── CSS Keyframe injector ────────────────────────────────────────────────
const STYLE_ID = "highrise-chatbot-styles";
function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    @keyframes hr-float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-7px); }
    }
    @keyframes hr-breathe {
      0%, 100% { box-shadow: 0 0 0 0 rgba(201,168,76,0.5), 0 0 0 0 rgba(201,168,76,0.3); transform: scale(1); }
      50% { box-shadow: 0 0 0 10px rgba(201,168,76,0.12), 0 0 0 20px rgba(201,168,76,0.05); transform: scale(1.06); }
    }
    @keyframes hr-wave {
      0%, 100% { transform: rotate(0deg); }
      20% { transform: rotate(-20deg); }
      40% { transform: rotate(15deg); }
      60% { transform: rotate(-10deg); }
      80% { transform: rotate(8deg); }
    }
    @keyframes hr-bubble-in {
      0% { opacity: 0; transform: scale(0.7) translateY(10px); transform-origin: bottom right; }
      100% { opacity: 1; transform: scale(1) translateY(0); transform-origin: bottom right; }
    }
    @keyframes hr-slide-up {
      0% { opacity: 0; transform: translateY(20px) scale(0.95); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes hr-msg-in {
      0% { opacity: 0; transform: translateX(-12px); }
      100% { opacity: 1; transform: translateX(0); }
    }
    @keyframes hr-msg-user-in {
      0% { opacity: 0; transform: translateX(12px); }
      100% { opacity: 1; transform: translateX(0); }
    }
    @keyframes hr-blink {
      0%, 80%, 100% { opacity: 0; }
      40% { opacity: 1; }
    }
    @keyframes hr-ping-gold {
      0% { transform: scale(1); opacity: 0.7; }
      100% { transform: scale(2.2); opacity: 0; }
    }
    @keyframes hr-shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    .hr-float { animation: hr-float 3.2s ease-in-out infinite; }
    .hr-breathe { animation: hr-breathe 2.8s ease-in-out infinite; }
    .hr-wave { animation: hr-wave 1.4s ease-in-out; }
    .hr-bubble-in { animation: hr-bubble-in 0.38s cubic-bezier(0.34,1.56,0.64,1) forwards; }
    .hr-slide-up { animation: hr-slide-up 0.42s cubic-bezier(0.34,1.2,0.64,1) forwards; }
    .hr-msg-in { animation: hr-msg-in 0.32s ease-out forwards; }
    .hr-msg-user-in { animation: hr-msg-user-in 0.32s ease-out forwards; }
    .hr-dot-1 { animation: hr-blink 1.4s 0.0s infinite; }
    .hr-dot-2 { animation: hr-blink 1.4s 0.2s infinite; }
    .hr-dot-3 { animation: hr-blink 1.4s 0.4s infinite; }
    .hr-ping { animation: hr-ping-gold 1.6s ease-out infinite; }
    .hr-shimmer-btn {
      background: linear-gradient(90deg, #C9A84C 0%, #F0D080 40%, #C9A84C 60%, #A0783A 100%);
      background-size: 200% auto;
      animation: hr-shimmer 2.5s linear infinite;
    }
  `;
  document.head.appendChild(style);
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function FloatingButtons() {
  useEffect(() => { injectStyles(); }, []);

  const [chatOpen, setChatOpen] = useState(false);
  const [waving, setWaving] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "assistant",
      text: "Hi! Welcome to Highrise Restaurant 🍽️\nFeeling hungry already? 😄\nI can help you choose the best dishes or reserve a table.",
      type: "text",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [showDishCards, setShowDishCards] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollSectionRef = useRef<string>("");
  const hasShownIdleRef = useRef(false);

  // ── Wave on mount ──────────────────────────────────────────────────────
  useEffect(() => {
    const t1 = setTimeout(() => setWaving(true), 600);
    const t2 = setTimeout(() => setWaving(false), 2200);
    const t3 = setTimeout(() => {
      if (!bubbleDismissed && !chatOpen) setShowBubble(true);
    }, 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  // ── Auto-scroll messages ───────────────────────────────────────────────
  useEffect(() => {
    if (chatOpen) setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), 60);
  }, [messages, chatOpen, typing]);

  // ── Idle detection ─────────────────────────────────────────────────────
  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    if (!chatOpen && !hasShownIdleRef.current) {
      idleTimerRef.current = setTimeout(() => {
        if (!chatOpen && !bubbleDismissed) {
          hasShownIdleRef.current = true;
          setShowBubble(true);
        }
      }, 12000);
    }
  }, [chatOpen, bubbleDismissed]);

  useEffect(() => {
    const events = ["mousemove", "keydown", "touchstart", "click"];
    events.forEach((e) => window.addEventListener(e, resetIdleTimer, { passive: true }));
    resetIdleTimer();
    return () => {
      events.forEach((e) => window.removeEventListener(e, resetIdleTimer));
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [resetIdleTimer]);

  // ── Scroll contextual messages ─────────────────────────────────────────
  useEffect(() => {
    const sections = ["menu", "gallery", "reservation", "location", "dishes"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (sections.includes(id) && id !== lastScrollSectionRef.current && !chatOpen) {
              lastScrollSectionRef.current = id;
              const msg = scrollMessages[id];
              if (msg) {
                setTimeout(() => {
                  if (!chatOpen) {
                    setShowBubble(false);
                    setTimeout(() => {
                      if (!chatOpen) {
                        setBubbleDismissed(false);
                        setShowBubble(true);
                      }
                    }, 200);
                  }
                }, 1200);
              }
            }
          }
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [chatOpen]);

  // ── Helpers ────────────────────────────────────────────────────────────
  const openChat = () => {
    setChatOpen(true);
    setShowBubble(false);
    setBubbleDismissed(true);
    setWaving(false);
  };

  const closeChat = () => setChatOpen(false);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setChatOpen(false);
  };

  const addBotMessage = (text: string, delay = 900) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), role: "assistant", text, type: "text" },
      ]);
    }, delay);
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userText = input.trim();
    setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: userText }]);
    setInput("");
    const reply = getBotReply(userText);
    addBotMessage(reply);
    // if booking intent
    if (/(book|reserv|table)/i.test(userText)) {
      setTimeout(() => scrollTo("#reservation"), 2200);
    }
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case "dishes":
        setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: "Recommend popular dishes" }]);
        setShowDishCards(true);
        addBotMessage("Here are our most-loved dishes! 🌟 Tap any to learn more, or let me know if you'd like to try one tonight.", 700);
        break;
      case "menu":
        setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: "View Menu" }]);
        addBotMessage("Taking you to our full menu right now! 📖 We've got Arabian, Indian, Grills, and refreshing Beverages waiting for you.", 700);
        setTimeout(() => scrollTo("#menu"), 1600);
        break;
      case "book":
        setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: "Book a Table" }]);
        addBotMessage("Excellent choice! 🎉 Let me open the reservation form for you. We look forward to hosting you at Highrise!", 700);
        setTimeout(() => scrollTo("#reservation"), 1600);
        break;
      case "location":
        setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: "Show Location" }]);
        addBotMessage("We're at Level 32, Highrise Tower, Sheikh Zayed Road, Dubai 📍 — incredible skyline views included! Taking you there now.", 700);
        setTimeout(() => scrollTo("#location"), 1600);
        break;
      case "whatsapp":
        setMessages((prev) => [...prev, { id: Date.now(), role: "user", text: "Order on WhatsApp" }]);
        addBotMessage("Opening WhatsApp now! 📲 Your order message is pre-filled — just hit send and we'll get cooking! 🍳", 700);
        setTimeout(() => {
          window.open(
            "https://wa.me/1234567890?text=Hello%20Highrise%20Restaurant%2C%20I%20would%20like%20to%20place%20an%20order.",
            "_blank"
          );
        }, 1600);
        break;
    }
  };

  // ─── Render ──────────────────────────────────────────────────────────────
  return (
    <>
      {/* ── WhatsApp Floating Button ── */}
      <a
        href="https://wa.me/1234567890?text=Hello%20Highrise%20Restaurant%2C%20I%20would%20like%20to%20place%20an%20order."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed z-40 flex items-center justify-center w-13 h-13 shadow-xl transition-all duration-300 hover:scale-110 group"
        style={{
          bottom: "120px",
          right: "24px",
          width: "52px",
          height: "52px",
          background: "#25D366",
          borderRadius: "50%",
        }}
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="white" width="24" height="24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span
          className="absolute right-14 whitespace-nowrap px-3 py-1.5 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            fontFamily: "'Jost', sans-serif",
            background: "#1A0E00",
            color: "#C9A84C",
            border: "1px solid rgba(201,168,76,0.3)",
            borderRadius: "4px",
          }}
        >
          Order on WhatsApp
        </span>
      </a>

      {/* ── Speech Bubble ── */}
      {showBubble && !chatOpen && (
        <div
          className="fixed z-50 hr-bubble-in cursor-pointer"
          style={{ bottom: "92px", right: "88px", maxWidth: "230px" }}
          onClick={openChat}
        >
          <div
            className="px-4 py-3 shadow-2xl"
            style={{
              background: "linear-gradient(135deg, #1A0E00 0%, #2C1500 100%)",
              border: "1px solid rgba(201,168,76,0.4)",
              borderRadius: "16px 16px 4px 16px",
              position: "relative",
            }}
          >
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.78rem",
                color: "rgba(255,255,255,0.88)",
                lineHeight: 1.55,
                fontWeight: 300,
              }}
            >
              {lastScrollSectionRef.current && scrollMessages[lastScrollSectionRef.current]
                ? scrollMessages[lastScrollSectionRef.current]
                : !hasShownIdleRef.current
                ? "👋 Welcome! Need help choosing a dish or booking a table?"
                : "Need help deciding what to eat? I can recommend dishes for you! 🍽️"}
            </p>
            {/* Close x */}
            <button
              className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center rounded-full"
              style={{ background: "#C9A84C", color: "#0F0802" }}
              onClick={(e) => {
                e.stopPropagation();
                setShowBubble(false);
                setBubbleDismissed(true);
              }}
            >
              <X size={10} />
            </button>
            {/* Tail */}
            <div
              style={{
                position: "absolute",
                bottom: "-8px",
                right: "14px",
                width: 0,
                height: 0,
                borderLeft: "8px solid transparent",
                borderRight: "0px solid transparent",
                borderTop: "8px solid rgba(201,168,76,0.4)",
              }}
            />
          </div>
        </div>
      )}

      {/* ── Assistant Character Button ── */}
      {!chatOpen && (
        <div
          className="fixed z-50 hr-float"
          style={{ bottom: "24px", right: "24px" }}
        >
          {/* Breathing ring */}
          <div
            className="absolute inset-0 rounded-full hr-ping"
            style={{
              background: "rgba(201,168,76,0.25)",
              borderRadius: "50%",
            }}
          />
          <button
            onClick={openChat}
            className="relative flex items-center justify-center hr-breathe"
            style={{
              width: "60px",
              height: "60px",
              background: "linear-gradient(145deg, #2A1600 0%, #1A0E00 100%)",
              border: "2px solid #C9A84C",
              borderRadius: "50%",
              cursor: "pointer",
              outline: "none",
            }}
            aria-label="Open AI Assistant"
          >
            {/* Chef Hat SVG character */}
            <span
              className={waving ? "hr-wave" : ""}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px", lineHeight: 1 }}
            >
              🍽️
            </span>
          </button>

          {/* "AI Host" label */}
          <div
            className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5"
            style={{
              background: "rgba(201,168,76,0.9)",
              borderRadius: "20px",
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.55rem",
              fontWeight: 600,
              color: "#0F0802",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            AI Host
          </div>
        </div>
      )}

      {/* ── Chat Panel ── */}
      {chatOpen && (
        <div
          className="fixed z-50 flex flex-col hr-slide-up"
          style={{
            bottom: "20px",
            right: "20px",
            width: "360px",
            maxWidth: "calc(100vw - 32px)",
            maxHeight: "580px",
            borderRadius: "20px 20px 8px 20px",
            background: "#0F0802",
            border: "1px solid rgba(201,168,76,0.3)",
            boxShadow: "0 24px 64px rgba(0,0,0,0.7), 0 0 0 1px rgba(201,168,76,0.1)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* ── Header ── */}
          <div
            style={{
              background: "linear-gradient(135deg, #1A0E00 0%, #2C1500 100%)",
              borderBottom: "1px solid rgba(201,168,76,0.18)",
              padding: "14px 16px",
              flexShrink: 0,
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div
                  className="relative flex items-center justify-center"
                  style={{
                    width: "44px",
                    height: "44px",
                    background: "linear-gradient(145deg, #C9A84C, #A0783A)",
                    borderRadius: "50%",
                    fontSize: "20px",
                    flexShrink: 0,
                  }}
                >
                  🍽️
                  {/* Online dot */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "2px",
                      right: "2px",
                      width: "10px",
                      height: "10px",
                      background: "#25D366",
                      borderRadius: "50%",
                      border: "2px solid #1A0E00",
                    }}
                  />
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.05rem",
                      fontWeight: 600,
                      color: "#ffffff",
                      lineHeight: 1.2,
                    }}
                  >
                    Highrise AI Host
                  </p>
                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.65rem",
                      color: "rgba(255,255,255,0.45)",
                      fontWeight: 300,
                    }}
                  >
                    Your personal dining assistant ✨
                  </p>
                </div>
              </div>
              <button
                onClick={closeChat}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "50%",
                  width: "32px",
                  height: "32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "rgba(255,255,255,0.6)",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,168,76,0.15)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#C9A84C";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)";
                  (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.6)";
                }}
              >
                <X size={14} />
              </button>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {[
                { id: "dishes", label: "🍖 Popular Dishes", icon: null },
                { id: "menu", label: "📖 View Menu", icon: null },
                { id: "book", label: "🗓️ Book Table", icon: null },
                { id: "location", label: "📍 Location", icon: null },
                { id: "whatsapp", label: "📲 Order WhatsApp", icon: null },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => handleQuickAction(btn.id)}
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "0.62rem",
                    fontWeight: 500,
                    color: "#C9A84C",
                    background: "rgba(201,168,76,0.08)",
                    border: "1px solid rgba(201,168,76,0.25)",
                    borderRadius: "20px",
                    padding: "4px 10px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,168,76,0.2)";
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "#C9A84C";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,168,76,0.08)";
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(201,168,76,0.25)";
                  }}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* ── Messages ── */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "14px 14px 8px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              scrollbarWidth: "thin",
              scrollbarColor: "rgba(201,168,76,0.2) transparent",
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={msg.role === "user" ? "hr-msg-user-in" : "hr-msg-in"}
                style={{
                  display: "flex",
                  justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                  alignItems: "flex-end",
                  gap: "8px",
                }}
              >
                {/* Bot avatar */}
                {msg.role === "assistant" && (
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      background: "linear-gradient(145deg, #C9A84C, #A0783A)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "13px",
                      flexShrink: 0,
                    }}
                  >
                    🍽️
                  </div>
                )}

                <div
                  style={{
                    maxWidth: "82%",
                    padding: "10px 13px",
                    borderRadius:
                      msg.role === "assistant" ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
                    background:
                      msg.role === "user"
                        ? "linear-gradient(135deg, #C9A84C, #A0783A)"
                        : "rgba(255,255,255,0.06)",
                    border:
                      msg.role === "user"
                        ? "none"
                        : "1px solid rgba(201,168,76,0.14)",
                    color: msg.role === "user" ? "#0F0802" : "rgba(255,255,255,0.82)",
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "0.8rem",
                    lineHeight: 1.6,
                    fontWeight: msg.role === "user" ? 500 : 300,
                    whiteSpace: "pre-line",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Dish Cards */}
            {showDishCards && (
              <div className="hr-msg-in flex flex-col gap-2 mt-1">
                {dishes.map((dish) => (
                  <div
                    key={dish.name}
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(201,168,76,0.18)",
                      borderRadius: "12px",
                      padding: "10px 12px",
                      display: "flex",
                      gap: "10px",
                      alignItems: "flex-start",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.45)";
                      (e.currentTarget as HTMLDivElement).style.background = "rgba(201,168,76,0.06)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.18)";
                      (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.04)";
                    }}
                  >
                    <span style={{ fontSize: "22px", lineHeight: 1, flexShrink: 0, marginTop: "2px" }}>
                      {dish.emoji}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span
                          style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            fontSize: "0.95rem",
                            fontWeight: 600,
                            color: "#ffffff",
                          }}
                        >
                          {dish.name}
                        </span>
                        <span
                          style={{
                            fontFamily: "'Jost', sans-serif",
                            fontSize: "0.72rem",
                            color: "#C9A84C",
                            fontWeight: 600,
                          }}
                        >
                          {dish.price}
                        </span>
                      </div>
                      <span
                        style={{
                          fontFamily: "'Jost', sans-serif",
                          fontSize: "0.6rem",
                          color: "#C9A84C",
                          background: "rgba(201,168,76,0.1)",
                          padding: "1px 7px",
                          borderRadius: "20px",
                          border: "1px solid rgba(201,168,76,0.2)",
                          display: "inline-block",
                          marginBottom: "4px",
                        }}
                      >
                        {dish.tag}
                      </span>
                      <p
                        style={{
                          fontFamily: "'Jost', sans-serif",
                          fontSize: "0.72rem",
                          color: "rgba(255,255,255,0.5)",
                          fontWeight: 300,
                          lineHeight: 1.5,
                          marginTop: "2px",
                        }}
                      >
                        {dish.desc}
                      </p>
                    </div>
                  </div>
                ))}
                {/* Book after dishes */}
                <button
                  onClick={() => handleQuickAction("book")}
                  className="hr-shimmer-btn"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    color: "#0F0802",
                    border: "none",
                    borderRadius: "8px",
                    padding: "10px 16px",
                    cursor: "pointer",
                    marginTop: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                  }}
                >
                  🗓️ Reserve a Table for Tonight
                  <ChevronRight size={12} />
                </button>
              </div>
            )}

            {/* Typing indicator */}
            {typing && (
              <div className="hr-msg-in flex items-end gap-2">
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    background: "linear-gradient(145deg, #C9A84C, #A0783A)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "13px",
                    flexShrink: 0,
                  }}
                >
                  🍽️
                </div>
                <div
                  style={{
                    padding: "12px 16px",
                    borderRadius: "4px 16px 16px 16px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(201,168,76,0.14)",
                    display: "flex",
                    gap: "5px",
                    alignItems: "center",
                  }}
                >
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className={`hr-dot-${i + 1}`}
                      style={{
                        width: "7px",
                        height: "7px",
                        borderRadius: "50%",
                        background: "#C9A84C",
                        opacity: 0,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* ── Input Area ── */}
          <div
            style={{
              borderTop: "1px solid rgba(201,168,76,0.12)",
              padding: "10px 12px",
              display: "flex",
              gap: "8px",
              alignItems: "center",
              flexShrink: 0,
              background: "rgba(10,5,0,0.6)",
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask about dishes, hours, or reservations..."
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(201,168,76,0.18)",
                borderRadius: "20px",
                padding: "9px 14px",
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.78rem",
                fontWeight: 300,
                color: "#ffffff",
                outline: "none",
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.18)")}
            />
            <button
              onClick={sendMessage}
              style={{
                width: "36px",
                height: "36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: input.trim() ? "#C9A84C" : "rgba(201,168,76,0.1)",
                border: "1px solid rgba(201,168,76,0.3)",
                borderRadius: "50%",
                cursor: input.trim() ? "pointer" : "default",
                transition: "all 0.2s",
                flexShrink: 0,
              }}
            >
              <Send size={14} color={input.trim() ? "#0F0802" : "rgba(201,168,76,0.35)"} />
            </button>
          </div>

          {/* Powered by footer */}
          <div
            style={{
              background: "rgba(10,5,0,0.8)",
              borderTop: "1px solid rgba(201,168,76,0.06)",
              padding: "6px 14px",
              textAlign: "center",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.55rem",
                color: "rgba(255,255,255,0.2)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              ✦ Highrise Digital Host · AI Powered
            </span>
          </div>
        </div>
      )}
    </>
  );
}

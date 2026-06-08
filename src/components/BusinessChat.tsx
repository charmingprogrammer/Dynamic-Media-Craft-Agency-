import { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────
// CONFIG
// ─────────────────────────────────────────────────────────────
const WHATSAPP_NUMBER = "918292857826";
const BUSINESS_EMAIL = "dynamicmediacraft@gmail.com";
const STORAGE_KEY = "dmc-chat-v3";

// GOOGLE SHEET WEB APP URL
// Replace this with your deployed Apps Script URL
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxVpvV9tvHWWc6CcbWqYmabpiZStXaVHWw3epgOwHKwkC5gLMjtoB30yD_zqEuGCDng/exec";

const LOGO = "https://dynamicmediacraft.com/logo.png";

// ─────────────────────────────────────────────────────────────
// QUICK REPLIES
// ─────────────────────────────────────────────────────────────
const QUICK_REPLIES = [
  { label: "I need a website", emoji: "🌐" },
  { label: "I want a mobile app", emoji: "📱" },
  { label: "Tell me pricing", emoji: "💰" },
  { label: "Book free consultation", emoji: "📅" },
];

// ─────────────────────────────────────────────────────────────
// SERVICES
// ─────────────────────────────────────────────────────────────
const SERVICES = [
  "Website Development",
  "App Development",
  "UI/UX Design",
  "Custom Software",
  "SEO & Marketing",
  "Maintenance & Support",
];

// ─────────────────────────────────────────────────────────────
// BOT REPLIES
// ─────────────────────────────────────────────────────────────
const getBotReply = (message) => {
  const msg = message.toLowerCase();

  // ─────────────────────────────────────────
  // PRICING
  // ─────────────────────────────────────────
  if (
    msg.includes("price") ||
    msg.includes("pricing") ||
    msg.includes("budget") ||
    msg.includes("cost")
  ) {
    return {
      text: `
<div style="line-height:1.8">
  <div style="margin-bottom:20px">
    💰 <b style="font-size:15px">Starter Presence</b><br/>
    <span style="font-size:24px;font-weight:700;color:white">₹14,999</span><br/>
    Perfect for local businesses & personal brands that need a strong online presence.
  </div>

  <div style="margin-bottom:20px">
    🚀 <b style="font-size:15px">Growth Engine</b><br/>
    <span style="font-size:24px;font-weight:700;color:white">₹49,999</span><br/>
    Built for businesses focused on generating leads, improving branding, and scaling online.
  </div>

  <div>
    👑 <b style="font-size:15px">Authority Brand</b><br/>
    <span style="font-size:24px;font-weight:700;color:white">₹1,49,999</span><br/>
    Premium digital experience engineered for startups & serious brands that want authority and conversion.
  </div>
</div>
`,
      followup:
        "What are you planning to build — business website, app, or custom software?",
    };
  }

  // ─────────────────────────────────────────
  // WEBSITE
  // ─────────────────────────────────────────
  if (
    msg.includes("website") ||
    msg.includes("landing") ||
    msg.includes("portfolio") ||
    msg.includes("web")
  ) {
    return {
      text: `
<div style="line-height:1.8">
🌐 <b>Modern Websites That Actually Grow Businesses</b><br/><br/>

We create fast, premium, mobile-friendly websites designed to:
<br/><br/>

✅ Build trust instantly<br/>
✅ Generate high-quality leads<br/>
✅ Improve brand authority<br/>
✅ Increase conversions<br/>
✅ Rank better on Google<br/><br/>

From startup landing pages to complete business websites — everything is designed with performance, branding, and user experience in mind.
</div>
`,
      followup:
        "Do you need a business website, portfolio, personal brand site, or e-commerce platform?",
    };
  }

  // ─────────────────────────────────────────
  // APP DEVELOPMENT
  // ─────────────────────────────────────────
  if (
    msg.includes("app") ||
    msg.includes("mobile app") ||
    msg.includes("android") ||
    msg.includes("ios")
  ) {
    return {
      text: `
<div style="line-height:1.8">
📱 <b>Custom Mobile Apps Built For Real Users</b><br/><br/>

We develop scalable mobile applications with:
<br/><br/>

✅ Modern UI/UX design<br/>
✅ Fast performance<br/>
✅ Secure backend systems<br/>
✅ Real-time features<br/>
✅ API integrations<br/>
✅ Smooth user experience<br/><br/>

Whether you need a startup MVP, booking app, business app, or customer platform — we can build it end-to-end.
</div>
`,
      followup:
        "Are you planning an Android app, iOS app, or cross-platform application?",
    };
  }

  // ─────────────────────────────────────────
  // SOFTWARE / DASHBOARD
  // ─────────────────────────────────────────
  if (
    msg.includes("software") ||
    msg.includes("dashboard") ||
    msg.includes("crm") ||
    msg.includes("system")
  ) {
    return {
      text: `
<div style="line-height:1.8">
⚙️ <b>Custom Software Solutions</b><br/><br/>

We build powerful systems tailored to your workflow:
<br/><br/>

✅ Admin dashboards<br/>
✅ CRM systems<br/>
✅ Automation tools<br/>
✅ Management portals<br/>
✅ AI integrations<br/>
✅ Internal business systems<br/><br/>

Our goal is simple — reduce manual work, improve efficiency, and help your business scale faster.
</div>
`,
      followup:
        "Can you tell me what type of system or workflow you want to automate?",
    };
  }

  // ─────────────────────────────────────────
  // SEO & MARKETING
  // ─────────────────────────────────────────
  if (
    msg.includes("seo") ||
    msg.includes("marketing") ||
    msg.includes("ads") ||
    msg.includes("google ads") ||
    msg.includes("meta ads")
  ) {
    return {
      text: `
<div style="line-height:1.8">
📈 <b>Growth-Focused Digital Marketing</b><br/><br/>

We help businesses get more visibility, leads, and sales through:
<br/><br/>

✅ SEO optimization<br/>
✅ Google Ads<br/>
✅ Meta Ads<br/>
✅ Conversion optimization<br/>
✅ Branding strategy<br/>
✅ Content-focused growth<br/><br/>

Everything is focused on measurable growth — not just vanity metrics.
</div>
`,
      followup:
        "Are you trying to increase leads, brand awareness, or direct sales?",
    };
  }

  // ─────────────────────────────────────────
  // UI/UX
  // ─────────────────────────────────────────
  if (msg.includes("design") || msg.includes("ui") || msg.includes("ux")) {
    return {
      text: `
<div style="line-height:1.8">
🎨 <b>Premium UI/UX Design Experience</b><br/><br/>

We design interfaces that look premium and feel intuitive:
<br/><br/>

✅ Modern layouts<br/>
✅ Conversion-focused sections<br/>
✅ Smooth user experience<br/>
✅ Responsive design<br/>
✅ Premium animations<br/>
✅ Strong visual branding<br/><br/>

Good design is not just about looks — it directly impacts trust and conversions.
</div>
`,
      followup:
        "Do you already have a brand style or should we create everything from scratch?",
    };
  }

  // ─────────────────────────────────────────
  // CONSULTATION
  // ─────────────────────────────────────────
  if (
    msg.includes("call") ||
    msg.includes("meeting") ||
    msg.includes("consultation") ||
    msg.includes("discuss")
  ) {
    return {
      text: `
<div style="line-height:1.8">
📅 <b>Free Project Consultation</b><br/><br/>

We would love to understand your project goals and suggest the best solution for your business.
<br/><br/>

During the consultation we usually discuss:
<br/><br/>

✅ Your business goals<br/>
✅ Required features<br/>
✅ Budget planning<br/>
✅ Timeline estimation<br/>
✅ Growth opportunities<br/><br/>

Our team usually responds very quickly on WhatsApp.
</div>
`,
      followup:
        "Can you briefly explain your project idea so we can guide you properly?",
    };
  }

  // ─────────────────────────────────────────
  // TRUST / WHY CHOOSE US
  // ─────────────────────────────────────────
  if (
    msg.includes("why") ||
    msg.includes("trust") ||
    msg.includes("choose") ||
    msg.includes("experience")
  ) {
    return {
      text: `
<div style="line-height:1.8">
🚀 <b>Why Businesses Choose Dynamic Media Craft</b><br/><br/>

We focus on building digital products that are:
<br/><br/>

✅ Fast & optimized<br/>
✅ Mobile responsive<br/>
✅ SEO-ready<br/>
✅ Conversion-focused<br/>
✅ Premium looking<br/>
✅ Built for long-term scalability<br/><br/>

We combine branding, development, UI/UX, and business strategy together — not just basic coding.
</div>
`,
      followup:
        "Would you like a premium business website, app, or a complete digital growth solution?",
    };
  }

  // ─────────────────────────────────────────
  // DEFAULT
  // ─────────────────────────────────────────
  return {
    text: `
<div style="line-height:1.8">
✨ <b>That sounds interesting.</b><br/><br/>

At Dynamic Media Craft, we help businesses build premium digital experiences that improve branding, generate leads, and create long-term growth.
<br/><br/>

From websites and apps to automation systems and digital marketing — we focus on solutions that actually help businesses grow online.
</div>
`,
    followup:
      "Can you tell me a little more about your project or business goals?",
  };
};

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const createMessage = (role, text) => ({
  id: uid(),
  role,
  text,
});

const initialMessages = [
  {
    id: "welcome",
    role: "assistant",
    text: "Hi 👋 Welcome to Dynamic Media Craft. Tell me what you want to build and I’ll guide you step-by-step.",
  },
];

// ─────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────
export default function BusinessChat() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState(initialMessages);

  const [draft, setDraft] = useState("");

  const [isTyping, setIsTyping] = useState(false);

  // FORM
  const [showLeadForm, setShowLeadForm] = useState(true);

  const [isSubmittingLead, setIsSubmittingLead] = useState(false);

  const [lead, setLead] = useState({
    name: "",
    phone: "",
    service: "",
    details: "",
  });

  const messageRef = useRef(null);

  // ─────────────────────────────────────────────────────────
  // STORAGE
  // ─────────────────────────────────────────────────────────
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (parsed.messages) setMessages(parsed.messages);

      if (parsed.lead) setLead(parsed.lead);

      if (parsed.showLeadForm !== undefined) {
        setShowLeadForm(parsed.showLeadForm);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        messages,
        lead,
        showLeadForm,
      }),
    );
  }, [messages, lead, showLeadForm]);

  // ─────────────────────────────────────────────────────────
  // SCROLL
  // ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isOpen) return;

    setTimeout(() => {
      messageRef.current?.scrollTo({
        top: messageRef.current.scrollHeight,
        behavior: "smooth",
      });
    }, 80);
  }, [messages, isTyping, isOpen]);

  // ─────────────────────────────────────────────────────────
  // SEND MESSAGE
  // ─────────────────────────────────────────────────────────
  const sendMessage = (text) => {
    const clean = text.trim();

    if (!clean) return;

    const userMessage = createMessage("user", clean);

    setMessages((prev) => [...prev, userMessage]);

    setDraft("");

    setIsTyping(true);

    setTimeout(() => {
      const reply = getBotReply(clean);

      setMessages((prev) => [
        ...prev,
        createMessage("assistant", reply.text),
        createMessage("assistant", reply.followup),
      ]);

      setIsTyping(false);
    }, 1200);
  };

  // ─────────────────────────────────────────────────────────
  // SUBMIT LEAD TO GOOGLE SHEET
  // ─────────────────────────────────────────────────────────
  const submitLeadForm = async () => {
    if (!lead.name || !lead.phone || !lead.service || !lead.details) {
      alert("Please fill all fields");
      return;
    }

    try {
      setIsSubmittingLead(true);

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: lead.name,
          phone: lead.phone,
          service: lead.service,
          details: lead.details,
          createdAt: new Date().toISOString(),
        }),
      });

      // HIDE FORM
      setShowLeadForm(false);

      // ADD SUCCESS MESSAGE
      setMessages((prev) => [
        ...prev,
        createMessage(
          "assistant",
          `Thanks ${lead.name} 🚀 Your project inquiry has been submitted successfully.`,
        ),
        createMessage(
          "assistant",
          "Now let’s continue the conversation normally 👌",
        ),
      ]);
    } catch (err) {
      console.log(err);

      alert("Something went wrong");
    } finally {
      setIsSubmittingLead(false);
    }
  };

  // ─────────────────────────────────────────────────────────
  // WHATSAPP
  // ─────────────────────────────────────────────────────────
  const leadSummary = `
Name: ${lead.name}
Phone: ${lead.phone}
Service: ${lead.service}

Project Details:
${lead.details}
`;

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        leadSummary,
      )}`,
      "_blank",
    );
  };

  // ─────────────────────────────────────────────────────────
  // RESET
  // ─────────────────────────────────────────────────────────
  const resetChat = () => {
    setMessages(initialMessages);

    setLead({
      name: "",
      phone: "",
      service: "",
      details: "",
    });

    setShowLeadForm(true);

    localStorage.removeItem(STORAGE_KEY);
  };

  // ─────────────────────────────────────────────────────────
  // UI
  // ─────────────────────────────────────────────────────────
  return (
    <>
      <style>{`
        *{
          box-sizing:border-box;
        }

        @keyframes fadeUp{
          from{
            opacity:0;
            transform:translateY(10px);
          }
          to{
            opacity:1;
            transform:translateY(0);
          }
        }

        @keyframes pulse{
          0%{
            transform:scale(.9);
            opacity:.4;
          }
          50%{
            transform:scale(1);
            opacity:1;
          }
          100%{
            transform:scale(.9);
            opacity:.4;
          }
        }

        .dmc-message{
          animation:fadeUp .25s ease;
        }

        .dmc-scroll::-webkit-scrollbar{
          width:4px;
        }

        .dmc-scroll::-webkit-scrollbar-thumb{
          background:#2b2b45;
          border-radius:10px;
        }

        .dmc-field{
          width:100%;
          background:#121214;
          border:1px solid #24243a;
          color:white;
          border-radius:12px;
          padding:12px;
          outline:none;
          font-size:13px;
        }

        .dmc-field:focus{
          border-color:#6366f1;
        }

        .typing{
          width:7px;
          height:7px;
          border-radius:50%;
          background:#7c82ff;
          animation:pulse 1s infinite;
        }
      `}</style>

      <div
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 16,
          zIndex: 9999,
        }}
      >
        {/* CHAT BOX */}

        {isOpen && (
          <div
            style={{
              width: 390,
              maxWidth: "calc(-45PX + 100vw)",
              height: "680px",
              maxHeight: "calc(100vh - 110px)",
              background: "#121214",
              borderRadius: 28,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,.08)",
              display: "flex",
              flexDirection: "column",
              boxShadow:
                "0 20px 70px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.03)",
            }}
          >
            {/* HEADER */}

            <div
              style={{
                padding: "16px",
                borderBottom: "1px solid rgba(255,255,255,.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background:
                  "linear-gradient(to right, rgba(74, 246, 177, 0.21), transparent)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    overflow: "hidden",
                    background: "#000000",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={LOGO}
                    alt="Dynamic Media Craft"
                    style={{
                      width: "80%",
                      height: "80%",
                      objectFit: "contain",
                    }}
                  />
                </div>

                <div>
                  <div
                    style={{
                      color: "white",
                      fontWeight: 700,
                      fontSize: 15,
                    }}
                  >
                    Dynamic Media Craft
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      marginTop: 4,
                      color: "#4ade80",
                      fontSize: 12,
                    }}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        background: "#4ade80",
                      }}
                    />
                    Online • Usually replies quickly
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <button onClick={resetChat} style={iconBtn}>
                  ↺
                </button>

                <button onClick={() => setIsOpen(false)} style={iconBtn}>
                  ✕
                </button>
              </div>
            </div>

            {/* MESSAGES */}

            <div
              ref={messageRef}
              className="dmc-scroll"
              style={{
                flex: 1,
                overflowY: "auto",
                padding: 16,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                marginBottom: 8,
              }}
            >
              {/* TOP BANNER */}

              <div
                style={{
                  background: "rgba(87, 182, 133, 0.2)",
                  border: "1px solid rgba(59, 60, 98, 0.53)",
                  padding: 14,
                  borderRadius: 16,
                  color: "#b8bcff",
                  fontSize: 12.5,
                  lineHeight: 1.7,
                }}
              >
                🚀 Ask about websites, mobile apps, SEO, pricing, branding,
                automation systems, or book a free consultation.
              </div>

              {/* LEAD FORM */}

              {showLeadForm && (
                <div
                  style={{
                    border: "1px solid rgba(255,255,255,.08)",
                    borderRadius: 18,
                    padding: 14,
                    background: "rgba(255,255,255,.03)",
                  }}
                >
                  <div
                    style={{
                      color: "white",
                      fontSize: 14,
                      fontWeight: 600,
                      marginBottom: 12,
                    }}
                  >
                    📋 Project Inquiry
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 10,
                    }}
                  >
                    <input
                      className="dmc-field"
                      placeholder="Your Name"
                      value={lead.name}
                      onChange={(e) =>
                        setLead({
                          ...lead,
                          name: e.target.value,
                        })
                      }
                    />

                    <input
                      className="dmc-field"
                      placeholder="Phone Number"
                      value={lead.phone}
                      onChange={(e) =>
                        setLead({
                          ...lead,
                          phone: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div style={{ marginTop: 10 }}>
                    <select
                      className="dmc-field"
                      style={{
                        paddingRight: "70px",
                        appearance: "none",
                        WebkitAppearance: "none",
                        MozAppearance: "none",
                        backgroundImage: `
        url("data:image/svg+xml;utf8,
        <svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'>
          <polyline points='6 9 12 15 18 9'></polyline>
        </svg>")
      `,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 22px center",
                        backgroundSize: "16px",
                        cursor: "pointer",
                      }}
                      value={lead.service}
                      onChange={(e) =>
                        setLead({
                          ...lead,
                          service: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Service</option>

                      {SERVICES.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div style={{ marginTop: 10 }}>
                    <textarea
                      className="dmc-field"
                      rows={3}
                      placeholder="Tell us about your project..."
                      value={lead.details}
                      onChange={(e) =>
                        setLead({
                          ...lead,
                          details: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 10,
                      marginTop: 12,
                    }}
                  >
                    <button
                      onClick={submitLeadForm}
                      disabled={isSubmittingLead}
                      style={waBtn}
                    >
                      {isSubmittingLead ? "Submitting..." : "Submit Inquiry"}
                    </button>

                    <button onClick={openWhatsApp} style={emailBtn}>
                      WhatsApp
                    </button>
                  </div>
                </div>
              )}

              {/* MESSAGES */}

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className="dmc-message"
                  style={{
                    display: "flex",
                    justifyContent:
                      msg.role === "user" ? "flex-end" : "flex-start",
                  }}
                >
                  <div
                    style={{
                      maxWidth: "82%",
                      padding: "12px 15px",
                      borderRadius:
                        msg.role === "user"
                          ? "18px 18px 6px 18px"
                          : "6px 18px 18px 18px",
                      background:
                        msg.role === "user"
                          ? "linear-gradient(to right, rgba(74, 246, 177, 0.21), transparent)"
                          : "rgba(255, 255, 255, 0.05)",
                      border:
                        msg.role === "assistant"
                          ? "1px solid rgba(170, 220, 7, 0.07)"
                          : "none",
                      color: msg.role === "user" ? "white" : "#d7d9ff",
                      fontSize: 13.5,
                      lineHeight: 1.7,
                    }}
                  >
                    <div
                      dangerouslySetInnerHTML={{
                        __html: msg.text,
                      }}
                    />
                  </div>
                </div>
              ))}

              {/* TYPING */}

              {isTyping && (
                <div
                  style={{
                    display: "flex",
                    gap: 5,
                    padding: "10px 14px",
                    width: "fit-content",
                    background: "rgba(255,255,255,.05)",
                    borderRadius: 18,
                  }}
                >
                  <div className="typing" />
                  <div className="typing" style={{ animationDelay: ".2s" }} />
                  <div className="typing" style={{ animationDelay: ".4s" }} />
                </div>
              )}

              {/* QUICK REPLIES */}

              {messages.length <= 3 && (
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 8,
                  }}
                >
                  {QUICK_REPLIES.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => sendMessage(item.label)}
                      style={{
                        background: "rgba(255,255,255,.05)",
                        border: "1px solid rgba(255,255,255,.08)",
                        color: "#cfd2ff",
                        borderRadius: 999,
                        padding: "10px 14px",
                        fontSize: 12.5,
                        cursor: "pointer",
                      }}
                    >
                      {item.emoji} {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* INPUT */}

            <div
              style={{
                padding: 14,
                borderTop: "1px solid rgba(255,255,255,.06)",
                background: "rgba(0,0,0,.25)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 10,
                }}
              >
                <textarea
                  rows={1}
                  placeholder="Type your message..."
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage(draft);
                    }
                  }}
                  style={{
                    flex: 1,
                    resize: "none",
                    background: "#142420",
                    border: "1px solid #24243a",
                    borderRadius: 14,
                    padding: "12px 14px",
                    color: "white",
                    outline: "none",
                    fontSize: 13.5,
                  }}
                />

                <button
                  onClick={() => sendMessage(draft)}
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    border: "none",
                    background:
                      "linear-gradient(to right, rgba(74, 246, 177, 0.21), transparent)",
                    color: "white",
                    cursor: "pointer",
                    fontSize: 18,
                    flexShrink: 0,
                  }}
                >
                  ➤
                </button>
              </div>
            </div>
          </div>
        )}

        {/* FLOAT BUTTON */}

        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            height: 62,
            borderRadius: 15,
            border: "1px solid rgba(34,197,94,.25)",
            padding: "10px",
            color: "white",
            display: "flex",
            alignItems: "center",
            gap: 12,
            cursor: "pointer",
            fontWeight: 700,
            fontSize: 14,
            backdropFilter: "blur(10px)",
            background: isOpen
              ? "#201b1b00"
              : "linear-gradient(to right, rgba(74, 246, 177, 0.21), transparent)",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              background: isOpen ? "rgba(255, 255, 255, 0)" : "#4ade8000",
            }}
          >
            {isOpen ? "✕" : "💬"}
          </div>
        </button>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────
const iconBtn = {
  width: 36,
  height: 36,
  borderRadius: 12,
  border: "none",
  background: "rgba(255,255,255,.05)",
  color: "#94a3b8",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 16,
};

const waBtn = {
  height: 46,
  borderRadius: 12,
  border: "1px solid rgba(34,197,94,.25)",
  background: "rgba(34,197,94,.12)",
  color: "#4ade80",
  cursor: "pointer",
  fontWeight: 600,
};

const emailBtn = {
  height: 46,
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,.08)",
  background: "rgba(255,255,255,.05)",
  color: "#cfd2ff",
  cursor: "pointer",
  fontWeight: 600,
};

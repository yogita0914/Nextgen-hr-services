import { useState } from "react";

const questions = [
  {
    question: "💼 What jobs are currently available?",
    answer:
      "We currently have opportunities across Java, React JS, Full Stack Development, ServiceNow, QA Automation, Manual Testing, Node.js, DevOps, AWS Cloud, Data Analytics, Business Analytics and UI/UX Design. Visit our Jobs page to explore all open positions.",
  },
  {
    question: "📄 How can I apply for a job?",
    answer:
      "You can visit our Jobs page, select a suitable position and click 'View Job'. You can then submit your profile and resume through our Candidates page.",
  },
  {
    question: "🏢 How can I hire candidates?",
    answer:
      "If you are an employer looking for talent, visit our Employers page and submit your hiring requirement. Our recruitment team will get in touch with you.",
  },
  {
    question: "📋 What recruitment services do you provide?",
    answer:
      "We provide IT Recruitment, Non-IT Recruitment, Permanent Staffing, Contract Staffing, Executive Search, Bulk Hiring and RPO Services.",
  },
  {
    question: "🔄 What is your recruitment process?",
    answer:
      "Our recruitment process generally includes requirement understanding, candidate sourcing, screening, shortlisting, interview coordination and hiring support.",
  },
  {
    question: "📞 How can I contact NextGen HR Services?",
    answer:
      "You can contact us through the Contact Us page. You can also submit your requirement or candidate profile through the respective pages on our website.",
  },
];

function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hi! 👋 I'm the NextGen HR Assistant. How can I help you today?",
    },
  ]);

  const handleQuestion = (item) => {
    setMessages((prev) => [
      ...prev,
      {
        type: "user",
        text: item.question,
      },
      {
        type: "bot",
        text: item.answer,
      },
    ]);
  };

  const resetChat = () => {
    setMessages([
      {
        type: "bot",
        text: "Sure! 😊 Please choose another question below.",
      },
    ]);
  };

  return (
    <>
      {/* ================= CHAT BUTTON ================= */}

      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-5 right-5 z-[999] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-2xl text-white shadow-xl shadow-blue-300 transition-all duration-300 hover:scale-110 hover:shadow-2xl sm:bottom-6 sm:right-6"
          aria-label="Open AI Assistant"
        >
          🤖
        </button>
      )}

      {/* ================= CHAT WINDOW ================= */}

      {isOpen && (
        <div className="fixed bottom-5 right-5 z-[999] flex w-[calc(100%-40px)] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl sm:bottom-6 sm:right-6">

          {/* ================= HEADER ================= */}

          <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 text-white">

            <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-white/10 blur-2xl" />

            <div className="relative flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-xl backdrop-blur">
                  🤖
                </div>

                <div>
                  <h3 className="text-sm font-bold">
                    NextGen HR Assistant
                  </h3>

                  <div className="mt-0.5 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-300" />
                    <span className="text-[11px] text-blue-100">
                      Online
                    </span>
                  </div>
                </div>

              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-lg transition hover:bg-white/20"
                aria-label="Close chatbot"
              >
                ✕
              </button>

            </div>

          </div>


          {/* ================= MESSAGES ================= */}

          <div className="max-h-[380px] space-y-3 overflow-y-auto bg-slate-50 p-4">

            {messages.map((message, index) => (

              <div
                key={index}
                className={`flex ${
                  message.type === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.type === "user"
                      ? "rounded-br-md bg-blue-600 text-white"
                      : "rounded-bl-md border border-slate-200 bg-white text-slate-700 shadow-sm"
                  }`}
                >
                  {message.text}
                </div>

              </div>

            ))}


            {/* ================= QUESTIONS ================= */}

            <div className="pt-2">

              <p className="mb-2 px-1 text-xs font-semibold text-slate-500">
                Choose a question:
              </p>

              <div className="space-y-2">

                {questions.map((item) => (

                  <button
                    key={item.question}
                    onClick={() => handleQuestion(item)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left text-xs font-medium text-slate-700 shadow-sm transition-all duration-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                  >
                    {item.question}
                  </button>

                ))}

              </div>

            </div>

          </div>


          {/* ================= FOOTER ================= */}

          <div className="border-t border-slate-200 bg-white p-3">

            <button
              onClick={resetChat}
              className="w-full rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
            >
              Ask any question
            </button>

            <p className="mt-2 text-center text-[10px] text-slate-400">
              NextGen HR Services • HR Assistant
            </p>

          </div>

        </div>
      )}
    </>
  );
}

export default AIChatbot;

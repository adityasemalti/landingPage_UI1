import React, { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  MessageCircle,
  CalendarCheck,
  RefreshCw,
  BellRing,
  Globe2,
  UserCheck,
  Brain,
  CheckCircle2,
  ArrowRight,
  Check,
} from "lucide-react";

import logo from "../src/assets/logo.png";
import profile from "../src/assets/profile.png";
import { AnimatePresence, motion } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Shared styles: brand tokens, fonts, and hand-written CSS that      */
/*  Tailwind's core utilities can't express (brand hex values, the     */
/*  chat-mockup choreography, the Q monogram).                        */
/* ------------------------------------------------------------------ */
const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');

    .autonique-root {
      --navy: #0B1F3A;
      --navy-deep: #071628;
      --navy-soft: #16305a;
      --gold: #D4AF37;
      --gold-soft: #e6cd7a;
      --teal: #16C7C1;
      --white: #FFFFFF;
      --soft: #F5F7FA;
      --text-gray: #6B7280;
      font-family: 'Inter', sans-serif;
      background: var(--white);
      color: var(--navy);
      -webkit-font-smoothing: antialiased;
    }
    .autonique-root .font-display { font-family: 'Playfair Display', serif; }

    .autonique-root a, .autonique-root button { font-family: inherit; }

    .bg-navy { background-color: var(--navy); }
    .bg-navy-deep { background-color: var(--navy-deep); }
    .bg-soft { background-color: var(--soft); }
    .bg-gold { background-color: var(--gold); }
    .text-navy { color: var(--navy); }
    .text-gold { color: var(--gold); }
    .text-teal { color: var(--teal); }
    .text-graytxt { color: var(--text-gray); }
    .border-gold { border-color: var(--gold); }
    .border-hairline { border-color: rgba(11,31,58,0.1); }

    .autonique-root .btn-gold {
      background: var(--gold);
      color: var(--navy-deep);
      font-weight: 600;
      transition: transform .18s ease, box-shadow .18s ease, background .18s ease;
      box-shadow: 0 8px 24px -8px rgba(212,175,55,0.55);
    }
    .autonique-root .btn-gold:hover { background: var(--gold-soft); transform: translateY(-1px); }

    .autonique-root .btn-outline-light {
      border: 1px solid rgba(255,255,255,0.35);
      color: var(--white);
      transition: border-color .18s ease, background .18s ease;
    }
    .autonique-root .btn-outline-light:hover { border-color: var(--teal); background: rgba(22,199,193,0.08); }

    .autonique-root .btn-outline-dark {
      border: 1px solid rgba(11,31,58,0.18);
      color: var(--navy);
      transition: border-color .18s ease, background .18s ease;
    }
    .autonique-root .btn-outline-dark:hover { border-color: var(--navy); background: var(--soft); }

    .autonique-root .card-feature {
      background: var(--white);
      border: 1px solid rgba(11,31,58,0.08);
      transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease;
    }
    .autonique-root .card-feature:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 40px -24px rgba(11,31,58,0.25);
      border-color: rgba(212,175,55,0.4);
    }

    .autonique-root .icon-badge {
      background: rgba(22,199,193,0.10);
      color: var(--teal);
    }

    /* Q monogram */
    .autonique-root .q-mark {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 9999px;
      border: 1.5px solid var(--gold);
      background: var(--navy);
      flex-shrink: 0;
    }
    .autonique-root .q-mark span {
      font-family: 'Playfair Display', serif;
      font-weight: 700;
      font-size: 19px;
      color: var(--white);
      line-height: 1;
      transform: translateX(-1px);
    }
    .autonique-root .q-mark::after {
      content: '';
      position: absolute;
      width: 7px;
      height: 7px;
      border-radius: 9999px;
      background: var(--teal);
      bottom: 1px;
      right: 1px;
    }

    /* Fade-up entrance */
    @keyframes autonique-fade-up {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .autonique-root .fade-up {
      animation: autonique-fade-up .7s ease both;
    }
    .autonique-root .fade-up-1 { animation-delay: .05s; }
    .autonique-root .fade-up-2 { animation-delay: .18s; }
    .autonique-root .fade-up-3 { animation-delay: .32s; }
    .autonique-root .fade-up-4 { animation-delay: .46s; }

    /* Chat mockup */
    .autonique-root .phone-shell {
      background: var(--navy-deep);
      border-radius: 40px;
      padding: 14px;
      box-shadow: 0 40px 80px -24px rgba(0,0,0,0.55), 0 0 0 1px rgba(212,175,55,0.25);
    }
    .autonique-root .phone-screen {
      background: #ECE5DD;
      border-radius: 28px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .autonique-root .phone-notch {
      position: absolute;
      top: 14px;
      left: 50%;
      transform: translateX(-50%);
      width: 90px;
      height: 18px;
      background: var(--navy-deep);
      border-radius: 0 0 14px 14px;
      z-index: 5;
    }
    .autonique-root .wa-header {
      background: var(--navy);
      color: var(--white);
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 30px 14px 12px 14px;
    }
    .autonique-root .wa-avatar {
      width: 30px; height: 30px; border-radius: 9999px;
      background: var(--gold);
      display:flex; align-items:center; justify-content:center;
      color: var(--navy-deep); font-weight:700; font-size: 12px;
      font-family:'Playfair Display', serif;
    }
    .autonique-root .wa-body {
      flex: 1;
      padding: 12px 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      overflow: hidden;
    }
    .autonique-root .bubble {
      max-width: 78%;
      padding: 8px 11px;
      border-radius: 12px;
      font-size: 12.5px;
      line-height: 1.4;
      opacity: 0;
      animation: autonique-fade-up .45s ease forwards;
      box-shadow: 0 1px 1px rgba(0,0,0,0.06);
    }
    .autonique-root .bubble-patient {
      align-self: flex-start;
      background: var(--white);
      color: #1f2933;
      border-top-left-radius: 3px;
    }
    .autonique-root .bubble-ai {
      align-self: flex-end;
      background: #DCF8C6;
      color: #1f2933;
      border-top-right-radius: 3px;
    }
    .autonique-root .bubble-tick { color: var(--teal); font-size: 10px; margin-left: 4px; }
    .autonique-root .typing-row {
      align-self: flex-end;
      background: #DCF8C6;
      border-radius: 12px;
      border-top-right-radius: 3px;
      padding: 9px 12px;
      display: flex;
      gap: 4px;
      opacity: 0;
      animation: autonique-fade-up .3s ease forwards;
    }
    .autonique-root .typing-dot {
      width: 5px; height: 5px; border-radius: 9999px; background: #6b7280aa;
      animation: autonique-typing 1s infinite ease-in-out;
    }
    .autonique-root .typing-dot:nth-child(2) { animation-delay: .15s; }
    .autonique-root .typing-dot:nth-child(3) { animation-delay: .3s; }
    @keyframes autonique-typing {
      0%, 60%, 100% { transform: translateY(0); opacity: .5; }
      30% { transform: translateY(-3px); opacity: 1; }
    }

    @media (prefers-reduced-motion: reduce) {
      .autonique-root .fade-up, .autonique-root .bubble, .autonique-root .typing-row {
        animation: none !important; opacity: 1 !important; transform: none !important;
      }
    }

    .autonique-root .step-line {
      background: linear-gradient(90deg, rgba(212,175,55,0.15), rgba(212,175,55,0.6), rgba(212,175,55,0.15));
    }

    .autonique-root .quote-mark {
      font-family: 'Playfair Display', serif;
      font-size: 64px;
      line-height: 1;
      color: var(--gold);
      opacity: 0.7;
    }
  `}</style>
);

/* ------------------------------------------------------------------ */
/*  Animated WhatsApp-style conversation — the page's signature moment */
/* ------------------------------------------------------------------ */
const SCRIPT = [
  {
    from: "patient",
    text: "Hi! Do you have any openings this week for a cleaning?",
  },
  {
    from: "ai",
    typingLabel: true,
    text: "Hi Sarah — I have Wed 2:30pm or Fri 10:00am with Dr. Reyes. Which works better?",
  },
  { from: "patient", text: "Friday 10 works great, thank you" },
  {
    from: "ai",
    typingLabel: true,
    text: "Booked ✓ Fri, Oct 10 · 10:00am. I'll send a reminder the day before.",
  },
];

function ChatMockup() {
  const [visible, setVisible] = useState(0); // how many script entries are shown
  const [typing, setTyping] = useState(false);
  const timers = useRef([]);
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reducedMotion) {
      setVisible(SCRIPT.length);
      return;
    }

    function clearAll() {
      timers.current.forEach((t) => clearTimeout(t));
      timers.current = [];
    }

    function run(step) {
      if (step >= SCRIPT.length) {
        timers.current.push(
          setTimeout(() => {
            setVisible(0);
            setTyping(false);
            run(0);
          }, 2600),
        );
        return;
      }
      const entry = SCRIPT[step];
      if (entry.from === "ai" && entry.typingLabel) {
        setTyping(true);
        timers.current.push(
          setTimeout(() => {
            setTyping(false);
            setVisible(step + 1);
            timers.current.push(setTimeout(() => run(step + 1), 1400));
          }, 1100),
        );
      } else {
        setVisible(step + 1);
        timers.current.push(setTimeout(() => run(step + 1), 1300));
      }
    }

    clearAll();
    setVisible(0);
    setTyping(false);
    const start = setTimeout(() => run(0), 500);
    timers.current.push(start);
    return clearAll;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      style={{ width: 280, height: 560 }}
      className="phone-shell relative mx-auto"
    >
      <div className="phone-notch" />
      <div className="phone-screen">
        <div className="wa-header">
          <div className="wa-avatar">Q</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>
              Riverside Dental — Autonique
            </div>
            <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.65)" }}>
              online
            </div>
          </div>
        </div>
        <div className="wa-body">
          {SCRIPT.slice(0, visible).map((m, i) => (
            <div
              key={i}
              className={`bubble ${m.from === "patient" ? "bubble-patient" : "bubble-ai"}`}
            >
              {m.text}
              {m.from === "ai" && <span className="bubble-tick">✓✓</span>}
            </div>
          ))}
          {typing && (
            <div className="typing-row">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Header                                                             */
/* ------------------------------------------------------------------ */
function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Stories", href: "#stories" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <header
      className="bg-navy sticky top-0 z-40"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
        <div className="flex items-center relative">
          <img src={logo} alt="Logo" className="h-24 w-20 object-contain" />

          <img
            src={profile}
            alt="Autonique"
            className="h-28 w-auto object-contain absolute -bottom-6 left-12"
          />
        </div>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/75 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="#contact"
            className="text-sm text-white/80 hover:text-white transition-colors"
          >
            Sign in
          </a>
          <a
            href="#contact"
            className="btn-gold text-sm px-5 py-2.5 rounded-full"
          >
            Book a demo
          </a>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden"
            style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div className="px-6 pb-6 flex flex-col gap-4">
              {links.map((l, index) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{
                    delay: index * 0.05,
                    duration: 0.25,
                  }}
                  className="text-white/80 text-sm pt-4"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </motion.a>
              ))}

              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ delay: links.length * 0.05 }}
                className="btn-gold text-sm px-5 py-3 rounded-full text-center mt-2"
              >
                Book a demo
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                                */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section className="bg-navy relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 85% 20%, rgba(22,199,193,0.14), transparent 45%), radial-gradient(circle at 10% 85%, rgba(212,175,55,0.10), transparent 40%)",
        }}
      />
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-20 lg:py-28 relative grid lg:grid-cols-2 gap-16 items-center">
        <div className="fade-up fade-up-1">
          <p
            className="text-teal text-xs tracking-widest uppercase mb-5"
            style={{ letterSpacing: "0.18em" }}
          >
            AI Receptionist for Clinics
          </p>
          <h1 className="font-display text-white text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Your front desk,
            <br />
            awake at 2&nbsp;a.m. too.
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-lg mb-9">
            Autonique answers your clinic's WhatsApp instantly — booking
            appointments, answering patient questions, and sending reminders —
            so your team can focus on care, not calls.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="btn-gold px-7 py-3.5 rounded-full text-sm inline-flex items-center justify-center gap-2"
            >
              Start free trial <ArrowRight size={16} />
            </a>
            <a
              href="#how-it-works"
              className="btn-outline-light px-7 py-3.5 rounded-full text-sm inline-flex items-center justify-center"
            >
              See it in action
            </a>
          </div>
          <p className="text-white/40 text-xs mt-7">
            No app for patients to install — it's already on their phone.
          </p>
        </div>

        <div className="fade-up fade-up-2 flex justify-center">
          <ChatMockup />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Stats strip                                                        */
/* ------------------------------------------------------------------ */
function Stats() {
  const stats = [
    { value: "<10s", label: "Average response time" },
    { value: "24/7", label: "Always answering" },
    { value: "3x", label: "Fewer missed appointments" },
    { value: "100%", label: "Synced to your calendar" },
  ];
  return (
    <section className="bg-white border-b border-hairline">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-12 grid grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`text-center px-4 ${i !== 0 ? "md:border-l border-hairline" : ""}`}
          >
            <div className="font-display text-3xl lg:text-4xl text-navy mb-1">
              {s.value}
            </div>
            <div className="text-graytxt text-xs sm:text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Features                                                           */
/* ------------------------------------------------------------------ */
function Features() {
  const features = [
    {
      icon: MessageCircle,
      title: "Answers instantly",
      text: "Hours, pricing, insurance, prep instructions — answered on WhatsApp before the patient puts the phone down.",
    },
    {
      icon: CalendarCheck,
      title: "Books real appointments",
      text: "Checks your live calendar and confirms a slot. No back-and-forth, no double-booking.",
    },
    {
      icon: RefreshCw,
      title: "Handles changes",
      text: "Reschedules and cancellations happen on their own, without a call to your front desk.",
    },
    {
      icon: BellRing,
      title: "Cuts no-shows",
      text: "Automatic reminders and confirmations, sent the way patients already read their messages.",
    },
    {
      icon: Globe2,
      title: "Speaks their language",
      text: "Conversations happen in the patient's own language, matched automatically.",
    },
    {
      icon: UserCheck,
      title: "Knows when to hand off",
      text: "Anything unusual goes straight to your staff, with the full conversation attached.",
    },
  ];

  return (
    <section id="features" className="bg-soft">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24">
        <div className="max-w-2xl mb-16">
          <p
            className="text-teal text-xs tracking-widest uppercase mb-4"
            style={{ letterSpacing: "0.18em" }}
          >
            What it handles
          </p>
          <h2 className="font-display text-navy text-3xl sm:text-4xl leading-snug">
            Everything your front desk repeats all day, handled on the app
            patients already use.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="card-feature rounded-2xl p-7">
              <div className="icon-badge w-11 h-11 rounded-xl flex items-center justify-center mb-5">
                <f.icon size={20} strokeWidth={1.8} />
              </div>
              <h3 className="font-display text-lg text-navy mb-2">{f.title}</h3>
              <p className="text-graytxt text-sm leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  How it works                                                       */
/* ------------------------------------------------------------------ */
function HowItWorks() {
  const steps = [
    {
      n: "01",
      icon: MessageCircle,
      title: "A patient messages your WhatsApp number",
      text: "The same number already on your website and door — no new app for them to download.",
    },
    {
      n: "02",
      icon: Brain,
      title: "Autonique reads the request and checks your schedule",
      text: "It understands what's being asked and looks at real-time availability, not a static FAQ.",
    },
    {
      n: "03",
      icon: CheckCircle2,
      title: "The appointment is booked and confirmed",
      text: "Instantly, day or night — with a reminder queued automatically before the visit.",
    },
  ];

  return (
    <section id="how-it-works" className="bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24">
        <div className="max-w-2xl mb-20">
          <p
            className="text-teal text-xs tracking-widest uppercase mb-4"
            style={{ letterSpacing: "0.18em" }}
          >
            How it works
          </p>
          <h2 className="font-display text-navy text-3xl sm:text-4xl leading-snug">
            Three steps. No hold music.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8 relative">
          <div
            className="hidden md:block step-line absolute top-6 left-0 right-0 h-px"
            style={{ marginInline: "16.66%" }}
          />
          {steps.map((s) => (
            <div key={s.n} className="relative">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-display text-gold text-2xl">{s.n}</span>
                <div className="icon-badge w-10 h-10 rounded-full flex items-center justify-center">
                  <s.icon size={18} strokeWidth={1.8} />
                </div>
              </div>
              <h3 className="font-display text-xl text-navy mb-3">{s.title}</h3>
              <p className="text-graytxt text-sm leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Testimonial                                                        */
/* ------------------------------------------------------------------ */
function Testimonial() {
  return (
    <section id="stories" className="bg-navy">
      <div className="max-w-3xl mx-auto px-6 lg:px-10 py-24 text-center">
        <div className="quote-mark mb-2">&ldquo;</div>
        <p className="font-display text-white text-2xl sm:text-3xl leading-snug mb-8">
          Our patients think a person is answering at midnight. Our staff just
          knows the schedule fills itself in by morning.
        </p>
        <div className="flex items-center justify-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center font-display text-navy-deep font-bold">
            R
          </div>
          <div className="text-left">
            <div className="text-white text-sm font-medium">
              Dr. Amelia Ross
            </div>
            <div className="text-white/50 text-xs">Riverside Dental Studio</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA banner                                                         */
/* ------------------------------------------------------------------ */
function CTABanner() {
  const points = [
    "Live in under a week",
    "Works with your existing calendar",
    "Cancel anytime",
  ];
  return (
    <section id="contact" className="bg-soft">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-20">
        <div
          className="bg-navy rounded-3xl px-8 sm:px-14 py-16 text-center relative overflow-hidden"
          style={{ boxShadow: "0 30px 60px -30px rgba(11,31,58,0.5)" }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.16), transparent 55%)",
            }}
          />
          <div className="relative">
            <h2 className="font-display text-white text-3xl sm:text-4xl mb-5">
              Give your front desk a second pair of hands.
            </h2>
            <p className="text-white/65 max-w-xl mx-auto mb-9">
              Book a 20-minute demo and see Autonique answer real questions on
              your own clinic's WhatsApp number.
            </p>
            <a
              href="#"
              className="btn-gold px-8 py-3.5 rounded-full text-sm inline-flex items-center gap-2"
            >
              Book a demo <ArrowRight size={16} />
            </a>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-10">
              {points.map((p) => (
                <span
                  key={p}
                  className="flex items-center gap-2 text-white/60 text-xs"
                >
                  <Check size={14} className="text-teal" /> {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                              */
/* ------------------------------------------------------------------ */
function Footer() {
  const cols = [
    {
      title: "Product",
      items: ["Features", "How it works", "Pricing", "Integrations"],
    },
    { title: "Company", items: ["About", "Stories", "Careers", "Contact"] },
    { title: "Legal", items: ["Privacy", "Terms", "Security"] },
  ];
  return (
    <footer className="bg-navy-deep">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          <div>
            <div className="flex items-center mb-4 relative w-fit">
              <img
                src={logo}
                alt="Logo"
                className="h-20 sm:h-24 lg:h-32 w-auto object-contain"
              />

              <img
                src={profile}
                alt="Profile"
                className="hidden sm:block h-12 w-12 sm:h-16 sm:w-16 lg:h-20 lg:w-20 object-contain absolute -bottom-2 sm:-bottom-3 lg:-bottom-4 left-16 sm:left-20 lg:left-28"
              />
            </div>

            <p className="text-white/45 text-sm leading-relaxed max-w-xs">
              The AI receptionist that answers your clinic's WhatsApp, so no
              patient ever hears a busy tone.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-white text-sm font-medium mb-4">{c.title}</h4>

              <ul className="space-y-3">
                {c.items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-white/45 text-sm hover:text-teal transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-center sm:text-left"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p className="text-white/35 text-xs">
            © {new Date().getFullYear()} Autonique. All rights reserved.
          </p>

          <p className="text-white/35 text-xs">
            Made for clinics that never want to miss a message.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                                */
/* ------------------------------------------------------------------ */
export default function AutoniqueLandingPage() {
  return (
    <div className="autonique-root">
      <Styles />
      <Header />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <Testimonial />
      <CTABanner />
      <Footer />
    </div>
  );
}

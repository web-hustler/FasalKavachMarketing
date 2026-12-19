import { useEffect, useRef, useState } from 'react';
import { CHAT_CHIPS } from '../../data/marketingData';

function getGroundedReply(query) {
  const low = query.toLowerCase();
  if (low.includes('हिंदी') || low.includes('hindi') || /[\u0900-\u097F]/.test(query)) {
    return (
      <>
        <strong>संक्षेप सलाह (2.1°C आलू):</strong> आज शाम{' '}
        <strong>4:30 से 6:45 बजे</strong> के बीच हल्की सिंचाई करें, शाम का फफूंदनाशक छिड़काव रोक
        दें, और सुबह 7:00 बजे खेत की जाँच दर्ज करें।
      </>
    );
  }
  if (low.includes('spray') || low.includes('fungicide') || low.includes('hold')) {
    return (
      <>
        Yes — <strong>hold evening fungicide sprays</strong> tonight. High dew and cold
        temperatures near 2.1°C reduce uptake and increase leaf stress. Wait until morning dew
        clears.
      </>
    );
  }
  if (low.includes('irrigate') || low.includes('water') || low.includes('when')) {
    return (
      <>
        Irrigate lightly between <strong>4:30 PM and 6:45 PM</strong> before sunset. Damp topsoil
        releases heat overnight, buffering your Potato canopy ahead of the 2:30 AM IST minimum
        (2.1°C).
      </>
    );
  }
  if (low.includes('mustard') || low.includes('blight')) {
    return (
      <>
        <strong>Mustard</strong> is forecast at <strong>5.4°C</strong> — safe from frost, but under{' '}
        <strong>Blight Watch</strong> due to humid morning dew. Inspect lower leaves at sunrise
        before planning any spray.
      </>
    );
  }
  return (
    <>
      Grounded in <strong>Kanke Plot #104 (2.1°C, Δ_local -1.5°C)</strong>: complete light
      irrigation between <strong>4:30–6:45 PM</strong>, hold evening sprays, mulch northern bunds,
      and submit your 7:00 AM check.
    </>
  );
}

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: 'bot',
    content: (
      <>
        Namaste! <strong>Potato Plot #104</strong> in Kanke Cluster hits{' '}
        <strong className="text-coral">2.1°C</strong> at 2:30 AM IST (after{' '}
        <strong>Δ_local -1.5°C</strong>). Ask me about irrigation timing, sprays, or Hindi advice.
      </>
    ),
  },
];

export default function FasalSalahChatTab() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const idRef = useRef(2);
  const timerRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  const sendPrompt = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const userMsg = { id: idRef.current++, role: 'user', content: clean };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: idRef.current++, role: 'bot', content: getGroundedReply(clean) },
      ]);
    }, 700);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendPrompt(input);
    setInput('');
  };

  const chipStyle = (style) => {
    if (style === 'mint') return 'bg-[#EBF6E9] text-forest hover:bg-forest hover:text-white';
    if (style === 'cream')
      return 'bg-[#FFF7E6] text-pine border border-amberfrost/50 hover:bg-amberfrost/40';
    if (style === 'hindi')
      return 'font-hindi bg-white text-forest border border-forest/15 hover:bg-mint/60';
    return 'bg-white text-forest border border-forest/15 hover:bg-mint/60';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-4 rounded-[1.5rem] bg-[#EBF6E9]/65 border border-sage/20 p-5 flex flex-col justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-base text-pine">Forecast Context</h3>
          <p className="mt-1.5 text-[0.78rem] text-ink/65 leading-relaxed">
            Replies stay anchored to Plot #104&apos;s live frost forecast.
          </p>
          <dl className="mt-4 space-y-2 text-[0.78rem]">
            <div className="flex justify-between py-1.5 border-b border-forest/10">
              <dt className="text-ink/55">Cluster</dt>
              <dd className="font-semibold text-pine">Kanke • Plot #104</dd>
            </div>
            <div className="flex justify-between py-1.5 border-b border-forest/10">
              <dt className="text-ink/55">Crop</dt>
              <dd className="font-semibold text-pine">Potato (Tuber)</dd>
            </div>
            <div className="flex justify-between py-1.5 border-b border-forest/10">
              <dt className="text-ink/55">Min Temp</dt>
              <dd className="font-bold text-coral tabular-nums">2.1°C (Δ -1.5°C)</dd>
            </div>
            <div className="flex justify-between py-1.5">
              <dt className="text-ink/55">Safe Window</dt>
              <dd className="font-semibold text-forest tabular-nums">4:30 – 6:45 PM</dd>
            </div>
          </dl>
        </div>
        <p className="text-[0.72rem] text-forest/75 font-medium">Amazon Bedrock · ap-south-1</p>
      </div>

      <div className="lg:col-span-8 flex flex-col rounded-[1.5rem] border border-forest/[0.12] bg-frostbg overflow-hidden">
        <div className="px-5 py-3 bg-white border-b border-forest/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-forest text-white font-hindi font-bold text-sm flex items-center justify-center">
              फ
            </span>
            <div>
              <p className="font-display font-bold text-sm text-pine leading-tight">
                Fasal Salah <span className="font-hindi text-sage font-semibold">· फसल सलाह</span>
              </p>
              <p className="text-[0.68rem] text-ink/55">Grounded in 2.1°C Potato forecast</p>
            </div>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#EBF6E9] text-forest text-[0.68rem] font-bold">
            Ready
          </span>
        </div>

        <div ref={scrollRef} className="p-4 space-y-3 h-[250px] overflow-y-auto">
          {messages.map((msg) =>
            msg.role === 'user' ? (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-forest text-white px-4 py-2 text-[0.84rem]">
                  {msg.content}
                </div>
              </div>
            ) : (
              <div key={msg.id} className="flex items-start gap-2.5 max-w-[90%]">
                <span className="w-7 h-7 rounded-full bg-forest text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  F
                </span>
                <div className="rounded-2xl rounded-tl-sm bg-white border border-forest/[0.12] px-4 py-2.5 text-[0.84rem] text-ink leading-relaxed">
                  {msg.content}
                </div>
              </div>
            )
          )}

          {typing && (
            <div className="flex items-start gap-2.5 max-w-[90%]">
              <span className="w-7 h-7 rounded-full bg-forest text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                F
              </span>
              <div
                aria-label="Fasal Salah is typing"
                className="rounded-2xl rounded-tl-sm bg-white border border-forest/[0.12] px-4 py-3 inline-flex items-center gap-1.5"
              >
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          )}
        </div>

        <div className="px-4 py-2 bg-white/80 border-t border-forest/[0.08] flex flex-wrap gap-1.5">
          {CHAT_CHIPS.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => sendPrompt(chip.prompt)}
              className={`px-3 py-1 rounded-full text-[0.72rem] font-semibold transition-colors ${chipStyle(
                chip.style
              )}`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-forest/10 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about tonight's 2.1°C frost alert..."
            className="flex-1 min-w-0 px-4 py-2 rounded-full bg-frostbg border border-forest/15 text-[0.84rem] text-ink placeholder:text-ink/40 focus:border-sage"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-full bg-forest text-white text-[0.82rem] font-semibold hover:bg-pine active:scale-[0.97] transition-all shrink-0"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

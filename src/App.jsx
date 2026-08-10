import { useState, useEffect, useRef } from 'react'

/* ─── constants ─────────────────────────────────────────────────────── */
const TARGET_DATE = new Date('2026-08-17T09:00:00+05:30')
const HERO_IMG = 'https://images.unsplash.com/photo-1679364012495-6aecdff305d8?w=1920&h=1080&fit=crop&auto=format&q=80'
const TICKER = '✦ INTERCOLLEGIATE DEBATE ✦ 17TH AUGUST 2026 ✦ PRIZE POOL RS. 6,000/- ✦ DJSCE eXpress ✦ ENLIST NOW ✦ THE THEATRE OF WAR AWAITS ✦ '

const ROUNDS = [
  { num: 'I', code: 'ROUND I', title: 'The Council\nof War', format: 'Group Discussion', advance: 'Top 16 Advance', desc: 'All enlisted units convene. Strategy, rhetoric, and nerve will be tested in open council. Secure your seat before the frontlines open.', accent: '#4B5320', label: 'SECTOR ALPHA' },
  { num: 'II', code: 'ROUND II', title: 'The\nFrontline', format: 'Structured Debate', advance: 'Top 8 Advance', desc: 'Head-to-head combat of wit and argument. The weak retreat; the sharp advance. Hold your position under direct cross-fire.', accent: '#36454F', label: 'SECTOR BRAVO' },
  { num: 'III', code: 'ROUND III', title: 'The Decisive\nStrike', format: 'Grand Final', advance: 'Top 3 Win', desc: 'The final theatre. No reserves, no retreat. Three contenders, one decisive outcome. The war ends here.', accent: '#7A1C00', label: 'SECTOR OMEGA' },
]

const PRIZES = [
  { place: '1st', label: 'Commander-in-Chief', amount: 'Rs. 3,000/-', icon: '🥇' },
  { place: '2nd', label: 'Field Marshal', amount: 'Rs. 2,000/-', icon: '🥈' },
  { place: '3rd', label: 'Battle General', amount: 'Rs. 1,000/-', icon: '🥉' },
]

/* ─── hooks ─────────────────────────────────────────────────────────── */
function useCountdown(target) {
  const calc = () => {
    const diff = target.getTime() - Date.now()
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 }
    const s = Math.floor(diff / 1000)
    return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }
  }
  const [t, setT] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

function useTypewriter(text, speed = 48, startDelay = 800) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  useEffect(() => {
    let i = 0; setDisplayed(''); setDone(false)
    const start = setTimeout(() => {
      const id = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) { clearInterval(id); setDone(true) }
      }, speed)
      return () => clearInterval(id)
    }, startDelay)
    return () => clearTimeout(start)
  }, [text, speed, startDelay])
  return { displayed, done }
}

function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

const pad = (n) => String(n).padStart(2, '0')

/* ─── main component ─────────────────────────────────────────────────── */
export default function App() {
  const [scrollY, setScrollY] = useState(0)
  const [mounted, setMounted] = useState(false)
  const [form, setForm] = useState({ teamName: '', member1: '', member2: '', college: '', email: '', phone: '' })
  const [submitted, setSubmitted] = useState(false)
  
  const countdown = useCountdown(TARGET_DATE)
  const { displayed: subLine, done: subDone } = useTypewriter('17th August 2026  |  DJSCE, Mumbai  |  Rs. 6,000/- Prize Pool', 38, 1200)

  const { ref: briefRef, visible: briefVisible } = useReveal()
  const { ref: prizeRef, visible: prizeVisible } = useReveal()
  const { ref: regRef, visible: regVisible } = useReveal()

  useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true) }

  return (
    <div className="bg-[#EADDCA] overflow-x-hidden text-[#1A1208] font-['Special_Elite',cursive]">
      
      {/* Required base styles for grain and complex animations */}
      <style>{`
        body::before { content: ''; position: fixed; inset: 0; pointer-events: none; z-index: 9999; opacity: 0.045; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
        @keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        .animate-marquee { display: inline-flex; animation: marquee 36s linear infinite; white-space: nowrap; }
        .clip-edges { clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%); }
        .clip-tag { clip-path: polygon(5px 0, 100% 0, calc(100% - 5px) 100%, 0 100%); }
      `}</style>

      {/* ══════════════════════════════════════════════════════════════
          HERO — THE FRONTLINE
      ══════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen bg-[#090804] overflow-hidden">
        
        {/* Parallax BG */}
        <div className="absolute inset-0 top-[-14%] h-[128%] will-change-transform" style={{ transform: `translateY(${scrollY * 0.2}px)` }}>
          <img src={HERO_IMG} alt="WW2 soldiers advancing" className="w-full h-full object-cover sepia-[.55] contrast-[1.2] brightness-[0.35] saturate-[0.7]" />
        </div>

        {/* Overlays */}
        <div className="absolute inset-0 z-[1]" style={{ background: 'radial-gradient(ellipse 90% 80% at 50% 35%, rgba(9,8,4,0.1) 0%, rgba(9,8,4,0.72) 100%)' }} />
        <div className="absolute inset-0 z-[2] pointer-events-none" style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.025) 2px, rgba(0,0,0,0.025) 4px)' }} />

        {/* Content */}
        <div className={`relative z-10 flex flex-col items-center justify-center min-h-screen px-6 pt-24 pb-20 text-center transition-all duration-[1100ms] ease-in-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          
          <div className="flex items-center justify-center gap-6 mb-8 flex-wrap">
            <span className="inline-block border-[3px] border-[#7A1C00] text-[#7A1C00] font-['Black_Ops_One'] text-[0.65rem] tracking-[0.32em] px-2.5 py-1 uppercase shadow-[inset_0_0_0_1px_rgba(122,28,0,0.25)] -rotate-6">Classified</span>
            <span className="font-['Courier_Prime'] text-[#C49A2A] text-[0.7rem] tracking-[0.42em] opacity-90 uppercase">DJSCE eXpress Presents</span>
            <span className="inline-block border-[3px] border-[#7A1C00] text-[#7A1C00] font-['Black_Ops_One'] text-[0.65rem] tracking-[0.32em] px-2.5 py-1 uppercase shadow-[inset_0_0_0_1px_rgba(122,28,0,0.25)] rotate-6">Top Secret</span>
          </div>

          <div className="font-['Courier_Prime'] text-[#8B6914] text-[0.65rem] tracking-[0.38em] mb-3 opacity-70">
            DOC. NO. INV-2026-001 &nbsp;·&nbsp; OPERATION CLASSIFICATION LEVEL: DELTA
          </div>

          <h1 className="font-['Black_Ops_One'] text-[clamp(2.8rem,10vw,8rem)] text-[#EADDCA] leading-none mb-2 tracking-[0.03em]" style={{ textShadow: '3px 3px 0 rgba(0,0,0,0.95), 0 0 60px rgba(196,154,42,0.15)' }}>
            INVICTUS 1.0
          </h1>
          <div className="font-['Black_Ops_One'] text-[clamp(1.05rem,4vw,2.7rem)] text-[#C49A2A] tracking-[0.16em] uppercase mb-5" style={{ textShadow: '2px 2px 0 rgba(0,0,0,0.95)' }}>
            The Theatre of War
          </div>

          <div className="w-[min(300px,55vw)] h-[1px] mb-6" style={{ background: 'linear-gradient(90deg, transparent, #8B6914 18%, #C49A2A 50%, #8B6914 82%, transparent)' }} />

          <div className="font-['Courier_Prime'] text-[clamp(0.78rem,2vw,1.05rem)] text-[#D4C5A9] tracking-[0.07em] mb-2 min-h-[1.6em]">
            {subLine}<span className={`transition-opacity duration-150 ${subDone ? 'opacity-0' : 'opacity-100'}`}>|</span>
          </div>

          {/* COUNTDOWN */}
          <div className="flex items-center justify-center gap-1 sm:gap-2 flex-wrap my-6">
            {[{ v: countdown.d, l: 'DAYS' }, { v: countdown.h, l: 'HRS' }, { v: countdown.m, l: 'MIN' }, { v: countdown.s, l: 'SEC' }].map(({ v, l }, i) => (
              <div key={l} className="flex items-center gap-2">
                <div className="flex flex-col items-center bg-[#4B5320]/20 border border-[#C49A2A]/30 px-3 sm:px-4 pt-2 pb-1 min-w-[3.5rem] sm:min-w-[4.5rem]">
                  <span className="font-['Black_Ops_One'] text-[clamp(1.6rem,5vw,2.8rem)] text-[#EADDCA] leading-none tracking-wide drop-shadow-[0_0_20px_rgba(196,154,42,0.35)]">{pad(v)}</span>
                  <span className="font-['Courier_Prime'] text-[0.55rem] tracking-[0.3em] text-[#8B6914] uppercase mt-1">{l}</span>
                </div>
                {i < 3 && <span className="font-['Black_Ops_One'] text-[clamp(1.4rem,4vw,2.2rem)] text-[#C49A2A]/55 animate-pulse mx-0.5 leading-none">:</span>}
              </div>
            ))}
          </div>

          <a href="#registration" className="font-['Black_Ops_One'] inline-block bg-gradient-to-b from-[#5C6628] via-[#4B5320] to-[#333A16] hover:from-[#6B7530] hover:via-[#5C6628] hover:to-[#4B5320] text-[#EADDCA] border-2 border-[#C49A2A] px-14 py-4 text-[clamp(0.82rem,1.8vw,1.05rem)] tracking-[0.28em] uppercase clip-edges transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_0_32px_rgba(196,154,42,0.85)]">
            ✦&nbsp;&nbsp;ENLIST NOW&nbsp;&nbsp;✦
          </a>

          <p className="font-['Courier_Prime'] text-[#8B6914] text-[0.65rem] tracking-[0.18em] mt-5 opacity-50 uppercase">
            Intercollegiate &nbsp;·&nbsp; Team of 2 &nbsp;·&nbsp; English Medium
          </p>
        </div>
      </section>

      {/* ── TICKER ─────────────────────────────────────────────────────── */}
      <div className="bg-[#3A4118] border-y-2 border-[#8B6914] overflow-hidden py-1.5">
        <div className="animate-marquee">
          {[0, 1, 2, 3].map(i => (
            <span key={i} className="font-['Courier_Prime'] text-[#C49A2A] text-[0.72rem] tracking-[0.28em] pr-8 uppercase">
              {TICKER}
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          QUICK INTEL — THE BRIEFING
      ══════════════════════════════════════════════════════════════ */}
      <section className="relative px-6 py-[clamp(4rem,8vw,6rem)] bg-[#EADDCA]">
        <div ref={briefRef} className="relative z-10 max-w-6xl mx-auto">
          <SectionLabel stamp="Eyes Only" title="Quick Intel" sub="— THE BRIEFING —" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROUNDS.map((r, i) => (
              <div
                key={i}
                className="relative bg-[#D4C5A9] border border-[#8B6914] p-7 flex flex-col gap-3.5 group hover:-translate-y-1.5 hover:shadow-[0_10px_28px_rgba(75,83,32,0.22)] transition-all duration-300 before:absolute before:w-4 before:h-4 before:border-[#8B6914] before:border-l-2 before:border-t-2 before:top-2 before:left-2 after:absolute after:w-4 after:h-4 after:border-[#8B6914] after:border-r-2 after:border-b-2 after:bottom-2 after:right-2"
                style={{
                  backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 23px, rgba(139,105,20,0.14) 23px, rgba(139,105,20,0.14) 24px)',
                  opacity: briefVisible ? 1 : 0, transform: briefVisible ? 'none' : `translateY(24px)`, transitionDelay: `${i * 150}ms`
                }}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-['Courier_Prime'] text-[0.62rem] tracking-[0.38em] mb-0.5 uppercase" style={{ color: r.accent }}>{r.label}</div>
                    <div className="font-['Black_Ops_One'] text-[0.78rem] tracking-[0.35em] uppercase" style={{ color: r.accent }}>{r.code}</div>
                  </div>
                  <span className="text-2xl opacity-55 leading-none">{['⚔', '🎖', '★'][i]}</span>
                </div>

                <div className="font-['Black_Ops_One'] text-[#1A1208] text-[clamp(1rem,2.2vw,1.2rem)] tracking-wide whitespace-pre-line leading-tight">
                  {r.title}
                </div>

                <div className="h-[1px]" style={{ background: `linear-gradient(90deg, ${r.accent} 0%, transparent 70%)` }} />

                <div className="font-['Courier_Prime'] text-[#EADDCA] text-[0.65rem] tracking-[0.22em] uppercase px-3 py-1 self-start clip-tag" style={{ backgroundColor: r.accent }}>
                  {r.format}
                </div>

                <p className="font-['Courier_Prime'] text-[#36454F] text-[0.82rem] leading-relaxed relative z-10 m-0">
                  {r.desc}
                </p>

                <div className="font-['Black_Ops_One'] border-t border-[#8B6914]/30 pt-2.5 text-[0.72rem] tracking-[0.22em] uppercase text-right mt-auto" style={{ color: r.accent }}>
                  {r.advance} ›
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BarbedDivider />

      {/* ══════════════════════════════════════════════════════════════
          PRIZE INTELLIGENCE
      ══════════════════════════════════════════════════════════════ */}
      <section className="relative px-6 py-[clamp(3.5rem,7vw,5rem)] bg-[#1C2009]">
        <div ref={prizeRef} className="relative z-10 max-w-4xl mx-auto">
          <SectionLabel stamp="Confidential" title="War Spoils" sub="— PRIZE INTELLIGENCE —" dark />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {PRIZES.map((p, i) => (
              <div
                key={i}
                className="bg-[#4B5320]/10 p-7 text-center flex flex-col items-center hover:-translate-y-1 hover:shadow-xl transition-all duration-200"
                style={{
                  border: i === 0 ? '1px solid #C49A2A' : '1px solid rgba(139,105,20,0.35)',
                  opacity: prizeVisible ? 1 : 0, transform: prizeVisible ? 'none' : 'translateY(20px)', transitionDelay: `${i * 120}ms`
                }}
              >
                <div className="text-3xl mb-2">{p.icon}</div>
                <div className="font-['Courier_Prime'] text-[#8B6914] text-[0.62rem] tracking-[0.3em] uppercase mb-1">{p.place} Place</div>
                <div className="font-['Black_Ops_One'] text-[#EADDCA] text-[clamp(0.9rem,2vw,1.1rem)] tracking-wide uppercase mb-1.5">{p.label}</div>
                <div className="font-['Black_Ops_One'] text-[#C49A2A] text-[clamp(1.3rem,3vw,1.8rem)] tracking-wide">{p.amount}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BarbedDivider flip />

      {/* ══════════════════════════════════════════════════════════════
          REGISTRATION — THE DRAFT BOARD
      ══════════════════════════════════════════════════════════════ */}
      <section id="registration" className="relative px-6 py-[clamp(4rem,8vw,6rem)] bg-[#EADDCA]">
        <div ref={regRef} className="relative z-10 max-w-2xl mx-auto">
          <SectionLabel stamp="Enlistment Form" title="The Draft Board" sub="— FILL IN ALL FIELDS. NO EXCEPTIONS. —" stampColor="#C49A2A" />

          <div
            className="bg-[#D4C5A9] border-2 border-[#8B6914] p-[clamp(1.5rem,5vw,2.75rem)] relative before:absolute before:w-4 before:h-4 before:border-[#8B6914] before:border-l-2 before:border-t-2 before:top-2 before:left-2 after:absolute after:w-4 after:h-4 after:border-[#8B6914] after:border-r-2 after:border-b-2 after:bottom-2 after:right-2"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 31px, rgba(139,105,20,0.13) 31px, rgba(139,105,20,0.13) 32px)',
              opacity: regVisible ? 1 : 0, transform: regVisible ? 'none' : 'translateY(20px)', transition: 'opacity 0.7s ease, transform 0.7s ease'
            }}
          >
            <div className="font-['Black_Ops_One'] text-center text-[#4B5320] tracking-[0.28em] text-[0.78rem] uppercase border-b border-dashed border-[#8B6914] pb-3.5 mb-6">
              U.S.S.R. — Unified Student Speakers Registry
            </div>
            
            {submitted ? (
              <SuccessState email={form.email} />
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <Field label="Team Designation" hint="Callsign / unit name">
                  <input type="text" className="w-full bg-transparent border-0 border-b-2 border-[#36454F] focus:border-[#4B5320] focus:border-b-[3px] outline-none font-['Courier_Prime'] text-[0.95rem] text-[#1A1208] p-1.5 transition-all placeholder:text-[#8B6914] placeholder:opacity-55 placeholder:italic" placeholder="e.g. Iron Curtain" value={form.teamName} onChange={e => setForm(p => ({ ...p, teamName: e.target.value }))} required />
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field label="Operative 1 — Full Name">
                    <input type="text" className="w-full bg-transparent border-0 border-b-2 border-[#36454F] focus:border-[#4B5320] focus:border-b-[3px] outline-none font-['Courier_Prime'] text-[0.95rem] text-[#1A1208] p-1.5 transition-all placeholder:text-[#8B6914] placeholder:opacity-55 placeholder:italic" placeholder="Last, First" value={form.member1} onChange={e => setForm(p => ({ ...p, member1: e.target.value }))} required />
                  </Field>
                  <Field label="Operative 2 — Full Name">
                    <input type="text" className="w-full bg-transparent border-0 border-b-2 border-[#36454F] focus:border-[#4B5320] focus:border-b-[3px] outline-none font-['Courier_Prime'] text-[0.95rem] text-[#1A1208] p-1.5 transition-all placeholder:text-[#8B6914] placeholder:opacity-55 placeholder:italic" placeholder="Last, First" value={form.member2} onChange={e => setForm(p => ({ ...p, member2: e.target.value }))} required />
                  </Field>
                </div>

                <Field label="Regiment / College">
                  <input type="text" className="w-full bg-transparent border-0 border-b-2 border-[#36454F] focus:border-[#4B5320] focus:border-b-[3px] outline-none font-['Courier_Prime'] text-[0.95rem] text-[#1A1208] p-1.5 transition-all placeholder:text-[#8B6914] placeholder:opacity-55 placeholder:italic" placeholder="Full institution name" value={form.college} onChange={e => setForm(p => ({ ...p, college: e.target.value }))} required />
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field label="Signal Address (Email)">
                    <input type="email" className="w-full bg-transparent border-0 border-b-2 border-[#36454F] focus:border-[#4B5320] focus:border-b-[3px] outline-none font-['Courier_Prime'] text-[0.95rem] text-[#1A1208] p-1.5 transition-all placeholder:text-[#8B6914] placeholder:opacity-55 placeholder:italic" placeholder="unit@command.in" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required />
                  </Field>
                  <Field label="Field Phone No.">
                    <input type="tel" className="w-full bg-transparent border-0 border-b-2 border-[#36454F] focus:border-[#4B5320] focus:border-b-[3px] outline-none font-['Courier_Prime'] text-[0.95rem] text-[#1A1208] p-1.5 transition-all placeholder:text-[#8B6914] placeholder:opacity-55 placeholder:italic" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} required />
                  </Field>
                </div>

                <div className="font-['Courier_Prime'] text-[#36454F] text-[0.72rem] leading-relaxed border-t border-dashed border-[#8B6914] pt-4 opacity-80">
                  I hereby declare that the above information is accurate and true. I am enlisting in <em>Invictus 1.0: The Theatre of War</em> on 17th August 2026, organized by DJSCE eXpress. All decisions by the organizing committee are final and binding.
                </div>

                <button type="submit" className="font-['Black_Ops_One'] bg-gradient-to-b from-[#5C6628] via-[#4B5320] to-[#363D18] hover:from-[#6B7530] hover:via-[#5C6628] hover:to-[#4B5320] border-2 border-[#8B6914] hover:border-[#C49A2A] text-[#EADDCA] w-full py-4 text-[0.95rem] tracking-[0.24em] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_5px_18px_rgba(75,83,32,0.5)]">
                  ✦ &nbsp;Submit Orders&nbsp; ✦
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          FOOTER — COMMAND CENTER
      ══════════════════════════════════════════════════════════════ */}
      <footer className="relative px-6 pt-10 pb-8 bg-[#080B03] border-t-2 border-[#3A4118]">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="flex flex-wrap items-start justify-between gap-5 mb-7 pb-7 border-b border-[#4B5320]/30">
            <div>
              <div className="font-['Black_Ops_One'] text-[#C49A2A] text-[clamp(1.25rem,3vw,1.7rem)] tracking-wide uppercase">DJSCE eXpress</div>
              <div className="font-['Courier_Prime'] text-[#4B5320] text-[0.62rem] tracking-[0.3em] uppercase mt-0.5">Command Headquarters</div>
            </div>
            <div className="font-['Courier_Prime'] text-[#C49A2A] text-[0.85rem] tracking-[0.24em]">
              #eXpressToInspire<span className="animate-pulse">█</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-7">
            <FooterCol label="◈ Signal Channel">
              <a href="mailto:djsce.express@gmail.com" className="font-['Courier_Prime'] text-[#C49A2A] text-[0.82rem] tracking-wide hover:underline">djsce.express@gmail.com</a>
            </FooterCol>
            <FooterCol label="◈ PR Command">
              <span className="font-['Courier_Prime'] text-[#D4C5A9] text-[0.82rem]">PR Head I: +91 98XXX XXXXX</span>
              <span className="font-['Courier_Prime'] text-[#D4C5A9] text-[0.82rem]">PR Head II: +91 97XXX XXXXX</span>
            </FooterCol>
            <FooterCol label="◈ Field Report">
              <span className="font-['Courier_Prime'] text-[#D4C5A9] text-[0.82rem]">17 Aug 2026 — DJSCE, Mumbai</span>
              <span className="font-['Courier_Prime'] text-[#D4C5A9] text-[0.82rem]">Prize Pool: Rs. 6,000/-</span>
            </FooterCol>
          </div>

          <div className="border-t border-[#4B5320]/30 pt-5 flex flex-wrap justify-between gap-2">
            <span className="font-['Courier_Prime'] text-[#3A4118] text-[0.62rem] tracking-[0.16em] uppercase">Invictus 1.0 © 2026 — DJSCE eXpress</span>
            <span className="font-['Courier_Prime'] text-[#3A4118] text-[0.62rem] tracking-[0.12em] uppercase opacity-60">Transmission ends &nbsp;·&nbsp; Over and out</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

/* ─── sub-components ─────────────────────────────────────────────────── */
function SectionLabel({ stamp, title, sub, dark = false, stampColor }) {
  return (
    <div className="text-center mb-12">
      <div className="flex items-center gap-4 justify-center mb-3">
        <div className={`flex-1 h-[1px] bg-gradient-to-r from-transparent ${dark ? 'to-[#4B5320]' : 'to-[#4B5320]'}`} />
        <span className={`inline-block border-[3px] border-[#7A1C00] text-[#7A1C00] font-['Black_Ops_One'] text-[0.62rem] tracking-[0.32em] px-2.5 py-1 uppercase shadow-[inset_0_0_0_1px_rgba(122,28,0,0.25)] -rotate-3`} style={stampColor ? { borderColor: stampColor, color: stampColor } : {}}>{stamp}</span>
        <div className={`flex-1 h-[1px] bg-gradient-to-l from-transparent ${dark ? 'to-[#4B5320]' : 'to-[#4B5320]'}`} />
      </div>
      <h2 className={`font-['Black_Ops_One'] text-[clamp(1.8rem,4.5vw,3rem)] tracking-[0.16em] uppercase m-0 mb-1 ${dark ? 'text-[#EADDCA] drop-shadow-[2px_2px_0_rgba(0,0,0,0.7)]' : 'text-[#4B5320] drop-shadow-[1px_1px_0_rgba(0,0,0,0.12)]'}`}>
        {title}
      </h2>
      <p className="font-['Courier_Prime'] text-[#8B6914] text-[0.72rem] tracking-[0.24em] m-0">{sub}</p>
    </div>
  )
}

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="block font-['Courier_Prime'] text-[#36454F] text-[0.65rem] tracking-[0.28em] uppercase mb-1">
        {label}{hint && <span className="opacity-50 tracking-wide italic"> — {hint}</span>}
      </label>
      {children}
    </div>
  )
}

function FooterCol({ label, children }) {
  return (
    <div>
      <div className="font-['Courier_Prime'] text-[#4B5320] text-[0.62rem] tracking-[0.28em] uppercase border-b border-[#4B5320]/30 pb-1.5 mb-2.5">
        {label}
      </div>
      <div className="flex flex-col gap-1">
        {children}
      </div>
    </div>
  )
}

function BarbedDivider({ flip = false }) {
  return (
    <div className={`relative h-7 overflow-hidden ${flip ? 'bg-[#EADDCA]' : 'bg-[#1C2009]'}`}>
      <svg viewBox="0 0 1200 28" preserveAspectRatio="none" className="w-full h-full block">
        <path d="M0 14 Q150 2 300 14 Q450 26 600 14 Q750 2 900 14 Q1050 26 1200 14" stroke={flip ? '#1C2009' : '#EADDCA'} strokeWidth="2" fill="none" opacity="0.25" />
        {Array.from({ length: 20 }).map((_, i) => (
          <circle key={i} cx={(i / 19) * 1200} cy={14 + Math.sin((i / 19) * Math.PI * 2) * 6} r="2.5" fill="#8B6914" opacity="0.45" />
        ))}
        <line x1="0" y1="14" x2="1200" y2="14" stroke="#4B5320" strokeWidth="1" opacity="0.35" />
      </svg>
    </div>
  )
}

function SuccessState({ email }) {
  return (
    <div className="text-center py-12 px-4 flex flex-col items-center gap-4">
      <span className="inline-block border-[3px] border-[#7A1C00] text-[#7A1C00] font-['Black_Ops_One'] text-[1rem] tracking-[0.32em] px-6 py-2 uppercase shadow-[inset_0_0_0_1px_rgba(122,28,0,0.25)] -rotate-6 mb-2">Orders Received</span>
      <p className="font-['Black_Ops_One'] text-[#4B5320] text-[clamp(1.4rem,4vw,2rem)] tracking-widest uppercase m-0">
        You Are Enlisted.
      </p>
      <p className="font-['Courier_Prime'] text-[#36454F] text-[0.82rem] leading-relaxed m-0">
        Await further orders at <strong>{email || 'your signal address'}</strong>.<br />
        Report to HQ on 17th August 2026.<br />
        <span className="opacity-60">— DJSCE eXpress, Command Headquarters</span>
      </p>
    </div>
  )
}
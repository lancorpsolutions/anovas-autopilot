"use client";

import { useState, useEffect } from "react";
import { Phone, MessageSquare, UserCheck, DollarSign, Clock, CheckCircle, ArrowRight, ArrowUpRight } from "lucide-react";

const LEADS = [
  { id: 1, initials: "JH", name: "James Holloway", phone: "(832) 447-****", address: "5214 Westheimer Rd", need: "AC unit not cooling — needs same-day service", time: "2m ago", rt: "8s", status: "New" },
  { id: 2, initials: "MC", name: "Maria Castillo", phone: "(713) 892-****", address: "1803 Heights Blvd", need: "Roof leak estimate before the rain", time: "14m ago", rt: "6s", status: "New" },
  { id: 3, initials: "DP", name: "Darnell Pruitt", phone: "(281) 334-****", address: "9910 Fondren Rd", need: "Water heater replacement quote", time: "41m ago", rt: "11s", status: "Contacted" },
  { id: 4, initials: "AT", name: "Angela Torres", phone: "(346) 219-****", address: "3322 Ella Blvd", need: "Asking about seasonal tune-up packages", time: "1h ago", rt: "7s", status: "Contacted" },
  { id: 5, initials: "KM", name: "Kevin Marsh", phone: "(832) 561-****", address: "742 Memorial Dr", need: "Furnace not starting — urgent", time: "2h ago", rt: "9s", status: "Booked" },
  { id: 6, initials: "PO", name: "Patricia Okafor", phone: "(713) 778-****", address: "6701 Southwest Fwy", need: "Full HVAC replacement pricing", time: "3h ago", rt: "12s", status: "Booked" },
];

const FEED = [
  { type: "call", label: "Missed call", detail: "(832) 447-****", time: "2m ago" },
  { type: "sms",  label: "Text sent in 8s", detail: "\"Thanks for calling! We'll be right with you.\"", time: "2m ago" },
  { type: "lead", label: "Lead captured", detail: "James Holloway · AC repair", time: "2m ago" },
  { type: "call", label: "Missed call", detail: "(713) 892-****", time: "14m ago" },
  { type: "sms",  label: "Text sent in 6s", detail: "\"Thanks for calling! We'll be right with you.\"", time: "14m ago" },
  { type: "lead", label: "Lead captured", detail: "Maria Castillo · Roof leak", time: "14m ago" },
  { type: "call", label: "Missed call", detail: "(281) 334-****", time: "41m ago" },
  { type: "sms",  label: "Text sent in 11s", detail: "\"Thanks for calling! We'll be right with you.\"", time: "41m ago" },
];

const STATUS_STYLES: Record<string, string> = {
  New: "bg-orange-50 text-orange-600 ring-1 ring-orange-200",
  Contacted: "bg-slate-100 text-slate-500 ring-1 ring-slate-200",
  Booked: "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200",
};

const FEED_STYLES: Record<string, { dot: string; bg: string; icon: React.ElementType }> = {
  call: { dot: "bg-red-400", bg: "bg-red-50", icon: Phone },
  sms:  { dot: "bg-orange-400", bg: "bg-orange-50", icon: MessageSquare },
  lead: { dot: "bg-emerald-400", bg: "bg-emerald-50", icon: UserCheck },
};

export default function AutopilotPage() {
  const [pulse, setPulse] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setPulse(p => !p), 1100);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}>

      {/* Topbar */}
      <header className="border-b border-slate-100 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#e85d04] flex items-center justify-center">
            <span className="text-white text-xs font-black tracking-tighter">AP</span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-[15px] font-bold text-slate-900 tracking-tight">Autopilot</span>
            <span className="text-xs text-slate-300 font-normal">by Anovas</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full bg-emerald-400 transition-opacity duration-500 ${pulse ? "opacity-100" : "opacity-30"}`} />
          <span className="text-xs font-semibold text-emerald-600">System active</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-8 py-12 space-y-12">

        {/* Hero */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 rounded-full px-3.5 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e85d04]" />
              <span className="text-xs font-semibold text-[#e85d04]">47 calls captured this month</span>
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              Every missed call is a lead waiting to be claimed.
            </h1>
            <p className="text-base text-slate-400 leading-relaxed">
              Autopilot texts back within seconds, collects the caller&apos;s name, address, and what they need — then logs it so your team can follow up on their schedule.
            </p>
            <a
              href="mailto:lancorpsolutions@gmail.com?subject=Activate Autopilot"
              className="inline-flex items-center gap-2 bg-[#e85d04] hover:bg-[#cf5200] text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors shadow-sm shadow-orange-200"
            >
              Activate Autopilot <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Stats cluster */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Phone, label: "Calls Captured", value: "47", sub: "+12 this month", color: "text-red-500", ring: "ring-red-100", iconBg: "bg-red-50" },
              { icon: Clock, label: "Avg Response", value: "9s", sub: "Fastest: 4 seconds", color: "text-orange-500", ring: "ring-orange-100", iconBg: "bg-orange-50" },
              { icon: UserCheck, label: "Leads Logged", value: "41", sub: "87% capture rate", color: "text-emerald-600", ring: "ring-emerald-100", iconBg: "bg-emerald-50" },
              { icon: DollarSign, label: "Revenue Saved", value: "$14.2k", sub: "Est. this month", color: "text-slate-600", ring: "ring-slate-100", iconBg: "bg-slate-50" },
            ].map(s => (
              <div key={s.label} className={`rounded-2xl p-5 ring-1 ${s.ring} bg-white shadow-sm`}>
                <div className={`w-8 h-8 ${s.iconBg} rounded-xl flex items-center justify-center mb-3`}>
                  <s.icon size={15} className={s.color} />
                </div>
                <p className="text-2xl font-black text-slate-900 tracking-tight">{s.value}</p>
                <p className="text-xs font-semibold text-slate-400 mt-0.5">{s.label}</p>
                <p className="text-[11px] text-slate-300 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Feed + How it works */}
        <div className="grid md:grid-cols-5 gap-5">

          {/* Feed */}
          <div className="md:col-span-2 rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Live Activity</span>
              <span className={`text-[10px] font-semibold text-emerald-500 transition-opacity ${pulse ? "opacity-100" : "opacity-30"}`}>● live</span>
            </div>
            <div className="bg-white divide-y divide-slate-50">
              {FEED.map((item, i) => {
                const s = FEED_STYLES[item.type];
                const Icon = s.icon;
                return (
                  <div key={i} className="flex items-start gap-3 px-5 py-3.5">
                    <div className={`w-6 h-6 ${s.bg} rounded-lg flex items-center justify-center shrink-0 mt-0.5`}>
                      <Icon size={11} className={item.type === "call" ? "text-red-500" : item.type === "sms" ? "text-orange-500" : "text-emerald-600"} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-700">{item.label}</p>
                      <p className="text-[11px] text-slate-400 truncate">{item.detail}</p>
                    </div>
                    <span className="text-[10px] text-slate-300 shrink-0 pt-0.5">{item.time}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* How it works */}
          <div className="md:col-span-3 rounded-2xl border border-slate-100 shadow-sm p-7 bg-white flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-6">How It Works</p>
              <div className="space-y-7">
                {[
                  { n: 1, icon: Phone, title: "Missed call detected", desc: "The moment your phone goes unanswered, Autopilot activates instantly.", color: "bg-red-50 text-red-500" },
                  { n: 2, icon: MessageSquare, title: "Text sent in seconds", desc: "The caller gets a personal message before they can dial a competitor.", color: "bg-orange-50 text-orange-500" },
                  { n: 3, icon: UserCheck, title: "Lead logged automatically", desc: "Name, number, address, and their need — ready for your team to act on.", color: "bg-emerald-50 text-emerald-600" },
                ].map(step => (
                  <div key={step.n} className="flex items-start gap-4">
                    <div className={`w-9 h-9 rounded-xl ${step.color} flex items-center justify-center shrink-0`}>
                      <step.icon size={15} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{step.title}</p>
                      <p className="text-xs text-slate-400 leading-relaxed mt-0.5">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <p className="text-xs text-slate-300">Setup in under 24 hours. No hardware required.</p>
              <a href="mailto:lancorpsolutions@gmail.com?subject=Activate Autopilot" className="text-xs font-semibold text-[#e85d04] hover:underline flex items-center gap-1">
                Get started <ArrowRight size={11} />
              </a>
            </div>
          </div>
        </div>

        {/* Leads table */}
        <div className="rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Captured Leads</span>
            <span className="text-xs text-slate-300">This month · 41 total</span>
          </div>
          <div className="bg-white divide-y divide-slate-50">
            {(showAll ? LEADS : LEADS.slice(0, 4)).map(lead => (
              <div key={lead.id} className="px-6 py-4 flex items-center gap-5 hover:bg-slate-50/60 transition-colors">
                <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-slate-400">{lead.initials}</span>
                </div>
                <div className="w-40 shrink-0">
                  <p className="text-sm font-semibold text-slate-800">{lead.name}</p>
                  <p className="text-xs text-slate-400">{lead.phone}</p>
                </div>
                <div className="flex-1 min-w-0 hidden md:block">
                  <p className="text-xs text-slate-400 truncate italic">&ldquo;{lead.need}&rdquo;</p>
                </div>
                <div className="shrink-0">
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[lead.status]}`}>{lead.status}</span>
                </div>
                <div className="text-right shrink-0 hidden sm:block">
                  <p className="text-xs text-slate-300">{lead.time}</p>
                  <div className="flex items-center gap-1 justify-end mt-0.5">
                    <CheckCircle size={10} className="text-emerald-400" />
                    <p className="text-[10px] text-emerald-500 font-medium">Texted in {lead.rt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {!showAll && (
            <button
              onClick={() => setShowAll(true)}
              className="w-full py-3.5 text-xs font-semibold text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors border-t border-slate-100 flex items-center justify-center gap-1.5"
            >
              View {LEADS.length - 4} more leads <ChevronRight size={12} />
            </button>
          )}
        </div>

        {/* CTA Banner */}
        <div className="rounded-2xl bg-slate-900 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-orange-400 mb-1.5">Ready to stop missing leads?</p>
            <h2 className="text-xl font-extrabold text-white tracking-tight">Activate Autopilot for your business.</h2>
            <p className="text-sm text-slate-400 mt-1.5 max-w-md">Live in under 24 hours. Every missed call captured from day one.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="mailto:lancorpsolutions@gmail.com?subject=Activate Autopilot"
              className="inline-flex items-center justify-center gap-2 bg-[#e85d04] hover:bg-[#cf5200] text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              Get Started <ArrowUpRight size={14} />
            </a>
            <a
              href="tel:+1"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-medium text-sm px-6 py-3 rounded-xl transition-colors"
            >
              <Phone size={13} /> Call Us
            </a>
          </div>
        </div>

        <footer className="text-center pb-4">
          <p className="text-xs text-slate-200">Autopilot · Anovas Integrated Systems</p>
        </footer>

      </main>
    </div>
  );
}

function ChevronRight({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

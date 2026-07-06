"use client";

import { useState, useEffect } from "react";
import { Phone, MessageSquare, UserCheck, DollarSign, Zap, Clock, CheckCircle, ChevronRight, ArrowUpRight, Activity } from "lucide-react";

const DEMO_LEADS = [
  { id: 1, name: "James Holloway", phone: "(832) 447-****", address: "5214 Westheimer Rd", need: "AC unit not cooling — needs same-day service", time: "2m ago", responseTime: "8s", status: "contacted" },
  { id: 2, name: "Maria Castillo", phone: "(713) 892-****", address: "1803 Heights Blvd", need: "Roof leak estimate before the rain", time: "14m ago", responseTime: "6s", status: "contacted" },
  { id: 3, name: "Darnell Pruitt", phone: "(281) 334-****", address: "9910 Fondren Rd", need: "Water heater replacement quote", time: "41m ago", responseTime: "11s", status: "contacted" },
  { id: 4, name: "Angela Torres", phone: "(346) 219-****", address: "3322 Ella Blvd", need: "Asking about seasonal tune-up packages", time: "1h ago", responseTime: "7s", status: "contacted" },
  { id: 5, name: "Kevin Marsh", phone: "(832) 561-****", address: "742 Memorial Dr", need: "Furnace not starting — urgent", time: "2h ago", responseTime: "9s", status: "booked" },
  { id: 6, name: "Patricia Okafor", phone: "(713) 778-****", address: "6701 Southwest Fwy", need: "Full HVAC replacement pricing", time: "3h ago", responseTime: "12s", status: "booked" },
];

const FEED = [
  { type: "call", text: "Missed call captured", detail: "(832) 447-****", time: "2m" },
  { type: "sms", text: "Text-back sent", detail: "Response in 8 seconds", time: "2m" },
  { type: "lead", text: "Lead logged", detail: "James Holloway · AC repair", time: "2m" },
  { type: "call", text: "Missed call captured", detail: "(713) 892-****", time: "14m" },
  { type: "sms", text: "Text-back sent", detail: "Response in 6 seconds", time: "14m" },
  { type: "lead", text: "Lead logged", detail: "Maria Castillo · Roof leak", time: "14m" },
  { type: "call", text: "Missed call captured", detail: "(281) 334-****", time: "41m" },
  { type: "sms", text: "Text-back sent", detail: "Response in 11 seconds", time: "41m" },
];

const DOT_COLORS: Record<string, string> = {
  call: "bg-red-400",
  sms: "bg-blue-400",
  lead: "bg-emerald-400",
};

export default function AutopilotDashboard() {
  const [pulse, setPulse] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setPulse((p) => !p), 1000);
    return () => clearInterval(t);
  }, []);

  const leads = showAll ? DEMO_LEADS : DEMO_LEADS.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#080c14] text-white font-sans">

      {/* Nav */}
      <nav className="border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#e85d04] to-[#f97316] flex items-center justify-center shadow-lg shadow-orange-500/20">
            <Zap size={14} className="text-white" />
          </div>
          <span className="text-sm font-semibold tracking-tight">Autopilot</span>
          <span className="text-xs text-white/20 font-light">by Anovas</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-3 py-1.5">
          <span className={`w-1.5 h-1.5 rounded-full bg-emerald-400 transition-opacity ${pulse ? "opacity-100" : "opacity-30"}`} />
          Live
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-10 space-y-8">

        {/* Hero */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#e85d04] bg-[#e85d04]/10 border border-[#e85d04]/20 rounded-full px-3 py-1">
            <Activity size={11} />
            System active · 47 calls handled this month
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Every missed call,<br />
            <span className="text-white/30">turned into a lead.</span>
          </h1>
          <p className="text-sm text-white/40 max-w-md leading-relaxed">
            Autopilot texts back within seconds of a missed call, captures the caller&apos;s info, and logs it — so you never lose business because you were busy.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: Phone, label: "Calls Captured", value: "47", change: "+12 vs last month", color: "text-red-400", bg: "bg-red-400/10" },
            { icon: Clock, label: "Avg Response", value: "9s", change: "Fastest: 4 seconds", color: "text-blue-400", bg: "bg-blue-400/10" },
            { icon: UserCheck, label: "Leads Logged", value: "41", change: "87% capture rate", color: "text-emerald-400", bg: "bg-emerald-400/10" },
            { icon: DollarSign, label: "Revenue Protected", value: "$14.2k", change: "Est. this month", color: "text-[#e85d04]", bg: "bg-[#e85d04]/10" },
          ].map((s) => (
            <div key={s.label} className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5 hover:bg-white/[0.05] transition-colors">
              <div className={`w-8 h-8 rounded-xl ${s.bg} flex items-center justify-center mb-4`}>
                <s.icon size={15} className={s.color} />
              </div>
              <p className="text-2xl font-bold text-white mb-0.5">{s.value}</p>
              <p className="text-xs font-medium text-white/40">{s.label}</p>
              <p className="text-[11px] text-white/20 mt-1">{s.change}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

          {/* Activity feed */}
          <div className="md:col-span-2 bg-white/[0.03] border border-white/[0.06] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
              <p className="text-xs font-semibold text-white/60 uppercase tracking-widest">Live Feed</p>
              <span className={`text-[10px] text-emerald-400 transition-opacity ${pulse ? "opacity-100" : "opacity-40"}`}>● recording</span>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {FEED.map((item, i) => (
                <div key={i} className="flex items-start gap-3 px-5 py-3.5">
                  <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${DOT_COLORS[item.type]}`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-white/70">{item.text}</p>
                    <p className="text-[11px] text-white/25 truncate">{item.detail}</p>
                  </div>
                  <span className="text-[10px] text-white/20 shrink-0">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* How it works */}
          <div className="md:col-span-3 bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-5">How It Works</p>
              <div className="space-y-5">
                {[
                  { n: "01", title: "Missed call detected", desc: "The instant your phone goes unanswered, Autopilot activates — no delay, no manual setup." },
                  { n: "02", title: "Text sent in seconds", desc: "The caller receives a personalized message before they even think about calling someone else." },
                  { n: "03", title: "Lead captured automatically", desc: "Name, number, address, and what they need — all logged and ready for your follow-up." },
                ].map((step) => (
                  <div key={step.n} className="flex gap-4">
                    <span className="text-xs font-bold text-white/10 mt-0.5 w-5 shrink-0">{step.n}</span>
                    <div>
                      <p className="text-sm font-semibold text-white/80 mb-0.5">{step.title}</p>
                      <p className="text-xs text-white/30 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-5 border-t border-white/[0.06]">
              <p className="text-xs text-white/20">Setup in under 24 hours. No hardware. No app to download.</p>
            </div>
          </div>
        </div>

        {/* Leads */}
        <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between">
            <p className="text-xs font-semibold text-white/60 uppercase tracking-widest">Captured Leads</p>
            <span className="text-xs text-white/20">This month</span>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {leads.map((lead) => (
              <div key={lead.id} className="px-6 py-4 flex items-center gap-4 hover:bg-white/[0.02] transition-colors">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-white/40">{lead.name.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-semibold text-white/80">{lead.name}</p>
                    <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full ${lead.status === "booked" ? "bg-emerald-400/10 text-emerald-400" : "bg-blue-400/10 text-blue-400"}`}>
                      {lead.status}
                    </span>
                  </div>
                  <p className="text-xs text-white/25 truncate">{lead.phone} · {lead.address}</p>
                </div>
                <div className="hidden md:block flex-1 min-w-0">
                  <p className="text-xs text-white/30 italic truncate">&ldquo;{lead.need}&rdquo;</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs text-white/20">{lead.time}</p>
                  <div className="flex items-center gap-1 justify-end mt-0.5">
                    <CheckCircle size={10} className="text-emerald-400" />
                    <p className="text-[10px] text-emerald-400/70">Texted {lead.responseTime}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {!showAll && (
            <button
              onClick={() => setShowAll(true)}
              className="w-full py-3.5 text-xs font-medium text-white/30 hover:text-white/60 transition-colors flex items-center justify-center gap-1.5 border-t border-white/[0.04]"
            >
              Show {DEMO_LEADS.length - 4} more leads <ChevronRight size={12} />
            </button>
          )}
        </div>

        {/* CTA */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#e85d04]/20 via-[#e85d04]/5 to-transparent border border-[#e85d04]/20 rounded-2xl p-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#e85d04]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative">
            <p className="text-xs font-semibold text-[#e85d04] uppercase tracking-widest mb-2">Get Started</p>
            <h2 className="text-xl font-bold text-white mb-2">Activate Autopilot for your business.</h2>
            <p className="text-sm text-white/40 mb-6 max-w-md">Setup takes less than 24 hours. From the moment it&apos;s live, every missed call becomes a captured lead.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="mailto:lancorpsolutions@gmail.com?subject=I want to activate Autopilot"
                className="inline-flex items-center justify-center gap-2 bg-[#e85d04] hover:bg-[#d44f00] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
              >
                Get Autopilot <ArrowUpRight size={14} />
              </a>
              <a
                href="tel:+1"
                className="inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white/70 font-medium text-sm px-6 py-3 rounded-xl transition-colors"
              >
                <Phone size={14} /> Call Us
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-2 pb-6">
          <p className="text-xs text-white/15">Autopilot · Anovas Integrated Systems · Missed call text-back & lead capture</p>
        </div>

      </main>
    </div>
  );
}

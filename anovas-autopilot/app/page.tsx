"use client";

import { useState, useEffect } from "react";
import { Phone, MessageSquare, UserCheck, DollarSign, Zap, Clock, CheckCircle, ChevronRight, Shield, TrendingUp, Bell } from "lucide-react";

const DEMO_LEADS = [
  { id: 1, name: "James Holloway", phone: "(832) 447-****", address: "5214 Westheimer Rd", need: "AC unit not cooling — needs same-day service", time: "2 min ago", responseTime: "8s", status: "contacted" },
  { id: 2, name: "Maria Castillo", phone: "(713) 892-****", address: "1803 Heights Blvd", need: "Roof leak estimate before the rain", time: "14 min ago", responseTime: "6s", status: "contacted" },
  { id: 3, name: "Darnell Pruitt", phone: "(281) 334-****", address: "9910 Fondren Rd", need: "Water heater replacement quote", time: "41 min ago", responseTime: "11s", status: "contacted" },
  { id: 4, name: "Angela Torres", phone: "(346) 219-****", address: "3322 Ella Blvd", need: "Asking about seasonal tune-up packages", time: "1 hr ago", responseTime: "7s", status: "contacted" },
  { id: 5, name: "Kevin Marsh", phone: "(832) 561-****", address: "742 Memorial Dr", need: "Furnace not starting — urgent", time: "2 hrs ago", responseTime: "9s", status: "booked" },
  { id: 6, name: "Patricia Okafor", phone: "(713) 778-****", address: "6701 Southwest Fwy", need: "Want pricing on full HVAC replacement", time: "3 hrs ago", responseTime: "12s", status: "booked" },
];

const FEED_EVENTS = [
  { type: "call", label: "Missed call captured", sub: "(832) 447-****", time: "2m ago" },
  { type: "text", label: "Auto-text sent in 8s", sub: "\"Thanks for calling! Someone will reach out shortly...\"", time: "2m ago" },
  { type: "lead", label: "Lead logged", sub: "James Holloway — AC repair, 5214 Westheimer", time: "2m ago" },
  { type: "call", label: "Missed call captured", sub: "(713) 892-****", time: "14m ago" },
  { type: "text", label: "Auto-text sent in 6s", sub: "\"Thanks for calling! Someone will reach out shortly...\"", time: "14m ago" },
  { type: "lead", label: "Lead logged", sub: "Maria Castillo — Roof leak estimate", time: "14m ago" },
  { type: "call", label: "Missed call captured", sub: "(281) 334-****", time: "41m ago" },
  { type: "text", label: "Auto-text sent in 11s", sub: "\"Thanks for calling! Someone will reach out shortly...\"", time: "41m ago" },
  { type: "lead", label: "Lead logged", sub: "Darnell Pruitt — Water heater replacement", time: "41m ago" },
];

function StatCard({ icon: Icon, label, value, sub, color }: { icon: React.ElementType; label: string; value: string; sub: string; color: string }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col gap-2">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={18} className="text-white" />
      </div>
      <p className="text-2xl font-bold text-[#1e293b]">{value}</p>
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</p>
      <p className="text-xs text-gray-400">{sub}</p>
    </div>
  );
}

function FeedIcon({ type }: { type: string }) {
  if (type === "call") return <div className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center shrink-0"><Phone size={13} className="text-red-500" /></div>;
  if (type === "text") return <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center shrink-0"><MessageSquare size={13} className="text-blue-500" /></div>;
  return <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center shrink-0"><UserCheck size={13} className="text-emerald-600" /></div>;
}

export default function AutopilotDashboard() {
  const [pulse, setPulse] = useState(true);
  const [visibleLeads, setVisibleLeads] = useState(3);

  useEffect(() => {
    const t = setInterval(() => setPulse((p) => !p), 1200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Top nav */}
      <header className="bg-[#0f1f3d] text-white px-5 py-4 flex items-center justify-between sticky top-0 z-10 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#e85d04] flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight">Autopilot</p>
            <p className="text-[10px] text-white/40">by Anovas Integrated Systems</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/40 rounded-full px-3 py-1.5">
          <span className={`w-2 h-2 rounded-full bg-emerald-400 transition-opacity duration-300 ${pulse ? "opacity-100" : "opacity-40"}`} />
          <span className="text-xs font-semibold text-emerald-400">System Live</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">

        {/* Hero callout */}
        <div className="bg-[#0f1f3d] rounded-2xl p-6 text-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#e85d04] uppercase tracking-widest mb-1">Your Autopilot Is Running</p>
              <h1 className="text-xl font-bold leading-snug mb-2">Every missed call is now a captured lead.</h1>
              <p className="text-sm text-white/60 max-w-md">
                When you can&apos;t answer, Autopilot texts back within seconds — collecting the caller&apos;s name, address, and what they need so no opportunity slips through the cracks.
              </p>
            </div>
            <Shield size={40} className="text-[#e85d04] shrink-0 hidden sm:block" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={Phone} label="Calls Captured" value="47" sub="This month" color="bg-red-500" />
          <StatCard icon={MessageSquare} label="Avg Response" value="9s" sub="Texts sent automatically" color="bg-blue-500" />
          <StatCard icon={UserCheck} label="Leads Logged" value="41" sub="87% capture rate" color="bg-emerald-600" />
          <StatCard icon={DollarSign} label="Est. Revenue Saved" value="$14,200" sub="Based on avg job value" color="bg-[#e85d04]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Live activity feed */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Bell size={15} className="text-[#e85d04]" />
                <h2 className="text-sm font-semibold text-[#1e293b]">Live Activity</h2>
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 transition-opacity duration-300 ${pulse ? "opacity-100" : "opacity-60"}`}>● Live</span>
            </div>
            <div className="divide-y divide-gray-50">
              {FEED_EVENTS.map((e, i) => (
                <div key={i} className="flex items-start gap-3 px-5 py-3">
                  <FeedIcon type={e.type} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#1e293b]">{e.label}</p>
                    <p className="text-[11px] text-gray-400 truncate">{e.sub}</p>
                  </div>
                  <span className="text-[10px] text-gray-300 shrink-0 ml-auto pt-0.5">{e.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* How it works */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={15} className="text-[#e85d04]" />
              <h2 className="text-sm font-semibold text-[#1e293b]">How Autopilot Works</h2>
            </div>
            <div className="space-y-4">
              {[
                { icon: Phone, title: "Missed Call Detected", desc: "The moment a call goes unanswered, Autopilot activates in real time.", color: "bg-red-100 text-red-500" },
                { icon: MessageSquare, title: "Instant Text-Back", desc: "A personalized text goes to the caller within seconds — before they dial a competitor.", color: "bg-blue-100 text-blue-500" },
                { icon: UserCheck, title: "Lead Captured", desc: "Autopilot collects their name, address, and what they need — logged and ready for your follow-up.", color: "bg-emerald-100 text-emerald-600" },
                { icon: Clock, title: "You Follow Up on Your Time", desc: "You get a full lead profile to call back when you're ready. No missed opportunities.", color: "bg-[#e85d04]/10 text-[#e85d04]" },
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${step.color}`}>
                    <step.icon size={14} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#1e293b]">{step.title}</p>
                    <p className="text-[11px] text-gray-400 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leads table */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <UserCheck size={15} className="text-[#e85d04]" />
              <h2 className="text-sm font-semibold text-[#1e293b]">Captured Leads</h2>
            </div>
            <span className="text-xs text-gray-400">This month</span>
          </div>
          <div className="divide-y divide-gray-50">
            {DEMO_LEADS.slice(0, visibleLeads).map((lead) => (
              <div key={lead.id} className="px-5 py-4 flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-semibold text-[#1e293b]">{lead.name}</p>
                    <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full ${lead.status === "booked" ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"}`}>
                      {lead.status === "booked" ? "Booked" : "Contacted"}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-0.5">{lead.phone} · {lead.address}</p>
                  <p className="text-xs text-gray-400 italic">&ldquo;{lead.need}&rdquo;</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs text-gray-400">{lead.time}</p>
                  <div className="flex items-center gap-1 justify-end mt-1">
                    <CheckCircle size={11} className="text-emerald-500" />
                    <p className="text-[10px] text-emerald-600 font-medium">Texted in {lead.responseTime}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {visibleLeads < DEMO_LEADS.length && (
            <button
              onClick={() => setVisibleLeads(DEMO_LEADS.length)}
              className="w-full py-3 text-xs font-semibold text-[#e85d04] hover:bg-gray-50 transition-colors flex items-center justify-center gap-1 border-t border-gray-100"
            >
              Show all {DEMO_LEADS.length} leads <ChevronRight size={13} />
            </button>
          )}
        </div>

        {/* CTA */}
        <div className="bg-[#e85d04] rounded-2xl p-6 text-white text-center">
          <h2 className="text-lg font-bold mb-1">Ready to activate Autopilot for your business?</h2>
          <p className="text-sm text-white/80 mb-4">Setup takes less than 24 hours. Your leads start flowing in immediately.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="mailto:lancorpsolutions@gmail.com?subject=I want to activate Autopilot"
              className="bg-white text-[#e85d04] font-bold text-sm px-6 py-3 rounded-xl hover:bg-white/90 transition-colors"
            >
              Get Started →
            </a>
            <a
              href="tel:+1"
              className="bg-white/20 border border-white/30 text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-white/30 transition-colors"
            >
              Call Us Now
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-400 pb-4">
          <p>Powered by <span className="font-semibold text-[#0f1f3d]">Anovas Integrated Systems</span></p>
          <p className="mt-0.5">Missed call text-back · Lead capture · Automated follow-up</p>
        </div>

      </main>
    </div>
  );
}

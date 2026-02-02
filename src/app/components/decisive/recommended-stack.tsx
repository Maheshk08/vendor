import React from 'react';
import { Trophy, CheckCircle2, Zap, Layers, ArrowRight } from "lucide-react";

export function RecommendedStack() {
  // Full 8-Category Stack
  const stackItems = [
    { category: "Core HR", vendor: "Darwinbox", tier: "Core" },
    { category: "Payroll", vendor: "Ramco", tier: "Core" },
    { category: "Recruitment (ATS)", vendor: "Greenhouse", tier: "Talent" },
    { category: "Learning (LMS)", vendor: "Docebo", tier: "Talent" },
    { category: "Performance", vendor: "Lattice", tier: "Talent" },
    { category: "Comp & Benefits", vendor: "Payscale", tier: "Admin" },
    { category: "Engagement", vendor: "Culture Amp", tier: "Culture" },
    { category: "Analytics", vendor: "Power BI + Visier", tier: "Data" },
  ];

  return (
    <section className="py-12 bg-[#0F172A] rounded-2xl text-white p-8 md:p-12 my-12 shadow-2xl relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
      
      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl shadow-lg shadow-emerald-900/20">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white">Recommended HCM Stack</h2>
              <p className="text-slate-400">Best-of-Breed Configuration</p>
            </div>
          </div>
          <div className="px-4 py-2 bg-white/10 rounded-full border border-white/20 text-sm font-medium text-emerald-300">
            Fit Score: 94/100
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* LEFT: The Stack List */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stackItems.map((item, i) => (
                <div 
                  key={i} 
                  className="group flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 hover:border-white/20 transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      item.tier === 'Core' ? 'bg-blue-400' : 
                      item.tier === 'Talent' ? 'bg-purple-400' : 
                      item.tier === 'Data' ? 'bg-amber-400' : 'bg-slate-400'
                    }`} />
                    <span className="text-slate-300 text-sm font-medium">{item.category}</span>
                  </div>
                  <span className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {item.vendor}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Analysis */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">
                Why this configuration?
              </h3>
              <div className="space-y-5">
                {[
                  "Optimized for Mid-sized org (800–2,000 employees)",
                  "Deep India + APAC compliance (Darwinbox/Ramco)",
                  "Fastest 'Time-to-Value' deployment (Avg 14 weeks)",
                  "35% Lower TCO vs Unified Big 4 Suite"
                ].map((reason, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                    <span className="text-lg text-slate-200 font-light leading-snug">{reason}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 p-6 bg-gradient-to-r from-blue-900/40 to-blue-800/40 border border-blue-500/30 rounded-2xl backdrop-blur-sm">
               <div className="flex items-center gap-3 mb-2 text-blue-300 font-bold">
                 <Zap className="w-5 h-5" />
                 <span>Strategic Advantage</span>
               </div>
               <p className="text-sm text-slate-300 leading-relaxed">
                 By decoupling <strong>Talent</strong> from <strong>Core HR</strong>, this stack allows you to upgrade employee-facing tools (Lattice, Greenhouse) every 3-5 years without disrupting the payroll system of record.
               </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import React from 'react';
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Check, Clock, Flag, ArrowRight } from "lucide-react";

export function ActionRoadmap() {
  const phases = [
    {
      phase: "Phase 1: Foundation",
      timeline: "Months 1-4",
      focus: "Core HR & Payroll",
      steps: [
        "Migrate Employee Master to Darwinbox",
        "Parallel run Ramco Payroll (2 cycles)",
        "Establish IAM / SSO Integration"
      ],
      status: "critical"
    },
    {
      phase: "Phase 2: Talent Suite",
      timeline: "Months 5-7",
      focus: "Recruitment & Performance",
      steps: [
        "Deploy Greenhouse ATS & Career Site",
        "Launch Lattice Goals for Q3 Cycle",
        "Integrate ATS with Core HR (New Hires)"
      ],
      status: "standard"
    },
    {
      phase: "Phase 3: Intelligence",
      timeline: "Months 8-10",
      focus: "Analytics & Engagement",
      steps: [
        "Connect Power BI to Data Lake",
        "Launch first Culture Amp Pulse Survey",
        "Finalize Executive Dashboards"
      ],
      status: "optimization"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
         <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Implementation Roadmap</h2>
         <Badge variant="secondary" className="bg-blue-100 text-blue-800 px-3 py-1">
           Target Go-Live: Q3 2026
         </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
        {/* Connecting Line (Desktop) */}
        <div className="hidden lg:block absolute top-12 left-0 w-full h-1 bg-slate-200 -z-10 transform translate-y-1/2"></div>

        {phases.map((p, i) => (
          <Card key={i} className={`p-6 border-t-4 shadow-sm relative ${
            p.status === 'critical' ? 'border-t-emerald-500' : 
            p.status === 'standard' ? 'border-t-blue-500' : 'border-t-purple-500'
          }`}>
            <div className="absolute -top-4 left-6 bg-white px-2">
              <Badge variant="outline" className="bg-white text-slate-500 border-slate-300">
                {p.timeline}
              </Badge>
            </div>
            
            <div className="mb-4 mt-2">
              <h3 className="text-xl font-bold text-slate-900">{p.phase}</h3>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wide mt-1">{p.focus}</p>
            </div>

            <ul className="space-y-3 mb-6">
              {p.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    p.status === 'critical' ? 'bg-emerald-100 text-emerald-600' : 
                    p.status === 'standard' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
                  }`}>
                    <span className="text-[10px] font-bold">{idx + 1}</span>
                  </div>
                  {step}
                </li>
              ))}
            </ul>

            <div className="flex items-center text-xs font-bold text-slate-400 gap-2 border-t border-slate-100 pt-4">
               {p.status === 'critical' ? <Flag className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
               <span>{p.status === 'critical' ? 'High Priority' : 'Sequential'}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
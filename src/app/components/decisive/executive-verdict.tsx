import React from 'react';
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Sparkles, ArrowRightLeft, ShieldCheck, TrendingDown, Scale, CheckCircle2 } from 'lucide-react';

// Data matching Schema:
const engineOutput = {
  recommendation: {
    recommended_vendor_id: "Vendor A",
    recommendation_strength: {
      label: "High", 
      score: 92
    },
    key_drivers: [ 
      "Highest alignment with 'Global' geography requirement",
      "Native support for 'Data-driven HR' maturity model",
      "Strongest 'Core HR' capabilities for 1k-5k employees"
    ],
    tradeoffs: [ 
      "Higher TCO Band (Premium) vs Vendor B",
      "Longer implementation timeline (16 weeks)"
    ]
  }
};

const GaugeSimple = ({ value, label }: { value: number, label: string }) => (
  <div className="flex flex-col items-center">
    <div className="relative w-32 h-16 overflow-hidden">
       <div className="absolute top-0 left-0 w-32 h-32 rounded-full border-[12px] border-slate-100"></div>
       <div 
         className="absolute top-0 left-0 w-32 h-32 rounded-full border-[12px] border-transparent border-t-emerald-500 border-r-emerald-500" 
         style={{ transform: `rotate(${(value / 100) * 180 - 45}deg)`, transition: 'transform 1s ease' }}
       ></div>
    </div>
    <div className="-mt-8 text-center">
      <div className="text-3xl font-bold text-slate-800">{value}%</div>
      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</div>
    </div>
  </div>
);

// Interface defining the expected click handler
interface ExecutiveVerdictProps {
  onCompareClick?: () => void;
}

// CRITICAL CHANGE: Destructure 'onCompareClick' from props here
export function ExecutiveVerdict({ onCompareClick }: ExecutiveVerdictProps) {
  const { recommendation } = engineOutput;

  return (
    <div className="space-y-6 font-sans mb-12">
      {/* Header with AI Confidence */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 px-2 py-0.5 text-xs font-medium">
              <Sparkles className="w-3 h-3 mr-1" />
              Cognitive Engine Output
            </Badge>
            <span className="text-xs text-slate-400 font-mono">ID: vendor_fit_v2.1</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900">
            Recommendation: <span className="text-emerald-600">{recommendation.recommended_vendor_id}</span>
          </h1>
        </div>
        <div className="flex gap-2">
             {/* Button attached to the click handler */}
             <Button 
               variant="outline" 
               size="sm" 
               className="gap-2 text-slate-600 hover:text-emerald-600 hover:border-emerald-200"
               onClick={() => {
                 console.log("Compare Rankings button clicked"); // Debug log
                 if (onCompareClick) onCompareClick();
               }}
             >
               <ArrowRightLeft className="w-4 h-4" /> Compare Rankings
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Verdict Card */}
        <Card className="lg:col-span-2 p-6 border-t-4 border-emerald-500 shadow-sm relative overflow-hidden">
          <div className="flex flex-col md:flex-row gap-8 items-center">
             <GaugeSimple value={recommendation.recommendation_strength.score} label="Fit Strength" />
             
             <div className="flex-1 space-y-4">
               <div>
                 <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                   <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Key Decision Drivers
                 </h3>
                 <ul className="space-y-2">
                   {recommendation.key_drivers.map((driver, i) => (
                     <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 mt-1.5 shrink-0" />
                       {driver}
                     </li>
                   ))}
                 </ul>
               </div>
               
               <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg">
                 <h4 className="font-bold text-amber-900 text-xs uppercase mb-1 flex items-center gap-1">
                   <Scale className="w-3 h-3" /> Critical Trade-off
                 </h4>
                 <p className="text-sm text-amber-800">
                   {recommendation.tradeoffs[0]}
                 </p>
               </div>
             </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="space-y-4">
          <Card className="p-4 border-l-4 border-l-emerald-500 flex items-center justify-between shadow-sm">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase">Risk Band</div>
              <div className="text-lg font-bold text-slate-800">Low</div>
            </div>
            <ShieldCheck className="w-8 h-8 text-emerald-100" />
          </Card>

          <Card className="p-4 border-l-4 border-l-blue-500 flex items-center justify-between shadow-sm">
             <div>
              <div className="text-xs font-bold text-slate-400 uppercase">TCO Band</div>
              <div className="text-lg font-bold text-slate-800">Premium</div>
              <div className="text-xs text-slate-500">$1.2M / 3 yrs</div>
            </div>
            <TrendingDown className="w-8 h-8 text-blue-100" />
          </Card>

          <div className="bg-slate-100 p-4 rounded-lg text-xs text-slate-500">
            <strong>Logic:</strong> Selected based on "Unified Suite" preference and "Multi-country" complexity.
          </div>
        </div>
      </div>
    </div>
  );
}
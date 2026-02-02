import { useState } from "react";
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button"; 
import { AlertCircle, Check, ChevronDown, ChevronUp, Minus, Plus } from "lucide-react";

// 5 Vendors Data
const rankings = [
  {
    rank: 1,
    id: "Vendor A (Workday)",
    fit_score: 92,
    risk_band: "Low",
    tco: { band: "Premium", amount: "$1.2M" },
    strengths: ["Global Compliance Engine", "Unified Data Model", "User Experience"],
    concerns: ["Higher Implementation Cost"],
    differentiators: [
      "Native AI model requires 40% less configuration than competitors.",
      "Only vendor with certified payroll connectors for all 5 target countries."
    ]
  },
  {
    rank: 2,
    id: "Vendor B (SAP)",
    fit_score: 84,
    risk_band: "Medium",
    tco: { band: "Mid-Range", amount: "$900k" },
    strengths: ["Payroll Processing", "ERP Integration", "Global Footprint"],
    concerns: ["Fragmented UI", "Complex Upgrades", "Data Residency Gaps"],
    differentiators: [
      "Deepest integration with existing Finance ledger.",
      "Lower license cost (-15%) but higher ongoing maintenance."
    ]
  },
  {
    rank: 3,
    id: "Vendor C (Oracle)",
    fit_score: 79,
    risk_band: "Medium",
    tco: { band: "Premium", amount: "$1.1M" },
    strengths: ["Complex Org Modelling", "Deep Compliance", "Supply Chain Link"],
    concerns: ["Steep Learning Curve", "Implementation Timeline"],
    differentiators: [
      "Best-in-class for complex, matrixed organizational structures.",
      "Single database architecture similar to Vendor A."
    ]
  },
  {
    rank: 4,
    id: "Vendor D (Darwinbox)",
    fit_score: 76,
    risk_band: "Low",
    tco: { band: "Value", amount: "$650k" },
    strengths: ["Fast Deployment", "Mobile-First UX", "Asian Market Depth"],
    concerns: ["Global Support (US/EU)", "Reporting Depth"],
    differentiators: [
      "Fastest time-to-value (12 weeks average).",
      "Superior adoption rates in mobile-heavy workforce segments."
    ]
  },
  {
    rank: 5,
    id: "Vendor E (ADP)",
    fit_score: 72,
    risk_band: "High", 
    tco: { band: "Mid-Range", amount: "$850k" },
    strengths: ["Payroll Accuracy", "Compliance Services", "Outsourcing Options"],
    concerns: ["Disparate Modules", "Limited Talent Mgmt", "Service Reliance"],
    differentiators: [
      "Unmatched global payroll coverage (140+ countries).",
      "Can offload statutory liability via managed services."
    ]
  }
];

interface VendorRankingsProps {
  onViewProfile?: (vendorId: string) => void;
}

export function VendorRankings({ onViewProfile }: VendorRankingsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Explore Top Vendors</h2>
         <Badge variant="outline" className="text-slate-500 font-normal">
           Top 5 Shortlisted from 12 Candidates
         </Badge>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {rankings.map((vendor) => {
          const isExpanded = expandedId === vendor.id;

          return (
            <Card 
              key={vendor.id} 
              className={`p-0 overflow-hidden border-l-4 transition-all duration-300 ${
                vendor.rank === 1 ? 'border-l-emerald-500 shadow-md' : 
                vendor.rank <= 3 ? 'border-l-blue-400' : 'border-l-slate-300'
              }`}
            >
              <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                
                {/* Rank & ID */}
                <div className="lg:col-span-3">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      vendor.rank === 1 ? 'bg-emerald-100 text-emerald-700' : 
                      'bg-slate-100 text-slate-600'
                    }`}>
                      #{vendor.rank}
                    </div>
                    <h3 className="font-bold text-lg text-slate-800 truncate" title={vendor.id}>{vendor.id}</h3>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-xs font-normal bg-white">
                      Risk: <strong className={
                        vendor.risk_band === "Low" ? "text-emerald-600 ml-1" : 
                        vendor.risk_band === "Medium" ? "text-amber-600 ml-1" :
                        "text-red-600 ml-1"
                      }>{vendor.risk_band}</strong>
                    </Badge>
                    <Badge variant="outline" className="text-xs font-normal bg-white">
                      TCO: <strong className="text-slate-700 ml-1">{vendor.tco.band}</strong>
                    </Badge>
                  </div>
                </div>

                {/* Fit Score */}
                <div className="lg:col-span-2 text-center border-l border-r border-slate-100 px-4">
                  <div className={`text-4xl font-extrabold ${
                    vendor.fit_score >= 90 ? "text-emerald-600" :
                    vendor.fit_score >= 80 ? "text-blue-600" :
                    vendor.fit_score >= 75 ? "text-amber-600" : "text-slate-500"
                  }`}>{vendor.fit_score}</div>
                  <div className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Fit Score</div>
                </div>

                {/* Strengths & Concerns */}
                <div className="lg:col-span-6 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-xs font-bold text-emerald-700 mb-2 uppercase flex items-center gap-1">
                      <Check className="w-3 h-3" /> Strengths
                    </div>
                    <ul className="space-y-1">
                      {vendor.strengths.slice(0, 3).map((s, i) => (
                        <li key={i} className="text-slate-600 leading-tight truncate" title={s}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-amber-700 mb-2 uppercase flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> Concerns
                    </div>
                    <ul className="space-y-1">
                      {vendor.concerns.slice(0, 3).map((c, i) => (
                        <li key={i} className="text-slate-600 leading-tight truncate" title={c}>• {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Toggle Button */}
                <div className="lg:col-span-1 flex justify-end">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => toggleExpand(vendor.id)}
                    className="hover:bg-slate-100"
                  >
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-slate-600" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </Button>
                </div>
              </div>

              {/* EXPANDED CONTENT AREA */}
              {isExpanded && (
                <div className="bg-slate-50 border-t border-slate-200 p-6 animate-in slide-in-from-top-2 duration-200">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">
                    Competitive Differentiators
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {vendor.differentiators.map((diff, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-white rounded border border-slate-200">
                        {vendor.rank === 1 ? (
                          <Plus className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        ) : (
                          <Minus className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                        )}
                        <span className="text-sm text-slate-700">{diff}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-end">
                    <Button 
                      variant="link" 
                      size="sm" 
                      className="text-blue-600 h-auto p-0 hover:text-blue-800 font-semibold"
                      onClick={() => onViewProfile && onViewProfile(vendor.id)}
                    >
                      View Full {vendor.id} Profile →
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
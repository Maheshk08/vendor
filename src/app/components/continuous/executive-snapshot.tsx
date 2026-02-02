import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Sparkles, TrendingUp, AlertTriangle, ArrowRightLeft, Info } from "lucide-react";
import { SectionHeader } from "@/app/components/section-header";

interface VendorRanking {
  rank: number;
  name: string;
  logo: string;
  score: number;
  tco: string;
  risk: "Low" | "Medium" | "High";
}

const topVendors: VendorRanking[] = [
  { rank: 1, name: "Vendor A (Workday)", logo: "WD", score: 94, tco: "$450k", risk: "Low" },
  { rank: 2, name: "Vendor B (SAP)", logo: "SAP", score: 87, tco: "$420k", risk: "Medium" },
  { rank: 3, name: "Vendor C (Oracle)", logo: "ORC", score: 82, tco: "$510k", risk: "Medium" },
];

export function ExecutiveSnapshot() {
  const winner = topVendors[0];
  
  return (
    <section>
      <div className="flex items-center justify-between">
        <SectionHeader 
          title="Executive Snapshot" 
          subtitle="Recommended Vendor at a Glance"
        />
        <Button variant="outline" className="gap-2">
          <ArrowRightLeft className="w-4 h-4" /> Compare A vs B
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-16">
        {/* Fit Gauge */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-80 h-40 mb-6">
            {/* Semi-circle gauge */}
            <svg viewBox="0 0 200 100" className="w-full h-full">
              {/* Background arc */}
              <path
                d="M 20 90 A 80 80 0 0 1 180 90"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="16"
                strokeLinecap="round"
              />
              {/* Filled arc based on score */}
              <path
                d="M 20 90 A 80 80 0 0 1 180 90"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={`${(winner.score / 100) * 251.2} 251.2`}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#14B8A6" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
              {/* Center text */}
              <text x="100" y="65" textAnchor="middle" className="text-5xl fill-[#1e3a8a]" fontWeight="bold">
                {winner.score}
              </text>
              <text x="100" y="85" textAnchor="middle" className="text-sm fill-gray-500" letterSpacing="2">
                FIT SCORE
              </text>
            </svg>
          </div>
          <div className="text-center">
            <div className="text-6xl mb-2">{winner.logo}</div>
            <div className="text-2xl text-gray-900 mb-1">{winner.name}</div>
            <Badge className="bg-teal-500 text-white border-0">
              #1 Recommended
            </Badge>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="lg:col-span-2 space-y-4">
          {topVendors.map((vendor) => (
            <div
              key={vendor.rank}
              className={`flex items-center justify-between p-6 rounded-xl border ${
                vendor.rank === 1
                  ? "border-teal-400 bg-gradient-to-r from-teal-50/50 to-cyan-50/50"
                  : "border-gray-200 bg-gray-50/30"
              }`}
            >
              <div className="flex items-center gap-6">
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl ${
                    vendor.rank === 1
                      ? "bg-gradient-to-br from-teal-500 to-cyan-500 text-white shadow-lg"
                      : "bg-gray-300 text-gray-700"
                  }`}
                >
                  #{vendor.rank}
                </div>
                <div>
                  <div className="text-xl mb-2">{vendor.name}</div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="bg-white border-gray-300">
                      Score: {vendor.score}
                    </Badge>
                    <Badge variant="outline" className="bg-white border-gray-300">
                      TCO: {vendor.tco}
                    </Badge>
                    <Badge
                      className={
                        vendor.risk === "Low"
                          ? "bg-teal-100 text-teal-800 border-teal-300"
                          : "bg-amber-100 text-amber-800 border-amber-300"
                      }
                    >
                      {vendor.risk === "Low" ? (
                        <TrendingUp className="w-3 h-3 mr-1" />
                      ) : (
                        <AlertTriangle className="w-3 h-3 mr-1" />
                      )}
                      {vendor.risk} Risk
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Structured Insight */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-5 bg-purple-50 border border-purple-100 rounded-xl">
                <div className="flex items-center gap-2 mb-3 text-purple-900 font-bold">
                   <Sparkles className="w-4 h-4" /> Key Strengths
                </div>
                <ul className="text-sm text-purple-800 space-y-2 list-disc pl-4">
                  <li><strong>98% capability match</strong> in Analytics & Talent.</li>
                  <li>Native AI features reduce custom dev by $120k.</li>
                  <li>Lowest long-term maintenance overhead.</li>
                </ul>
             </div>
             
             <div className="p-5 bg-amber-50 border border-amber-100 rounded-xl">
                <div className="flex items-center gap-2 mb-3 text-amber-900 font-bold">
                   <AlertTriangle className="w-4 h-4" /> Strategic Trade-off
                </div>
                <p className="text-sm text-amber-800 leading-relaxed">
                  Vendor A has a <strong>7% higher implementation cost</strong> than Vendor B and a longer deployment timeline (16 weeks vs 12 weeks), but offers lower risk.
                </p>
             </div>
          </div>
          
           {/* Disclaimer */}
           <div className="text-xs text-gray-400 mt-2 flex items-center gap-1 justify-end">
             <Info className="w-3 h-3" />
             Based on inputs: RFP v2.1, Q3 Financials. Confidence: High (98%).
           </div>
        </div>
      </div>
    </section>
  );
}
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Sparkles, TrendingUp, AlertTriangle } from "lucide-react";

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
    <Card className="bg-white p-8">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-6 h-6 text-purple-600" />
        <h2 className="text-2xl">Executive Snapshot - Recommended Vendor</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Fit Gauge */}
        <div className="flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-teal-50 rounded-lg p-8">
          <div className="relative w-64 h-32">
            {/* Semi-circle gauge */}
            <svg viewBox="0 0 200 100" className="w-full h-full">
              {/* Background arc */}
              <path
                d="M 20 90 A 80 80 0 0 1 180 90"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="20"
                strokeLinecap="round"
              />
              {/* Filled arc based on score */}
              <path
                d="M 20 90 A 80 80 0 0 1 180 90"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="20"
                strokeLinecap="round"
                strokeDasharray={`${(winner.score / 100) * 251.2} 251.2`}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#14B8A6" />
                </linearGradient>
              </defs>
              {/* Center text */}
              <text x="100" y="70" textAnchor="middle" className="text-4xl fill-[#0A1628]" fontWeight="bold">
                {winner.score}
              </text>
              <text x="100" y="90" textAnchor="middle" className="text-sm fill-gray-600">
                FIT SCORE
              </text>
            </svg>
          </div>
          <div className="text-center mt-4">
            <div className="text-3xl mb-1">{winner.logo}</div>
            <div className="text-lg">{winner.name}</div>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="lg:col-span-2 space-y-3">
          {topVendors.map((vendor) => (
            <div
              key={vendor.rank}
              className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                vendor.rank === 1
                  ? "bg-gradient-to-r from-blue-50 to-teal-50 border-blue-400"
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                    vendor.rank === 1
                      ? "bg-gradient-to-br from-blue-600 to-teal-600 text-white"
                      : "bg-gray-300 text-gray-700"
                  }`}
                >
                  #{vendor.rank}
                </div>
                <div>
                  <div className="text-lg mb-1">{vendor.name}</div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-white">
                      Score: {vendor.score}
                    </Badge>
                    <Badge variant="outline" className="bg-white">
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
          
          {/* AI Insight */}
          <div className="mt-6 p-4 bg-purple-50 border-2 border-purple-300 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="bg-purple-600 rounded-full p-2">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-purple-900 mb-1">AI Cognitive Insight</div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  <strong>Vendor A (Workday)</strong> is recommended due to <strong>98% capability match</strong> in Advanced Analytics and Talent Management, 
                  with native AI-powered features. Despite a 7% higher implementation cost than Vendor B, the superior integration ecosystem 
                  and lower long-term maintenance costs result in better 3-year ROI.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

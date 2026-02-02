import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { InsightBlock } from "@/app/components/insight-block";
import { AlertCircle, Info } from "lucide-react";

const capabilityData = [
  { category: "Core HR", vendorA: 95, vendorB: 85, threshold: 80 },
  { category: "Talent Mgmt", vendorA: 92, vendorB: 88, threshold: 80 },
  { category: "Payroll", vendorA: 88, vendorB: 70, threshold: 80 },
  { category: "Analytics", vendorA: 98, vendorB: 80, threshold: 80 },
  { category: "Mobile", vendorA: 90, vendorB: 75, threshold: 80 },
  { category: "Integration", vendorA: 94, vendorB: 82, threshold: 80 },
];

export function FunctionalDeepDive() {
  return (
    <section className="mb-20">
      <h2 
        className="text-5xl text-[#1e3a8a] mb-8" 
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        Critical Gap Analysis
      </h2>

      <InsightBlock variant="warning">
        <strong>Critical Gap Identified:</strong> Vendor B lacks robust Payroll features (70% vs. 88%), 
        requiring a 3rd party integration. This introduces additional complexity and ongoing maintenance costs 
        estimated at $15k annually.
      </InsightBlock>

      <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl text-gray-800 mb-6">Functional Capability Radar</h3>
            <ResponsiveContainer width="100%" height={450}>
              <RadarChart data={capabilityData}>
                <PolarGrid stroke="#d1d5db" strokeWidth={1} />
                <PolarAngleAxis 
                  dataKey="category" 
                  tick={{ fill: '#374151', fontSize: 13, fontWeight: 500 }} 
                />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Legend />
                <defs>
                  <linearGradient id="tealRadarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#14B8A6" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity={0.3} />
                  </linearGradient>
                  <linearGradient id="amberRadarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#FBBF24" stopOpacity={0.2} />
                  </linearGradient>
                  <linearGradient id="thresholdGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#EF4444" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#EF4444" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                {/* Threshold line */}
                <Radar
                  name="Min. Threshold (80%)"
                  dataKey="threshold"
                  stroke="#EF4444"
                  fill="url(#thresholdGradient)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
                <Radar
                  name="Vendor A"
                  dataKey="vendorA"
                  stroke="#14B8A6"
                  fill="url(#tealRadarGradient)"
                  strokeWidth={3}
                />
                <Radar
                  name="Vendor B"
                  dataKey="vendorB"
                  stroke="#F59E0B"
                  fill="url(#amberRadarGradient)"
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>

            {/* ADDED: Explanation Block */}
            <div className="mt-6 p-6 bg-slate-50 border border-slate-200 rounded-xl text-sm shadow-sm">
              <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3 text-base">
                <Info className="w-5 h-5 text-blue-600" /> Capability Analysis
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-slate-700">
                <li><strong>What it shows:</strong> Visual comparison of vendor scores against our Minimum Viable Threshold (80% - Red line).</li>
                <li><strong>The Problem:</strong> Vendor B falls inside the red threshold line for "Payroll" (70%) and "Mobile" (75%), indicating they are functionally deficient in these areas.</li>
                <li><strong>How to fix:</strong> Selecting Vendor A ensures all categories score above 88%, providing a complete, future-proof platform without immediate upgrade needs.</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-2xl text-gray-800 mb-6">Detailed Scoring by Category</h3>
            <div className="space-y-6">
              {capabilityData.map((item) => {
                const vendorBBelowThreshold = item.vendorB < item.threshold;
                return (
                  <div key={item.category} className={`pb-5 border-b border-gray-200 last:border-0 ${vendorBBelowThreshold ? 'bg-red-50/50 p-4 rounded-lg -mx-4 px-4' : ''}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="text-lg text-gray-900">{item.category}</div>
                        {vendorBBelowThreshold && (
                          <AlertCircle className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                      <div className="flex gap-3">
                        <span className="text-sm text-gray-600">
                          A: <strong className="text-teal-700">{item.vendorA}</strong>
                        </span>
                        <span className="text-sm text-gray-600">
                          B: <strong className={vendorBBelowThreshold ? "text-red-700" : "text-amber-700"}>{item.vendorB}</strong>
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <div className="text-xs text-gray-500 mb-1">Vendor A</div>
                        <div className="bg-gray-200 rounded-full h-3">
                          <div
                            className="h-3 rounded-full transition-all shadow-sm"
                            style={{ 
                              width: `${item.vendorA}%`,
                              background: 'linear-gradient(to right, #14B8A6, #06B6D4)'
                            }}
                          ></div>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-gray-500 mb-1">Vendor B</div>
                        <div className="bg-gray-200 rounded-full h-3">
                          <div
                            className={`h-3 rounded-full transition-all ${vendorBBelowThreshold ? 'bg-red-500' : 'bg-gradient-to-r from-amber-500 to-yellow-500'}`}
                            style={{ width: `${item.vendorB}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    {vendorBBelowThreshold && (
                      <div className="mt-2 text-xs text-red-800">
                        ⚠ Below minimum threshold of {item.threshold}%
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
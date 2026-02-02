import { Badge } from "@/app/components/ui/badge";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { SectionHeader } from "@/app/components/section-header";
import { Info } from "lucide-react";

const capabilityData = [
  { category: "Core HR", vendorA: 95, vendorB: 85, vendorC: 78 },
  { category: "Talent Mgmt", vendorA: 92, vendorB: 88, vendorC: 75 },
  { category: "Payroll", vendorA: 88, vendorB: 95, vendorC: 82 },
  { category: "Analytics", vendorA: 98, vendorB: 80, vendorC: 70 },
  { category: "Mobile", vendorA: 90, vendorB: 75, vendorC: 68 },
  { category: "Integration", vendorA: 94, vendorB: 82, vendorC: 78 },
];

export function CapabilityComparison() {
  return (
    <section>
      <SectionHeader 
        title="Detailed Capability Comparison" 
        subtitle="Functional coverage across critical HR domains"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-12">
        <div>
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
                <linearGradient id="tealGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14B8A6" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity={0.3} />
                </linearGradient>
                <linearGradient id="amberGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#FBBF24" stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <Radar
                name="Vendor A"
                dataKey="vendorA"
                stroke="#14B8A6"
                fill="url(#tealGradient)"
                strokeWidth={3}
              />
              <Radar
                name="Vendor B"
                dataKey="vendorB"
                stroke="#F59E0B"
                fill="url(#amberGradient)"
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>

          {/* ADDED: Explanation Block for Radar Chart */}
          <div className="mt-6 p-5 bg-slate-50 border border-slate-200 rounded-xl text-sm shadow-sm">
             <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3 text-base">
              <Info className="w-5 h-5 text-blue-600" /> Capability Analysis
            </h4>
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li><strong>What it shows:</strong> Multi-dimensional comparison of functional maturity. The wider the shape, the more complete the solution.</li>
              <li><strong>The Problem:</strong> Vendor B shows significant weakness in "Analytics" (80) and "Mobile" (75). This often forces companies to buy separate 3rd-party tools.</li>
              <li><strong>How to fix:</strong> Vendor A excels in these modern categories (98 & 90), providing a unified "all-in-one" platform experience without hidden add-on costs.</li>
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl text-gray-800 mb-6">Detailed Scoring by Category</h3>
          
          {capabilityData.map((item) => (
            <div key={item.category} className="pb-5 border-b border-gray-200 last:border-0">
              <div className="flex items-center justify-between mb-3">
                <div className="text-lg text-gray-900">{item.category}</div>
                <div className="flex gap-3">
                  <Badge className="bg-teal-100 text-teal-800 border-0">
                    A: {item.vendorA}
                  </Badge>
                  <Badge variant="outline" className="border-amber-400 text-amber-800">
                    B: {item.vendorB}
                  </Badge>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <div className="text-xs text-gray-500 mb-1">Vendor A</div>
                  <div className="bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-gradient-to-r from-teal-500 to-cyan-500 h-2.5 rounded-full transition-all"
                      style={{ width: `${item.vendorA}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-xs text-gray-500 mb-1">Vendor B</div>
                  <div className="bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-gradient-to-r from-amber-500 to-yellow-500 h-2.5 rounded-full transition-all"
                      style={{ width: `${item.vendorB}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="py-6 px-8 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
        <p className="text-gray-700 leading-relaxed">
          <strong>Interactive Analysis:</strong> Click on any category point to view specific missing features and implementation requirements. 
          Vendor A excels in Analytics with proprietary AI models and predictive workforce planning capabilities that set it apart from competitors.
        </p>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-16"></div>
    </section>
  );
}
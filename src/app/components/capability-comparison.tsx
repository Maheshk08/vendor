import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";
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
    <Card className="bg-white p-8">
      <h2 className="text-2xl mb-6">Detailed Capability Comparison</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={capabilityData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="category" tick={{ fill: '#4B5563' }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#9CA3AF' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }}
              />
              <Radar
                name="Vendor A"
                dataKey="vendorA"
                stroke="#3B82F6"
                fill="#3B82F6"
                fillOpacity={0.3}
                strokeWidth={2}
              />
              <Radar
                name="Vendor B"
                dataKey="vendorB"
                stroke="#9CA3AF"
                fill="#9CA3AF"
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>

          {/* ADDED: Explanation Block for Radar Chart */}
          <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm">
            <h4 className="flex items-center gap-2 font-semibold text-slate-800 mb-2">
              <Info className="w-4 h-4" /> Gap Analysis
            </h4>
            <ul className="list-disc pl-4 space-y-1 text-slate-600">
              <li><strong>What it shows:</strong> A multi-axial comparison of functional maturity. Vendor A (Blue) represents the wider coverage area.</li>
              <li><strong>The Problem:</strong> Vendor B shows significant contraction in "Analytics" (80) and "Mobile" (75), indicating outdated reporting tools and a poor mobile app experience.</li>
              <li><strong>How to fix:</strong> Selecting Vendor B would require purchasing a separate BI tool (e.g., Tableau) and a 3rd-party mobile wrapper, increasing hidden costs. Vendor A is the complete package.</li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg mb-4">Detailed Scoring by Category</h3>
          
          {capabilityData.map((item) => (
            <div key={item.category} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="text-lg">{item.category}</div>
                <div className="flex gap-2">
                  <Badge className="bg-blue-100 text-blue-800">A: {item.vendorA}</Badge>
                  <Badge variant="outline">B: {item.vendorB}</Badge>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-teal-600 h-2 rounded-full transition-all"
                    style={{ width: `${item.vendorA}%` }}
                  ></div>
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gray-500 h-2 rounded-full transition-all"
                    style={{ width: `${item.vendorB}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-gray-700">
          <strong>Click on any category</strong> to view specific missing features and implementation requirements. 
          Vendor A excels in Analytics with proprietary AI models and predictive workforce planning capabilities.
        </p>
      </div>
    </Card>
  );
}
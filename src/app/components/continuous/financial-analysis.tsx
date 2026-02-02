import { Badge } from "@/app/components/ui/badge";
import { TrendingDown, Info } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { SectionHeader } from "@/app/components/section-header";

const tcoData = [
  { year: "Year 0", vendorA: 180, vendorB: 165, vendorC: 195 },
  { year: "Year 1", vendorA: 315, vendorB: 285, vendorC: 345 },
  { year: "Year 2", vendorA: 405, vendorB: 375, vendorC: 465 },
  { year: "Year 3", vendorA: 450, vendorB: 420, vendorC: 510 },
];

const costBreakdown = [
  { name: "License Fees", value: 40, color: "#3B82F6" },
  { name: "Implementation", value: 35, color: "#14B8A6" },
  { name: "Support & Ops", value: 15, color: "#F59E0B" },
  { name: "Training", value: 10, color: "#8B5CF6" },
];

export function FinancialAnalysis() {
  return (
    <section>
      <SectionHeader 
        title="Financial Analysis" 
        subtitle="3-Year Total Cost of Ownership (TCO) Engine"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
        <div className="lg:col-span-2">
          <h3 className="text-2xl text-gray-800 mb-6">Cumulative Cost Over Time</h3>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={tcoData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="year" tick={{ fill: '#6B7280' }} />
              <YAxis tickFormatter={(value) => `$${value}k`} tick={{ fill: '#6B7280' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value) => `$${value}k`}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="vendorA"
                stroke="#14B8A6"
                strokeWidth={4}
                name="Vendor A"
                dot={{ fill: '#14B8A6', r: 6, strokeWidth: 2, stroke: '#fff' }}
              />
              <Line
                type="monotone"
                dataKey="vendorB"
                stroke="#F59E0B"
                strokeWidth={3}
                name="Vendor B"
                dot={{ fill: '#F59E0B', r: 5, strokeWidth: 2, stroke: '#fff' }}
                strokeDasharray="5 5"
              />
              <Line
                type="monotone"
                dataKey="vendorC"
                stroke="#9CA3AF"
                strokeWidth={2}
                name="Vendor C"
                dot={{ fill: '#9CA3AF', r: 4 }}
                strokeDasharray="5 5"
              />
            </LineChart>
          </ResponsiveContainer>

          {/* ADDED: Explanation Block for Line Chart */}
          <div className="mt-6 p-5 bg-slate-50 border border-slate-200 rounded-xl text-sm shadow-sm">
             <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3 text-base">
              <Info className="w-5 h-5 text-blue-600" /> TCO Analysis
            </h4>
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li><strong>What it shows:</strong> Projected cumulative spend over the initial 3-year contract term.</li>
              <li><strong>The Problem:</strong> Vendor C's cost trajectory escalates sharply, ending at $510k—significantly above the market baseline.</li>
              <li><strong>How to fix:</strong> Eliminating Vendor C avoids this cost overage. While Vendor B is cheapest ($420k), Vendor A ($450k) offers better long-term value given its higher native feature match.</li>
            </ul>
          </div>

          <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-r-lg flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-full p-3 shadow-lg">
                <TrendingDown className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-green-900 mb-1 text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Potential Long-Term Savings
                </div>
                <p className="text-sm text-green-800">
                  Vendor A vs. Vendor C: <strong>$60k savings over 3 years</strong> (11.8% reduction)
                </p>
              </div>
            </div>
            <div className="text-5xl text-green-900" style={{ fontFamily: 'Playfair Display, serif' }}>
              -$60k
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl text-gray-800 mb-6">Vendor A Cost Composition</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={costBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${value}%`}
                outerRadius={90}
                dataKey="value"
              >
                {costBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>

          <div className="space-y-3 mt-6">
            {costBreakdown.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm border-b border-gray-100 pb-2">
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-gray-700">{item.name}</span>
                </div>
                <span className="text-gray-900">{item.value}%</span>
              </div>
            ))}
          </div>

          {/* ADDED: Explanation Block for Pie Chart */}
          <div className="mt-6 p-5 bg-slate-50 border border-slate-200 rounded-xl text-sm shadow-sm">
             <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3 text-base">
              <Info className="w-5 h-5 text-blue-600" /> Structure Analysis
            </h4>
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li><strong>What it shows:</strong> Allocation of Year 0 investment costs.</li>
              <li><strong>The Problem:</strong> Implementation fees are 35% of the total, creating a high upfront barrier.</li>
              <li><strong>How to fix:</strong> Negotiate to amortize these fees over the first year, or link 20% of the payment to successful "Go-Live" milestones.</li>
            </ul>
          </div>

          <div className="mt-8 p-5 bg-gray-50 border border-gray-200 rounded-lg">
            <div className="text-sm text-gray-600 mb-2 uppercase tracking-wider">Total 3-Year Investment</div>
            <div className="text-5xl text-gray-900 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              $450k
            </div>
            <div className="text-sm text-gray-600">Annual per-user cost: <strong>$60</strong></div>
          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-16"></div>
    </section>
  );
}
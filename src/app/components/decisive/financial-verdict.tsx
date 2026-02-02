import { TrendingDown, Info } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, ReferenceDot } from "recharts";
import { InsightBlock } from "@/app/components/insight-block";

const tcoData = [
  { year: "Year 0", vendorA: 180, vendorB: 165, vendorC: 195 },
  { year: "Year 1", vendorA: 315, vendorB: 285, vendorC: 345 },
  { year: "Year 2", vendorA: 405, vendorB: 395, vendorC: 465 },
  { year: "Year 3", vendorA: 450, vendorB: 460, vendorC: 510 },
];

const costBreakdown = [
  { name: "License Fees", value: 40, color: "#3B82F6" },
  { name: "Implementation", value: 35, color: "#14B8A6" },
  { name: "Support & Ops", value: 15, color: "#F59E0B" },
  { name: "Training", value: 10, color: "#8B5CF6" },
];

export function FinancialVerdict() {
  return (
    <section className="mb-20">
      <h2 
        className="text-5xl text-[#1e3a8a] mb-8" 
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        3-Year Value Projection
      </h2>

      <InsightBlock variant="success">
        <strong>TCO Advantage:</strong> Although Vendor A has a higher upfront license cost ($180k vs. $165k), 
        their lower implementation fees and streamlined support model result in a <strong>$10k lower 3-year TCO</strong>. 
        The break-even point occurs at <strong>24 months</strong>.
      </InsightBlock>

      <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-10">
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
                <defs>
                  <linearGradient id="lineGradientA" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#14B8A6" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
                <Line
                  type="monotone"
                  dataKey="vendorA"
                  stroke="url(#lineGradientA)"
                  strokeWidth={4}
                  name="Vendor A (Recommended)"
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
                {/* Break-even point marker */}
                <ReferenceDot 
                  x="Year 2" 
                  y={405} 
                  r={8} 
                  fill="#10B981" 
                  stroke="#fff" 
                  strokeWidth={2}
                  label={{ value: "Break-even", position: "top", fill: "#10B981", fontWeight: "bold" }}
                />
              </LineChart>
            </ResponsiveContainer>

            {/* ADDED: Explanation Block for TCO */}
            <div className="mt-8 p-6 bg-slate-50 border border-slate-200 rounded-xl text-sm shadow-sm">
              <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3 text-base">
                <Info className="w-5 h-5 text-blue-600" /> TCO Analysis
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-slate-700">
                <li><strong>What it shows:</strong> The total accumulated cost for each vendor over a 3-year period.</li>
                <li><strong>The Problem:</strong> Vendor C is the most expensive ($510k). Vendor B appears cheapest initially but crosses Vendor A's cost line in Year 3 due to higher support costs.</li>
                <li><strong>How to fix:</strong> Vendor A is the strategic choice. Despite higher initial costs, the curve flattens over time, resulting in the lowest long-term TCO ($450k).</li>
              </ul>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-r-lg flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-full p-3 shadow-lg">
                  <TrendingDown className="w-7 h-7 text-white" />
                </div>
                <div>
                  <div className="text-green-900 text-lg mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Projected Savings
                  </div>
                  <p className="text-sm text-green-800">
                    Vendor A vs. Vendor C: <strong>$60k savings over 3 years</strong>
                  </p>
                </div>
              </div>
              <div className="text-5xl text-green-900" style={{ fontFamily: 'Playfair Display, serif' }}>
                -$60k
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl text-gray-800 mb-6">Cost Composition</h3>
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
                  <span className="text-gray-900 font-semibold">{item.value}%</span>
                </div>
              ))}
            </div>

            {/* ADDED: Explanation Block for Composition */}
            <div className="mt-8 p-6 bg-slate-50 border border-slate-200 rounded-xl text-sm shadow-sm">
              <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3 text-base">
                <Info className="w-5 h-5 text-blue-600" /> Investment Structure
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-slate-700">
                <li><strong>What it shows:</strong> Breakdown of Year 0 costs for Vendor A.</li>
                <li><strong>The Problem:</strong> "Implementation" is 35% of the initial cost, which is a significant cash flow hit.</li>
                <li><strong>How to fix:</strong> Negotiate a payment schedule spread over 4 quarters, or tie 20% of the implementation fee to specific performance milestones.</li>
              </ul>
            </div>

            <div className="mt-8 p-5 bg-gradient-to-br from-teal-50 to-blue-50 border-2 border-teal-300 rounded-xl">
              <div className="text-sm text-gray-600 mb-2 uppercase tracking-wider">Total 3-Year Investment</div>
              <div className="text-5xl text-[#1e3a8a] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                $450k
              </div>
              <div className="text-sm text-gray-700">
                Per-user cost: <strong>$60/year</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
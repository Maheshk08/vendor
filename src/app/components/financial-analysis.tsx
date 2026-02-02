import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { TrendingDown, Info } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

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
    <Card className="bg-white p-8">
      <h2 className="text-2xl mb-6">Financial Analysis - 3-Year TCO Engine</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h3 className="text-lg mb-4">Cumulative Cost Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={tcoData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="year" />
              <YAxis tickFormatter={(value) => `$${value}k`} />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }}
                formatter={(value) => `$${value}k`}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="vendorA"
                stroke="#3B82F6"
                strokeWidth={3}
                name="Vendor A"
                dot={{ fill: '#3B82F6', r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="vendorB"
                stroke="#14B8A6"
                strokeWidth={2}
                name="Vendor B"
                dot={{ fill: '#14B8A6', r: 4 }}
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
          <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm">
            <h4 className="flex items-center gap-2 font-semibold text-slate-800 mb-2">
              <Info className="w-4 h-4" /> Chart Analysis
            </h4>
            <ul className="list-disc pl-4 space-y-1 text-slate-600">
              <li><strong>What it shows:</strong> The cumulative Total Cost of Ownership (TCO) projection over a 3-year horizon for all three vendors.</li>
              <li><strong>The Problem:</strong> Vendor C demonstrates a steep cost accumulation curve, reaching $510k by Year 3, which is significantly higher than the market average.</li>
              <li><strong>How to fix:</strong> Eliminating Vendor C and selecting Vendor A results in <strong>$60k direct savings</strong> over the contract term compared to the high-cost option.</li>
            </ul>
          </div>

          <div className="mt-6 bg-green-50 border border-green-300 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-green-600 rounded-full p-2">
                <TrendingDown className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-green-900 mb-1">Potential Long-Term Savings</div>
                <p className="text-sm text-green-700">
                  Vendor A vs. Vendor C: <strong>$60k savings over 3 years</strong> (11.8% reduction)
                </p>
              </div>
            </div>
            <div className="text-3xl text-green-900">-$60k</div>
          </div>
        </div>

        <div>
          <h3 className="text-lg mb-4">Vendor A Cost Composition</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={costBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${value}%`}
                outerRadius={80}
                dataKey="value"
              >
                {costBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>

          <div className="space-y-2 mt-4">
            {costBreakdown.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-gray-700">{item.name}</span>
                </div>
                <span>{item.value}%</span>
              </div>
            ))}
          </div>

          {/* ADDED: Explanation Block for Pie Chart */}
          <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm">
             <h4 className="flex items-center gap-2 font-semibold text-slate-800 mb-2">
              <Info className="w-4 h-4" /> Cost Structure Analysis
            </h4>
            <ul className="list-disc pl-4 space-y-1 text-slate-600">
              <li><strong>What it shows:</strong> The allocation of Vendor A's Year 0 costs, split between licensing, implementation, support, and training.</li>
              <li><strong>The Problem:</strong> Implementation costs are high at 35%, creating a heavy upfront cash flow burden before value is realized.</li>
              <li><strong>How to fix:</strong> Negotiate to amortize implementation fees over the first 12 months or request a "Success Fee" model where 15% is paid only upon go-live.</li>
            </ul>
          </div>

          <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Total 3-Year Investment</div>
            <div className="text-3xl text-gray-900">$450k</div>
            <div className="text-sm text-gray-600 mt-2">Annual per-user cost: $60</div>
          </div>
        </div>
      </div>
    </Card>
  );
}
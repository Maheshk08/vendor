import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { CheckCircle2, Sparkles, Info } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";

const featureData = [
  {
    vendor: "Vendor A",
    native: 78,
    configurable: 15,
    customization: 5,
    notSupported: 2,
  },
  {
    vendor: "Vendor B",
    native: 65,
    configurable: 22,
    customization: 10,
    notSupported: 3,
  },
  {
    vendor: "Vendor C",
    native: 58,
    configurable: 25,
    customization: 12,
    notSupported: 5,
  },
];

export function RequirementMatching() {
  return (
    <Card className="bg-white p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl">AI Requirement Matching (NLP Extraction)</h2>
        </div>
        <Badge className="bg-green-100 text-green-800 border-green-300 px-4 py-1.5">
          <CheckCircle2 className="w-4 h-4 mr-2" />
          Verified by RAG Engine - 450 pages analyzed
        </Badge>
      </div>

      <div className="mb-6">
        <h3 className="text-lg mb-4">Feature Coverage Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={featureData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" domain={[0, 100]} />
            <YAxis type="category" dataKey="vendor" width={100} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }}
              formatter={(value) => `${value}%`}
            />
            <Legend />
            <Bar dataKey="native" stackId="a" fill="#14B8A6" name="Native" />
            <Bar dataKey="configurable" stackId="a" fill="#3B82F6" name="Configurable" />
            <Bar dataKey="customization" stackId="a" fill="#F59E0B" name="Customization Needed" />
            <Bar dataKey="notSupported" stackId="a" fill="#EF4444" name="Not Supported" />
          </BarChart>
        </ResponsiveContainer>

        {/* ADDED: Explanation Block for Feature Coverage */}
        <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm">
          <h4 className="flex items-center gap-2 font-semibold text-slate-800 mb-2">
            <Info className="w-4 h-4" /> Coverage Analysis
          </h4>
          <ul className="list-disc pl-4 space-y-1 text-slate-600">
            <li><strong>What it shows:</strong> The percentage of requirements met natively out-of-the-box vs. those requiring configuration or custom code.</li>
            <li><strong>The Problem:</strong> Vendor C requires 12% "Customization," implying high technical debt and potential breakage during future updates.</li>
            <li><strong>How to fix:</strong> Vendor A delivers 78% native coverage, significantly reducing the long-term maintenance burden and total cost of ownership.</li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 text-center">
          <div className="w-4 h-4 bg-teal-500 rounded-full mx-auto mb-2"></div>
          <div className="text-2xl text-teal-900 mb-1">78%</div>
          <div className="text-sm text-teal-700">Native Support</div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
          <div className="w-4 h-4 bg-blue-500 rounded-full mx-auto mb-2"></div>
          <div className="text-2xl text-blue-900 mb-1">15%</div>
          <div className="text-sm text-blue-700">Configurable</div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-center">
          <div className="w-4 h-4 bg-amber-500 rounded-full mx-auto mb-2"></div>
          <div className="text-2xl text-amber-900 mb-1">5%</div>
          <div className="text-sm text-amber-700">Custom Dev</div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
          <div className="w-4 h-4 bg-red-500 rounded-full mx-auto mb-2"></div>
          <div className="text-2xl text-red-900 mb-1">2%</div>
          <div className="text-sm text-red-700">Not Supported</div>
        </div>
      </div>
    </Card>
  );
}
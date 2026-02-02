import { Badge } from "@/app/components/ui/badge";
import { Sparkles, Info } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { InsightBlock } from "@/app/components/insight-block";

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
    <section className="mb-20">
      <h2 
        className="text-5xl text-[#1e3a8a] mb-8" 
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        Capability Coverage Analysis
      </h2>

      <InsightBlock variant="info">
        <strong>Key Finding:</strong> Vendor A offers <strong>15% more native features</strong> than the competition, 
        specifically in the critical 'Talent Management' module. This eliminates the need for costly customizations 
        and reduces implementation risk.
      </InsightBlock>

      <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-10">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl text-gray-800">Feature Coverage Breakdown</h3>
          <Badge className="bg-green-100 text-green-800 border-green-300 px-5 py-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Verified by RAG Engine - 450 pages analyzed
          </Badge>
        </div>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={featureData} layout="vertical" barSize={45}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" domain={[0, 100]} tick={{ fill: '#6B7280' }} />
            <YAxis type="category" dataKey="vendor" width={120} tick={{ fill: '#1F2937', fontSize: 14 }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              formatter={(value) => `${value}%`}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <defs>
              <linearGradient id="nativeGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#14B8A6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
              <linearGradient id="configurableGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#60A5FA" />
              </linearGradient>
            </defs>
            <Bar dataKey="native" stackId="a" fill="url(#nativeGradient)" name="Native Support" radius={[0, 0, 0, 0]} />
            <Bar dataKey="configurable" stackId="a" fill="url(#configurableGradient)" name="Configurable" radius={[0, 0, 0, 0]} />
            <Bar dataKey="customization" stackId="a" fill="#F59E0B" name="Customization Needed" radius={[0, 0, 0, 0]} />
            <Bar dataKey="notSupported" stackId="a" fill="#EF4444" name="Not Supported" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>

        {/* ADDED: Explanation Block */}
        <div className="mt-8 p-6 bg-slate-50 border border-slate-200 rounded-xl text-sm shadow-sm">
          <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3 text-base">
            <Info className="w-5 h-5 text-blue-600" /> Coverage Analysis
          </h4>
          <ul className="list-disc pl-5 space-y-2 text-slate-700">
            <li><strong>What it shows:</strong> A breakdown of how each vendor satisfies your requirements: Native (out-of-the-box), Configurable, or Custom (requires coding).</li>
            <li><strong>The Problem:</strong> Vendor C requires 12% "Customization," which creates technical debt. Custom code often breaks during vendor updates, leading to expensive maintenance.</li>
            <li><strong>How to fix:</strong> Vendor A provides 78% "Native Support," minimizing the need for custom dev. This ensures features are maintained by the vendor, not your internal IT team.</li>
          </ul>
        </div>

        <div className="grid grid-cols-4 gap-6 mt-10 pt-8 border-t border-gray-200">
          <div className="text-center">
            <div className="w-full h-3 rounded-full mb-3" style={{ background: 'linear-gradient(to right, #14B8A6, #06B6D4)' }}></div>
            <div className="text-4xl text-teal-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>78%</div>
            <div className="text-sm text-gray-600 uppercase tracking-wider">Native Support</div>
          </div>
          <div className="text-center">
            <div className="w-full h-3 rounded-full mb-3" style={{ background: 'linear-gradient(to right, #3B82F6, #60A5FA)' }}></div>
            <div className="text-4xl text-blue-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>15%</div>
            <div className="text-sm text-gray-600 uppercase tracking-wider">Configurable</div>
          </div>
          <div className="text-center">
            <div className="w-full h-3 bg-amber-500 rounded-full mb-3"></div>
            <div className="text-4xl text-amber-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>5%</div>
            <div className="text-sm text-gray-600 uppercase tracking-wider">Custom Dev</div>
          </div>
          <div className="text-center">
            <div className="w-full h-3 bg-red-500 rounded-full mb-3"></div>
            <div className="text-4xl text-red-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>2%</div>
            <div className="text-sm text-gray-600 uppercase tracking-wider">Not Supported</div>
          </div>
        </div>
      </div>
    </section>
  );
}
import { Badge } from "@/app/components/ui/badge";
import { CheckCircle2, Sparkles, Info } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { SectionHeader } from "@/app/components/section-header";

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
    <section>
      <div className="flex items-center justify-between">
        <SectionHeader 
          title="AI Requirement Matching" 
          subtitle="NLP-powered document analysis and feature extraction"
        />
        <Badge className="bg-green-100 text-green-800 border-green-300 px-5 py-2 text-sm">
          <CheckCircle2 className="w-4 h-4 mr-2" />
          Verified by RAG Engine - 450 pages analyzed
        </Badge>
      </div>

      <div className="mb-16">
        <h3 className="text-2xl text-gray-800 mb-8">Feature Coverage Breakdown</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={featureData} layout="vertical" barSize={40}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" domain={[0, 100]} tick={{ fill: '#6B7280' }} />
            <YAxis type="category" dataKey="vendor" width={120} tick={{ fill: '#1F2937', fontSize: 14 }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              formatter={(value) => `${value}%`}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Bar dataKey="native" stackId="a" fill="#14B8A6" name="Native Support" radius={[0, 0, 0, 0]} />
            <Bar dataKey="configurable" stackId="a" fill="#3B82F6" name="Configurable" radius={[0, 0, 0, 0]} />
            <Bar dataKey="customization" stackId="a" fill="#F59E0B" name="Customization Needed" radius={[0, 0, 0, 0]} />
            <Bar dataKey="notSupported" stackId="a" fill="#EF4444" name="Not Supported" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>

        {/* ADDED: Explanation Block for Feature Coverage */}
        <div className="mt-6 p-5 bg-slate-50 border border-slate-200 rounded-xl text-sm shadow-sm">
          <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3 text-base">
            <Info className="w-5 h-5 text-blue-600" /> Gap Analysis
          </h4>
          <ul className="list-disc pl-5 space-y-2 text-slate-700">
            <li><strong>What it shows:</strong> Distribution of how each vendor meets your requirements: Natively, via Configuration, or Custom Development.</li>
            <li><strong>The Problem:</strong> Vendor B and C rely heavily on "Customization" (10-12%) to meet core needs. This creates "upgrade debt," where future vendor updates may break your custom code.</li>
            <li><strong>How to fix:</strong> Select Vendor A to maximize "Native Support" (78%). This ensures features are maintained by the vendor, not your internal IT team.</li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 pb-8 border-b border-gray-200">
        <div className="text-center py-6">
          <div className="w-6 h-6 bg-teal-500 rounded-full mx-auto mb-3"></div>
          <div className="text-4xl text-teal-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>78%</div>
          <div className="text-sm text-gray-600 uppercase tracking-wider">Native Support</div>
        </div>
        <div className="text-center py-6">
          <div className="w-6 h-6 bg-blue-500 rounded-full mx-auto mb-3"></div>
          <div className="text-4xl text-blue-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>15%</div>
          <div className="text-sm text-gray-600 uppercase tracking-wider">Configurable</div>
        </div>
        <div className="text-center py-6">
          <div className="w-6 h-6 bg-amber-500 rounded-full mx-auto mb-3"></div>
          <div className="text-4xl text-amber-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>5%</div>
          <div className="text-sm text-gray-600 uppercase tracking-wider">Custom Dev</div>
        </div>
        <div className="text-center py-6">
          <div className="w-6 h-6 bg-red-500 rounded-full mx-auto mb-3"></div>
          <div className="text-4xl text-red-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>2%</div>
          <div className="text-sm text-gray-600 uppercase tracking-wider">Not Supported</div>
        </div>
      </div>
    </section>
  );
}
import { Badge } from "@/app/components/ui/badge";
import { AlertTriangle, CheckCircle2, XCircle, Info } from "lucide-react";
import { SectionHeader } from "@/app/components/section-header";

interface Risk {
  id: string;
  name: string;
  impact: number; // 1-3 (Minor to Critical)
  probability: number; // 1-3 (Low to High)
  vendor: string;
}

const risks: Risk[] = [
  { id: "1", name: "GDPR Gap", impact: 3, probability: 1, vendor: "B" },
  { id: "2", name: "Data Residency", impact: 2, probability: 2, vendor: "C" },
  { id: "3", name: "SOC2 Delay", impact: 2, probability: 1, vendor: "B" },
  { id: "4", name: "API Limits", impact: 1, probability: 2, vendor: "C" },
  { id: "5", name: "Migration Risk", impact: 2, probability: 2, vendor: "A" },
];

const complianceFlags = [
  { name: "SOC2 Type II", vendorA: true, vendorB: false, vendorC: true },
  { name: "ISO 27001", vendorA: true, vendorB: true, vendorC: true },
  { name: "GDPR Ready", vendorA: true, vendorB: false, vendorC: true },
  { name: "HIPAA Compliant", vendorA: true, vendorB: true, vendorC: false },
];

export function RiskMatrix() {
  const getZoneColor = (impact: number, probability: number) => {
    const score = impact + probability;
    if (score <= 3) return "bg-green-100";
    if (score <= 4) return "bg-amber-100";
    return "bg-red-100";
  };

  return (
    <section>
      <SectionHeader 
        title="Compliance & Risk Matrix" 
        subtitle="RAG-validated regulatory and operational risk assessment"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-12">
        {/* Risk Matrix Heatmap */}
        <div>
          <h3 className="text-2xl text-gray-800 mb-6">Traditional Risk Matrix</h3>
          <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
            {/* Y-axis label */}
            <div className="flex gap-4">
              <div className="w-24 flex items-center justify-center">
                <div className="transform -rotate-90 whitespace-nowrap text-sm text-gray-600 tracking-wide">
                  Impact Severity →
                </div>
              </div>
              
              <div className="flex-1">
                {/* Y-axis labels */}
                <div className="flex flex-col gap-2 mb-2">
                  {[
                    { impact: 3, label: "Critical" },
                    { impact: 2, label: "Moderate" },
                    { impact: 1, label: "Minor" }
                  ].map(({ impact, label }) => (
                    <div key={impact} className="flex items-center gap-2">
                      <div className="w-20 text-sm text-gray-600 text-right">{label}</div>
                      <div className="grid grid-cols-3 gap-2 flex-1">
                        {[1, 2, 3].map((probability) => {
                          const cellRisks = risks.filter(
                            (r) => r.impact === impact && r.probability === probability
                          );
                          return (
                            <div
                              key={probability}
                              className={`${getZoneColor(impact, probability)} rounded-lg p-4 h-24 relative border-2 ${
                                getZoneColor(impact, probability) === "bg-green-100" ? "border-green-300" :
                                getZoneColor(impact, probability) === "bg-amber-100" ? "border-amber-300" :
                                "border-red-300"
                              }`}
                            >
                              {cellRisks.map((risk, idx) => (
                                <div
                                  key={risk.id}
                                  className="absolute top-2 left-2 bg-white rounded-full px-2 py-1 text-xs border border-gray-400 shadow-sm"
                                  style={{ top: `${8 + idx * 28}px` }}
                                >
                                  {risk.name} ({risk.vendor})
                                </div>
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* X-axis labels */}
                <div className="flex items-center gap-2 mt-4">
                  <div className="w-20"></div>
                  <div className="grid grid-cols-3 gap-2 flex-1 text-center text-sm text-gray-600">
                    <div>Low</div>
                    <div>Medium</div>
                    <div>High</div>
                  </div>
                </div>
                <div className="text-center text-sm text-gray-600 mt-2 tracking-wide">
                  Probability of Risk →
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-gray-300">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded border-2 border-green-300"></div>
                <span className="text-sm text-gray-700">Low Risk</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-amber-100 rounded border-2 border-amber-300"></div>
                <span className="text-sm text-gray-700">Medium Risk</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-red-100 rounded border-2 border-red-300"></div>
                <span className="text-sm text-gray-700">High Risk</span>
              </div>
            </div>
          </div>

          {/* ADDED: Explanation Block for Heatmap */}
          <div className="mt-6 p-5 bg-slate-50 border border-slate-200 rounded-xl text-sm shadow-sm">
             <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3 text-base">
              <Info className="w-5 h-5 text-blue-600" /> Strategic Risk Analysis
            </h4>
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li><strong>What it shows:</strong> Maps risks by business impact (severity) vs. probability of occurrence.</li>
              <li><strong>The Problem:</strong> Vendor B has a critical "GDPR Gap" in the high-impact zone. Vendor C has moderate risks regarding Data Residency.</li>
              <li><strong>How to fix:</strong> Vendor A only carries a "Migration Risk" which is standard for any switch. This confirms Vendor A as the lowest risk option for sensitive data.</li>
            </ul>
          </div>
        </div>

        {/* Compliance Flags */}
        <div>
          <h3 className="text-2xl text-gray-800 mb-6">Compliance Flag List</h3>
          <div className="space-y-4">
            {complianceFlags.map((flag) => (
              <div key={flag.name} className="border border-gray-200 rounded-lg p-5 bg-gray-50/50">
                <div className="text-lg mb-4 text-gray-900">{flag.name}</div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center p-3 bg-white rounded">
                    {flag.vendorA ? (
                      <CheckCircle2 className="w-7 h-7 text-green-600 mx-auto mb-2" />
                    ) : (
                      <XCircle className="w-7 h-7 text-red-600 mx-auto mb-2" />
                    )}
                    <div className="text-xs text-gray-600">Vendor A</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded">
                    {flag.vendorB ? (
                      <CheckCircle2 className="w-7 h-7 text-green-600 mx-auto mb-2" />
                    ) : (
                      <XCircle className="w-7 h-7 text-red-600 mx-auto mb-2" />
                    )}
                    <div className="text-xs text-gray-600">Vendor B</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded">
                    {flag.vendorC ? (
                      <CheckCircle2 className="w-7 h-7 text-green-600 mx-auto mb-2" />
                    ) : (
                      <XCircle className="w-7 h-7 text-red-600 mx-auto mb-2" />
                    )}
                    <div className="text-xs text-gray-600">Vendor C</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ADDED: Explanation Block for Compliance */}
          <div className="mt-6 p-5 bg-slate-50 border border-slate-200 rounded-xl text-sm shadow-sm">
             <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3 text-base">
              <Info className="w-5 h-5 text-blue-600" /> Compliance Status Analysis
            </h4>
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li><strong>What it shows:</strong> Pass/Fail verification against 4 non-negotiable regulatory standards.</li>
              <li><strong>The Problem:</strong> Vendor B is non-compliant with SOC2 Type II and GDPR. Using them would violate our internal security policies.</li>
              <li><strong>How to fix:</strong> Disqualify Vendor B. Focus on Vendor A (fully compliant) vs Vendor C (Compliant except HIPAA).</li>
            </ul>
          </div>

          <div className="mt-8 p-6 bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 rounded-r-lg">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              <div className="text-red-900 text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
                Critical Compliance Flags
              </div>
            </div>
            <p className="text-sm text-red-800 leading-relaxed">
              <strong>Vendor B:</strong> Missing SOC2 Type II and GDPR certification. 
              Estimated remediation timeline: 6-9 months. This represents a significant deployment blocker 
              for regulated industries.
            </p>
          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-16"></div>
    </section>
  );
}
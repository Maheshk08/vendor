import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { AlertTriangle, CheckCircle2, XCircle, Info } from "lucide-react";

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
    if (score <= 3) return "bg-green-200";
    if (score <= 4) return "bg-amber-200";
    return "bg-red-200";
  };

  return (
    <Card className="bg-white p-8">
      <div className="flex items-center gap-2 mb-6">
        <AlertTriangle className="w-6 h-6 text-amber-600" />
        <h2 className="text-2xl">Compliance & Risk Matrix (RAG Validated)</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Risk Matrix Heatmap */}
        <div>
          <h3 className="text-lg mb-4">Traditional Risk Matrix</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            {/* Y-axis label */}
            <div className="flex">
              <div className="w-20 flex items-center justify-center">
                <div className="transform -rotate-90 whitespace-nowrap text-sm text-gray-600">
                  Impact Severity →
                </div>
              </div>
              
              <div className="flex-1">
                {/* Grid */}
                <div className="grid grid-rows-3 gap-2 mb-2">
                  {[3, 2, 1].map((impact) => (
                    <div key={impact} className="grid grid-cols-3 gap-2">
                      {[1, 2, 3].map((probability) => {
                        const cellRisks = risks.filter(
                          (r) => r.impact === impact && r.probability === probability
                        );
                        return (
                          <div
                            key={probability}
                            className={`${getZoneColor(impact, probability)} rounded-lg p-4 h-24 relative border-2 border-gray-300`}
                          >
                            {cellRisks.map((risk, idx) => (
                              <div
                                key={risk.id}
                                className="absolute top-2 left-2 bg-white rounded-full px-2 py-1 text-xs border border-gray-400 shadow-sm"
                                style={{ top: `${8 + idx * 24}px` }}
                              >
                                {risk.name} ({risk.vendor})
                              </div>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>

                {/* X-axis labels */}
                <div className="grid grid-cols-3 gap-2 text-center text-sm text-gray-600 mt-1">
                  <div>Low</div>
                  <div>Medium</div>
                  <div>High</div>
                </div>
                <div className="text-center text-sm text-gray-600 mt-1">
                  Probability of Risk →
                </div>

                {/* Y-axis labels */}
                <div className="absolute left-0 top-0 flex flex-col justify-between h-full py-6 text-sm text-gray-600">
                  <div>Critical</div>
                  <div>Moderate</div>
                  <div>Minor</div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-200 rounded border border-gray-300"></div>
                <span className="text-sm">Low Risk</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-amber-200 rounded border border-gray-300"></div>
                <span className="text-sm">Medium Risk</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-200 rounded border border-gray-300"></div>
                <span className="text-sm">High Risk</span>
              </div>
            </div>
          </div>
          
           {/* ADDED: Explanation Block for Heatmap */}
           <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm">
            <h4 className="flex items-center gap-2 font-semibold text-slate-800 mb-2">
              <Info className="w-4 h-4" /> Risk Analysis
            </h4>
            <ul className="list-disc pl-4 space-y-1 text-slate-600">
              <li><strong>What it shows:</strong> A visual mapping of risks based on Severity (Y-axis) and Probability (X-axis).</li>
              <li><strong>The Problem:</strong> Vendor B has a critical "GDPR Gap" (High Impact), while Vendor C has "Data Residency" issues (Medium Impact/Medium Probability).</li>
              <li><strong>How to fix:</strong> Vendor A is the safest choice with only a "Migration Risk" which is operational, not regulatory, and can be managed via a strong project plan.</li>
            </ul>
          </div>
        </div>

        {/* Compliance Flags */}
        <div>
          <h3 className="text-lg mb-4">Compliance Flag List</h3>
          <div className="space-y-3">
            {complianceFlags.map((flag) => (
              <div key={flag.name} className="border border-gray-200 rounded-lg p-4">
                <div className="text-lg mb-3">{flag.name}</div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center">
                    {flag.vendorA ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto mb-1" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-600 mx-auto mb-1" />
                    )}
                    <div className="text-xs text-gray-600">Vendor A</div>
                  </div>
                  <div className="text-center">
                    {flag.vendorB ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto mb-1" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-600 mx-auto mb-1" />
                    )}
                    <div className="text-xs text-gray-600">Vendor B</div>
                  </div>
                  <div className="text-center">
                    {flag.vendorC ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto mb-1" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-600 mx-auto mb-1" />
                    )}
                    <div className="text-xs text-gray-600">Vendor C</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ADDED: Explanation Block for Compliance Flags */}
          <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm">
            <h4 className="flex items-center gap-2 font-semibold text-slate-800 mb-2">
              <Info className="w-4 h-4" /> Compliance Analysis
            </h4>
            <ul className="list-disc pl-4 space-y-1 text-slate-600">
              <li><strong>What it shows:</strong> A binary Pass/Fail check for critical security certifications.</li>
              <li><strong>The Problem:</strong> Vendor B fails two major checks: SOC2 Type II and GDPR readiness, making them illegal to use for EU customer data.</li>
              <li><strong>How to fix:</strong> Disqualify Vendor B immediately for any use cases involving customer PII, or require a binding legal addendum indemnifying your company (unlikely to be accepted).</li>
            </ul>
          </div>

          <div className="mt-6 p-4 bg-red-50 border-2 border-red-300 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <div className="text-red-900">Critical Flags</div>
            </div>
            <p className="text-sm text-red-800">
              <strong>Vendor B:</strong> Missing SOC2 Type II and GDPR certification. 
              Estimated remediation timeline: 6-9 months.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
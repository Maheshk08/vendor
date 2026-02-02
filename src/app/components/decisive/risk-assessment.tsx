import { Badge } from "@/app/components/ui/badge";
import { AlertTriangle, CheckCircle2, XCircle, Shield, Info } from "lucide-react";
import { InsightBlock } from "@/app/components/insight-block";

interface Risk {
  id: string;
  name: string;
  impact: number; // 1-3 (Minor to Critical)
  probability: number; // 1-3 (Low to High)
  vendor: string;
}

const risks: Risk[] = [
  { id: "1", name: "GDPR Gap", impact: 3, probability: 1, vendor: "B" },
  { id: "2", name: "Data Residency", impact: 3, probability: 1, vendor: "A" },
  { id: "3", name: "SOC2 Delay", impact: 2, probability: 1, vendor: "B" },
  { id: "4", name: "API Limits", impact: 1, probability: 2, vendor: "C" },
  { id: "5", name: "Migration", impact: 2, probability: 2, vendor: "A" },
];

const complianceFlags = [
  { name: "SOC2 Type II", vendorA: true, vendorB: false, vendorC: true },
  { name: "ISO 27001", vendorA: true, vendorB: true, vendorC: true },
  { name: "GDPR Ready", vendorA: true, vendorB: false, vendorC: true },
  { name: "HIPAA Compliant", vendorA: true, vendorB: true, vendorC: false },
];

export function RiskAssessment() {
  const getZoneColor = (impact: number, probability: number) => {
    const score = impact + probability;
    if (score <= 3) return "bg-green-100 border-green-300";
    if (score <= 4) return "bg-amber-100 border-amber-300";
    return "bg-red-100 border-red-300";
  };

  return (
    <section className="mb-20">
      <h2 
        className="text-5xl text-[#1e3a8a] mb-8" 
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        Risk Exposure
      </h2>

      <InsightBlock variant="default">
        <strong>Risk Mitigation:</strong> The primary risk for Vendor A is <strong>Data Residency</strong> (High Impact, Low Probability). 
        Vendor A has committed to a dedicated EU server node by Q2 2026, effectively mitigating this concern.
      </InsightBlock>

      <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-10">
          {/* Risk Matrix */}
          <div>
            <h3 className="text-2xl text-gray-800 mb-6">Traditional Risk Matrix</h3>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-200">
              <div className="flex gap-4">
                <div className="w-24 flex items-center justify-center">
                  <div className="transform -rotate-90 whitespace-nowrap text-sm text-gray-600 tracking-wide font-semibold">
                    Impact Severity →
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col gap-2 mb-2">
                    {[
                      { impact: 3, label: "Critical" },
                      { impact: 2, label: "Moderate" },
                      { impact: 1, label: "Minor" }
                    ].map(({ impact, label }) => (
                      <div key={impact} className="flex items-center gap-2">
                        <div className="w-20 text-sm text-gray-700 text-right font-semibold">{label}</div>
                        <div className="grid grid-cols-3 gap-2 flex-1">
                          {[1, 2, 3].map((probability) => {
                            const cellRisks = risks.filter(
                              (r) => r.impact === impact && r.probability === probability
                            );
                            return (
                              <div
                                key={probability}
                                className={`${getZoneColor(impact, probability)} rounded-lg p-4 h-24 relative border-2`}
                              >
                                {cellRisks.map((risk, idx) => (
                                  <div
                                    key={risk.id}
                                    className={`absolute left-2 bg-white rounded-lg px-2 py-1 text-xs border-2 shadow-md ${
                                      risk.name === "Data Residency" 
                                        ? "border-red-500 font-semibold" 
                                        : "border-gray-400"
                                    }`}
                                    style={{ top: `${8 + idx * 32}px` }}
                                  >
                                    {risk.name}
                                    {risk.name === "Data Residency" && (
                                      <div className="text-red-600 text-[10px]">({risk.vendor})</div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 mt-4">
                    <div className="w-20"></div>
                    <div className="grid grid-cols-3 gap-2 flex-1 text-center text-sm text-gray-700 font-semibold">
                      <div>Low</div>
                      <div>Medium</div>
                      <div>High</div>
                    </div>
                  </div>
                  <div className="text-center text-sm text-gray-600 mt-2 tracking-wide font-semibold">
                    Probability of Risk →
                  </div>
                </div>
              </div>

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
                  <li><strong>What it shows:</strong> Maps risks by business impact vs. probability. High-impact/low-probability risks (top-left) are "Black Swans" to watch.</li>
                  <li><strong>The Problem:</strong> Vendor A shows a "Data Residency" risk in the Critical zone (Impact 3). Vendor B shows a "GDPR Gap" which is an immediate showstopper.</li>
                  <li><strong>How to fix:</strong> Vendor A's risk is being actively fixed (see Mitigation Note below). Vendor B's risk is structural and cannot be fixed without a major platform overhaul.</li>
                </ul>
              </div>
          </div>

          {/* Compliance Flags */}
          <div>
            <h3 className="text-2xl text-gray-800 mb-6">Compliance Checklist</h3>
            <div className="space-y-4">
              {complianceFlags.map((flag) => (
                <div key={flag.name} className="border-2 border-gray-200 rounded-xl p-5 bg-gray-50/50">
                  <div className="text-lg mb-4 text-gray-900 font-semibold">{flag.name}</div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3 bg-white rounded-lg border border-gray-200">
                      {flag.vendorA ? (
                        <CheckCircle2 className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      ) : (
                        <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                      )}
                      <div className="text-xs text-gray-600 font-semibold">Vendor A</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg border border-gray-200">
                      {flag.vendorB ? (
                        <CheckCircle2 className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      ) : (
                        <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                      )}
                      <div className="text-xs text-gray-600 font-semibold">Vendor B</div>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg border border-gray-200">
                      {flag.vendorC ? (
                        <CheckCircle2 className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      ) : (
                        <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                      )}
                      <div className="text-xs text-gray-600 font-semibold">Vendor C</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ADDED: Explanation Block for Compliance Flags */}
             <div className="mt-6 p-5 bg-slate-50 border border-slate-200 rounded-xl text-sm shadow-sm">
                <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-3 text-base">
                  <Info className="w-5 h-5 text-blue-600" /> Compliance Status Analysis
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-slate-700">
                  <li><strong>What it shows:</strong> Pass/Fail verification against our 4 non-negotiable regulatory standards.</li>
                  <li><strong>The Problem:</strong> Vendor B is non-compliant with SOC2 Type II and GDPR. This exposes the organization to legal liability and fines up to 4% of global turnover.</li>
                  <li><strong>How to fix:</strong> Vendor B is effectively disqualified. Focus due diligence on Vendor A (fully compliant) vs Vendor C (Compliant except HIPAA, which may be acceptable depending on data scope).</li>
                </ul>
              </div>
          </div>
        </div>

        {/* Mitigation Note */}
        <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-r-xl">
          <div className="flex items-center gap-3 mb-3">
            <Shield className="w-6 h-6 text-blue-600" />
            <div className="text-blue-900 text-lg font-semibold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Mitigation Strategy: Data Residency
            </div>
          </div>
          <p className="text-sm text-blue-800 leading-relaxed">
            Vendor A has contractually committed to deploying a dedicated EU server node by Q2 2026, 
            ensuring full compliance with regional data residency requirements. This eliminates the primary compliance concern.
          </p>
        </div>
      </div>
    </section>
  );
}
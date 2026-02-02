import { Button } from "@/app/components/ui/button";
import { Sparkles, DollarSign, Zap, Scale } from "lucide-react";
import { useState } from "react";
import { InsightBlock } from "@/app/components/insight-block";

export function StrategicTradeoffs() {
  const [scenario, setScenario] = useState<"cost" | "innovation">("innovation");

  return (
    <section className="mb-20">
      <h2 
        className="text-5xl text-[#1e3a8a] mb-8" 
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        The Decision Trade-Off
      </h2>

      <div className="flex items-center justify-between mb-8">
        <InsightBlock variant="default">
          <strong>Strategic Recommendation:</strong> Our analysis prioritizes <strong>long-term innovation capability</strong> over 
          short-term cost savings. Vendor A's AI-powered analytics are projected to generate $120k in operational 
          efficiencies, offsetting the higher upfront investment.
        </InsightBlock>
      </div>

      <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-10">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <Scale className="w-8 h-8 text-[#1e3a8a]" />
            <h3 className="text-2xl text-gray-800">Balance of Priorities</h3>
          </div>
          <div className="flex gap-3">
            <Button
              variant={scenario === "cost" ? "default" : "outline"}
              onClick={() => setScenario("cost")}
              className={scenario === "cost" ? "bg-[#0A1628] hover:bg-[#1e3a8a]" : ""}
              size="lg"
            >
              <DollarSign className="w-5 h-5 mr-2" />
              View: Cost Optimized
            </Button>
            <Button
              variant={scenario === "innovation" ? "default" : "outline"}
              onClick={() => setScenario("innovation")}
              className={scenario === "innovation" ? "bg-[#0A1628] hover:bg-[#1e3a8a]" : ""}
              size="lg"
            >
              <Zap className="w-5 h-5 mr-2" />
              View: Innovation Focused
            </Button>
          </div>
        </div>

        {scenario === "innovation" ? (
          <div>
            {/* Balance Scale Visual */}
            <div className="mb-12 py-12 bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl">
              <div className="flex items-center justify-center gap-12">
                {/* Left Side - Winner */}
                <div className="flex-1 max-w-md">
                  <div className="bg-white rounded-xl p-8 border-4 border-teal-500 shadow-xl transform hover:scale-105 transition-transform">
                    <div className="text-center mb-6">
                      <div className="text-6xl mb-4">🏆</div>
                      <div className="text-3xl mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                        Vendor A (Winner)
                      </div>
                      <div className="text-teal-700 font-semibold text-lg">High Innovation, Medium Cost</div>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-2">
                        <span className="text-green-600 text-lg mt-0.5">✓</span>
                        <span>AI-powered analytics & predictive models</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-green-600 text-lg mt-0.5">✓</span>
                        <span>Native integrations (saves $25k)</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-green-600 text-lg mt-0.5">✓</span>
                        <span>Future-proof architecture</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-green-600 text-lg mt-0.5">✓</span>
                        <span>Best-in-class mobile experience</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="text-sm text-gray-600 mb-1">3-Year TCO</div>
                      <div className="text-4xl text-teal-900" style={{ fontFamily: 'Playfair Display, serif' }}>
                        $450k
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scale Icon */}
                <div className="text-6xl text-gray-400">⚖️</div>

                {/* Right Side - Alternative */}
                <div className="flex-1 max-w-md">
                  <div className="bg-white rounded-xl p-8 border-2 border-gray-300 shadow-lg opacity-75">
                    <div className="text-center mb-6">
                      <div className="text-6xl mb-4">🥈</div>
                      <div className="text-3xl mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                        Vendor B (Runner-Up)
                      </div>
                      <div className="text-amber-700 font-semibold text-lg">Low Cost, Low Innovation</div>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-2">
                        <span className="text-amber-600 text-lg mt-0.5">⚠</span>
                        <span>Limited AI/analytics capabilities</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-amber-600 text-lg mt-0.5">⚠</span>
                        <span>Requires custom integrations</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-red-600 text-lg mt-0.5">✕</span>
                        <span>Missing compliance certifications</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-red-600 text-lg mt-0.5">✕</span>
                        <span>Weak mobile experience</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="text-sm text-gray-600 mb-1">3-Year TCO</div>
                      <div className="text-4xl text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>
                        $420k
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Verdict */}
            <div className="p-8 bg-gradient-to-r from-purple-50 to-indigo-50 border-l-4 border-purple-500 rounded-r-xl">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full p-3 shadow-lg">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-purple-900 mb-2 text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>
                    AI Cognitive Engine Verdict
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    Based on your strategic priorities emphasizing <strong>innovation and long-term value</strong>, 
                    Vendor A provides superior fit. The $30k price difference is offset by native integrations ($25k savings), 
                    lower support costs ($18k over 3 years), and projected AI-driven efficiencies ($120k value).
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="p-12 bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 rounded-r-xl text-center">
              <DollarSign className="w-20 h-20 text-amber-600 mx-auto mb-6" />
              <div className="text-4xl mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Cost-Optimized View: Vendor B
              </div>
              <p className="text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed text-lg">
                If prioritizing <strong>lowest 3-year TCO</strong>, Vendor B offers $30k in initial savings. 
                However, this comes at the cost of: missing compliance certifications ($50k remediation), 
                limited analytics capabilities, and custom integration requirements.
              </p>
              <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto">
                <div className="p-6 bg-white rounded-xl border-2 border-amber-300 shadow-sm">
                  <div className="text-5xl text-green-600 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    $30k
                  </div>
                  <div className="text-sm text-gray-600 uppercase tracking-wider">Initial Savings</div>
                </div>
                <div className="p-6 bg-white rounded-xl border-2 border-red-300 shadow-sm">
                  <div className="text-5xl text-red-600 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    +$75k
                  </div>
                  <div className="text-sm text-gray-600 uppercase tracking-wider">Hidden Costs</div>
                </div>
                <div className="p-6 bg-white rounded-xl border-2 border-amber-300 shadow-sm">
                  <div className="text-5xl text-amber-600 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    -30%
                  </div>
                  <div className="text-sm text-gray-600 uppercase tracking-wider">Analytics Capability</div>
                </div>
              </div>
              <div className="mt-8 text-amber-900 font-semibold">
                ⚠ Net result: Higher total cost with reduced capabilities
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

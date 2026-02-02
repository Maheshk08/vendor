import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Sparkles, TrendingUp, TrendingDown, DollarSign, Zap } from "lucide-react";
import { useState } from "react";
import { SectionHeader } from "@/app/components/section-header";

export function TradeoffAnalysis() {
  const [scenario, setScenario] = useState<"cost" | "innovation">("innovation");

  const vendorAPros = [
    "Superior AI-powered analytics and predictive models",
    "98% capability match across all functional areas",
    "Native integrations with entire tech stack",
    "Lowest long-term maintenance costs",
    "Best-in-class mobile experience",
  ];

  const vendorACons = [
    "7% higher implementation cost vs. Vendor B",
    "Requires 2-week additional training program",
    "Steeper learning curve for admin users",
  ];

  const vendorBPros = [
    "Lowest initial implementation cost ($420k)",
    "Strong payroll and compliance features",
    "Established vendor relationship",
    "Faster time-to-go-live (6 weeks earlier)",
  ];

  const vendorBCons = [
    "Weak mobile experience (75% score)",
    "Missing SOC2 Type II and GDPR certifications",
    "Limited AI/analytics capabilities",
    "Higher long-term support costs",
    "Custom API development required for Slack",
  ];

  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <SectionHeader 
          title="AI Trade-Off Analysis" 
          subtitle="Cognitive Engine decision matrix"
        />
        <div className="flex gap-3">
          <Button
            variant={scenario === "cost" ? "default" : "outline"}
            onClick={() => setScenario("cost")}
            className={scenario === "cost" ? "bg-[#0A1628] hover:bg-[#1e3a8a]" : ""}
            size="lg"
          >
            <DollarSign className="w-5 h-5 mr-2" />
            Optimize for Cost
          </Button>
          <Button
            variant={scenario === "innovation" ? "default" : "outline"}
            onClick={() => setScenario("innovation")}
            className={scenario === "innovation" ? "bg-[#0A1628] hover:bg-[#1e3a8a]" : ""}
            size="lg"
          >
            <Zap className="w-5 h-5 mr-2" />
            Optimize for Innovation
          </Button>
        </div>
      </div>

      {scenario === "innovation" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Vendor A Card */}
          <div className="border-4 border-teal-400 rounded-xl p-8 bg-gradient-to-br from-teal-50/50 to-cyan-50/50">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-3xl mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Vendor A (Workday)
                </div>
                <Badge className="bg-teal-600 text-white border-0 px-4 py-1">
                  Recommended Choice
                </Badge>
              </div>
              <div className="text-6xl">🏆</div>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-green-600" />
                <div className="text-xl">Strengths</div>
              </div>
              <ul className="space-y-3">
                {vendorAPros.map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-green-600 mt-1 text-lg">✓</span>
                    <span className="text-gray-700">{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <TrendingDown className="w-6 h-6 text-amber-600" />
                <div className="text-xl">Trade-offs</div>
              </div>
              <ul className="space-y-3">
                {vendorACons.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-amber-600 mt-1 text-lg">⚠</span>
                    <span className="text-gray-700">{con}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 p-5 bg-white rounded-lg border-2 border-teal-300">
              <div className="text-sm text-gray-600 mb-1 uppercase tracking-wider">3-Year TCO</div>
              <div className="text-4xl text-teal-900" style={{ fontFamily: 'Playfair Display, serif' }}>
                $450,000
              </div>
            </div>
          </div>

          {/* Vendor B Card */}
          <div className="border-2 border-gray-300 rounded-xl p-8 bg-gray-50/50">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-3xl mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Vendor B (SAP)
                </div>
                <Badge variant="outline" className="border-gray-400 px-4 py-1">
                  Alternative Option
                </Badge>
              </div>
              <div className="text-6xl">🥈</div>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-green-600" />
                <div className="text-xl">Strengths</div>
              </div>
              <ul className="space-y-3">
                {vendorBPros.map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-green-600 mt-1 text-lg">✓</span>
                    <span className="text-gray-700">{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <TrendingDown className="w-6 h-6 text-red-600" />
                <div className="text-xl">Concerns</div>
              </div>
              <ul className="space-y-3">
                {vendorBCons.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-red-600 mt-1 text-lg">✕</span>
                    <span className="text-gray-700">{con}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 p-5 bg-white rounded-lg border-2 border-gray-300">
              <div className="text-sm text-gray-600 mb-1 uppercase tracking-wider">3-Year TCO</div>
              <div className="text-4xl text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>
                $420,000
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-12 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-r-xl text-center mb-12">
          <DollarSign className="w-20 h-20 text-green-600 mx-auto mb-6" />
          <div className="text-4xl mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Cost-Optimized Recommendation: Vendor B
          </div>
          <p className="text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed text-lg">
            When optimizing purely for cost, <strong>Vendor B (SAP)</strong> provides the lowest 3-year TCO at $420k. 
            However, you sacrifice 20% in analytics capabilities and face compliance gaps that may require additional investment.
          </p>
          <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="p-6 bg-white rounded-lg border-2 border-green-300 shadow-sm">
              <div className="text-5xl text-green-600 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                $30k
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">Initial Savings</div>
            </div>
            <div className="p-6 bg-white rounded-lg border-2 border-red-300 shadow-sm">
              <div className="text-5xl text-red-600 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                +$50k
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">Compliance Costs</div>
            </div>
            <div className="p-6 bg-white rounded-lg border-2 border-amber-300 shadow-sm">
              <div className="text-5xl text-amber-600 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                -20%
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">Lost Analytics Value</div>
            </div>
          </div>
        </div>
      )}

      <div className="p-8 bg-gradient-to-r from-purple-50 to-indigo-50 border-l-4 border-purple-500 rounded-r-xl">
        <div className="flex items-start gap-4">
          <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full p-3 shadow-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="text-purple-900 mb-2 text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>
              AI Recommendation Summary
            </div>
            <p className="text-gray-700 leading-relaxed">
              {scenario === "innovation" ? (
                <>
                  Based on your requirements prioritizing <strong>innovation and long-term value</strong>, 
                  Vendor A provides superior strategic fit despite marginal higher upfront costs. 
                  The AI analytics capabilities alone are projected to generate $120k in operational efficiencies over 3 years.
                </>
              ) : (
                <>
                  While Vendor B offers lower initial costs, hidden expenses for compliance remediation 
                  and custom integrations may exceed the apparent savings. Consider the strategic value 
                  of Vendor A's native capabilities.
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-16"></div>
    </section>
  );
}

import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Sparkles, TrendingUp, TrendingDown, DollarSign, Zap } from "lucide-react";
import { useState } from "react";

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
    <Card className="bg-white p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl">AI Trade-Off Analysis (Cognitive Engine Output)</h2>
        </div>
        <div className="flex gap-2">
          <Button
            variant={scenario === "cost" ? "default" : "outline"}
            onClick={() => setScenario("cost")}
            className={scenario === "cost" ? "bg-[#0A1628]" : ""}
          >
            <DollarSign className="w-4 h-4 mr-2" />
            Optimize for Cost
          </Button>
          <Button
            variant={scenario === "innovation" ? "default" : "outline"}
            onClick={() => setScenario("innovation")}
            className={scenario === "innovation" ? "bg-[#0A1628]" : ""}
          >
            <Zap className="w-4 h-4 mr-2" />
            Optimize for Innovation
          </Button>
        </div>
      </div>

      {scenario === "innovation" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Vendor A Card */}
          <div className="border-2 border-blue-400 rounded-lg p-6 bg-gradient-to-br from-blue-50 to-teal-50">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-2xl mb-1">Vendor A (Workday)</div>
                <Badge className="bg-blue-600 text-white">Recommended Choice</Badge>
              </div>
              <div className="text-4xl">🏆</div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <div className="text-lg">Strengths</div>
              </div>
              <ul className="space-y-2">
                {vendorAPros.map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span className="text-gray-700">{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="w-5 h-5 text-amber-600" />
                <div className="text-lg">Trade-offs</div>
              </div>
              <ul className="space-y-2">
                {vendorACons.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <span className="text-amber-600 mt-0.5">⚠</span>
                    <span className="text-gray-700">{con}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 p-3 bg-white rounded border border-blue-300">
              <div className="text-sm text-gray-600 mb-1">3-Year TCO</div>
              <div className="text-2xl text-blue-900">$450,000</div>
            </div>
          </div>

          {/* Vendor B Card */}
          <div className="border-2 border-gray-300 rounded-lg p-6 bg-gray-50">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-2xl mb-1">Vendor B (SAP)</div>
                <Badge variant="outline">Alternative Option</Badge>
              </div>
              <div className="text-4xl">🥈</div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <div className="text-lg">Strengths</div>
              </div>
              <ul className="space-y-2">
                {vendorBPros.map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span className="text-gray-700">{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="w-5 h-5 text-red-600" />
                <div className="text-lg">Concerns</div>
              </div>
              <ul className="space-y-2">
                {vendorBCons.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <span className="text-red-600 mt-0.5">✕</span>
                    <span className="text-gray-700">{con}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 p-3 bg-white rounded border border-gray-300">
              <div className="text-sm text-gray-600 mb-1">3-Year TCO</div>
              <div className="text-2xl text-gray-900">$420,000</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-8 bg-green-50 border-2 border-green-300 rounded-lg text-center">
          <DollarSign className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <div className="text-2xl mb-4">Cost-Optimized Recommendation: Vendor B</div>
          <p className="text-gray-700 mb-6">
            When optimizing purely for cost, <strong>Vendor B (SAP)</strong> provides the lowest 3-year TCO at $420k. 
            However, you sacrifice 20% in analytics capabilities and face compliance gaps that may require additional investment.
          </p>
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="p-4 bg-white rounded-lg border border-green-300">
              <div className="text-3xl text-green-600 mb-1">$30k</div>
              <div className="text-sm text-gray-600">Initial Savings</div>
            </div>
            <div className="p-4 bg-white rounded-lg border border-red-300">
              <div className="text-3xl text-red-600 mb-1">+$50k</div>
              <div className="text-sm text-gray-600">Compliance Costs</div>
            </div>
            <div className="p-4 bg-white rounded-lg border border-amber-300">
              <div className="text-3xl text-amber-600 mb-1">-20%</div>
              <div className="text-sm text-gray-600">Lost Analytics Value</div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-purple-50 border-2 border-purple-300 rounded-lg">
        <div className="flex items-start gap-3">
          <div className="bg-purple-600 rounded-full p-2">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-purple-900 mb-1">AI Recommendation Summary</div>
            <p className="text-sm text-gray-700">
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
    </Card>
  );
}

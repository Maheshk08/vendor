import { Button } from "@/app/components/ui/button";
import { CheckCircle2, Download, FileText, Handshake, ArrowRightLeft } from "lucide-react";
import { SectionHeader } from "@/app/components/section-header";

const steps = [
  { id: 1, name: "Shortlist Complete", status: "complete" },
  { id: 2, name: "Download Comparison Matrix", status: "active" },
  { id: 3, name: "Initiate POC", status: "upcoming" },
  { id: 4, name: "Commercial Negotiation", status: "upcoming" },
];

export function FinalRecommendation() {
  return (
    <section>
      <SectionHeader 
        title="Final Recommendation & Next Steps" 
        subtitle="Your action roadmap"
      />

      {/* Timeline Stepper */}
      <div className="mb-16">
        <h3 className="text-2xl text-gray-800 mb-8">Action Timeline</h3>
        <div className="flex items-center justify-between relative px-8">
          {/* Progress line */}
          <div className="absolute top-8 left-0 right-0 h-1 bg-gray-200 -z-10 mx-8">
            <div className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all" style={{ width: "25%" }}></div>
          </div>

          {steps.map((step) => (
            <div key={step.id} className="flex flex-col items-center flex-1">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 border-4 shadow-lg ${
                  step.status === "complete"
                    ? "bg-gradient-to-br from-teal-500 to-cyan-500 border-teal-600 text-white"
                    : step.status === "active"
                    ? "bg-white border-teal-500 text-teal-600"
                    : "bg-white border-gray-300 text-gray-400"
                }`}
              >
                {step.status === "complete" ? (
                  <CheckCircle2 className="w-8 h-8" />
                ) : (
                  <span className="text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>{step.id}</span>
                )}
              </div>
              <div
                className={`text-center ${
                  step.status === "active" ? "text-gray-900" : "text-gray-600"
                }`}
              >
                {step.name}
              </div>
              {step.status === "active" && (
                <div className="mt-2 px-3 py-1 bg-teal-100 text-teal-800 text-xs rounded-full">
                  Current Step
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <Button className="bg-[#0A1628] hover:bg-[#1e3a8a] text-white h-auto py-6 text-lg">
          <FileText className="w-6 h-6 mr-3" />
          <div className="text-left">
            <div className="text-xl mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
              Generate Negotiation Brief
            </div>
            <div className="text-xs text-gray-300 font-normal">
              AI-powered pricing analysis
            </div>
          </div>
        </Button>

        <Button variant="outline" className="h-auto py-6 border-2 text-lg hover:bg-gray-50">
          <Download className="w-6 h-6 mr-3" />
          <div className="text-left">
            <div className="text-xl mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
              Export Full Report
            </div>
            <div className="text-xs text-gray-500 font-normal">
              PDF with all visualizations
            </div>
          </div>
        </Button>

        {/* New Decision Support Button */}
        <Button variant="outline" className="h-auto py-6 border-2 text-lg hover:bg-gray-50 text-slate-700">
          <ArrowRightLeft className="w-6 h-6 mr-3 text-slate-500" />
          <div className="text-left">
            <div className="text-xl mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
              Compare Detailed Specs
            </div>
            <div className="text-xs text-gray-500 font-normal">
              Side-by-side feature review
            </div>
          </div>
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-300 rounded-xl p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full p-3 shadow-lg">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <div className="text-xl">Recommended Vendor</div>
          </div>
          <div className="text-5xl mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Vendor A
          </div>
          <div className="text-sm text-gray-700 mb-3">Workday HCM Suite</div>
          <div className="text-sm text-teal-900">
            Best strategic fit for long-term growth
          </div>
        </div>

        <div className="bg-gray-50 border-2 border-gray-300 rounded-xl p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gray-600 rounded-full p-3 shadow-lg">
              <Handshake className="w-6 h-6 text-white" />
            </div>
            <div className="text-xl">Negotiation Target</div>
          </div>
          <div className="text-5xl mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            $430k
          </div>
          <div className="text-sm text-gray-700 mb-3">Target 3-Year TCO</div>
          <div className="text-sm text-gray-700">
            4.4% discount opportunity identified
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-full p-3 shadow-lg">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <div className="text-xl">Implementation</div>
          </div>
          <div className="text-5xl mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            16 Weeks
          </div>
          <div className="text-sm text-gray-700 mb-3">Estimated Go-Live</div>
          <div className="text-sm text-green-900">
            Q3 2026 target achievable
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="p-8 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
        <p className="text-gray-700 leading-relaxed">
          <strong>Next Action:</strong> Schedule vendor demos with Workday for weeks of Feb 3-14, 2026. 
          Prepare POC success criteria document focusing on Analytics and Integration capabilities. 
          Engage procurement team for contract negotiation support.
        </p>
      </div>
    </section>
  );
}
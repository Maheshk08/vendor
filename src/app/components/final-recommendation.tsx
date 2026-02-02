import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { CheckCircle2, Download, FileText, Handshake } from "lucide-react";

const steps = [
  { id: 1, name: "Shortlist Complete", status: "complete" },
  { id: 2, name: "Download Comparison Matrix", status: "active" },
  { id: 3, name: "Initiate POC", status: "upcoming" },
  { id: 4, name: "Commercial Negotiation", status: "upcoming" },
];

export function FinalRecommendation() {
  return (
    <Card className="bg-white p-8">
      <h2 className="text-2xl mb-6">Final Recommendation & Next Steps</h2>

      {/* Timeline Stepper */}
      <div className="mb-8">
        <div className="flex items-center justify-between relative">
          {/* Progress line */}
          <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 -z-10">
            <div className="h-full bg-blue-600 transition-all" style={{ width: "25%" }}></div>
          </div>

          {steps.map((step, idx) => (
            <div key={step.id} className="flex flex-col items-center flex-1">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 border-2 ${
                  step.status === "complete"
                    ? "bg-blue-600 border-blue-600 text-white"
                    : step.status === "active"
                    ? "bg-white border-blue-600 text-blue-600"
                    : "bg-white border-gray-300 text-gray-400"
                }`}
              >
                {step.status === "complete" ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  <span>{step.id}</span>
                )}
              </div>
              <div
                className={`text-sm text-center ${
                  step.status === "active" ? "text-blue-900" : "text-gray-600"
                }`}
              >
                {step.name}
              </div>
              {step.status === "active" && (
                <div className="mt-1 px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded">
                  Current
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <Button className="bg-[#0A1628] hover:bg-[#1E3A5F] text-white h-auto py-4">
          <FileText className="w-5 h-5 mr-3" />
          <div className="text-left">
            <div className="text-lg">Generate Negotiation Brief</div>
            <div className="text-xs text-gray-300 mt-0.5">
              AI-powered pricing analysis & talking points
            </div>
          </div>
        </Button>

        <Button variant="outline" className="h-auto py-4 border-2">
          <Download className="w-5 h-5 mr-3" />
          <div className="text-left">
            <div className="text-lg">Export Full Report</div>
            <div className="text-xs text-gray-500 mt-0.5">
              PDF with all visualizations and data
            </div>
          </div>
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-teal-50 border-2 border-blue-300 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-blue-600 rounded-full p-2">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div className="text-lg">Recommended Vendor</div>
          </div>
          <div className="text-3xl mb-2">Vendor A</div>
          <div className="text-sm text-gray-700">Workday HCM Suite</div>
          <div className="mt-3 text-sm text-blue-900">
            Best strategic fit for long-term growth
          </div>
        </div>

        <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-gray-600 rounded-full p-2">
              <Handshake className="w-5 h-5 text-white" />
            </div>
            <div className="text-lg">Negotiation Target</div>
          </div>
          <div className="text-3xl mb-2">$430k</div>
          <div className="text-sm text-gray-700">Target 3-Year TCO</div>
          <div className="mt-3 text-sm text-gray-700">
            4.4% discount opportunity identified
          </div>
        </div>

        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="bg-green-600 rounded-full p-2">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div className="text-lg">Implementation</div>
          </div>
          <div className="text-3xl mb-2">16 Weeks</div>
          <div className="text-sm text-gray-700">Estimated Go-Live</div>
          <div className="mt-3 text-sm text-green-900">
            Q3 2026 target achievable
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-gray-700">
          <strong>Next Action:</strong> Schedule vendor demos with Workday for weeks of Feb 3-14, 2026. 
          Prepare POC success criteria document focusing on Analytics and Integration capabilities. 
          Engage procurement team for contract negotiation support.
        </p>
      </div>
    </Card>
  );
}

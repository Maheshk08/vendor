import { Badge } from "@/app/components/ui/badge";
import { ChevronRight } from "lucide-react";

export function DashboardHeader() {
  return (
    <div className="bg-white border-b border-gray-200 px-8 py-5 sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <span>Vendor Fit Evaluation</span>
          <ChevronRight className="w-4 h-4" />
          <span>RFP #2026-Q1</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl text-gray-900">HRMS Transformation RFP 2026</h1>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="bg-gray-50 border-gray-300 px-4 py-1.5">
              Budget: $500k
            </Badge>
            <Badge variant="outline" className="bg-gray-50 border-gray-300 px-4 py-1.5">
              Timeline: Q3 2026
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}

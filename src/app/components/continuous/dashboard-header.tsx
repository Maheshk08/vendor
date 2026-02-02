import { Badge } from "@/app/components/ui/badge";

export function DashboardHeader() {
  return (
    <div className="bg-[#0A1628] border-b border-gray-700 px-8 py-5 sticky top-0 z-50 shadow-lg">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-white text-xl mb-1">HRMS Transformation RFP 2026</h1>
          <p className="text-gray-400 text-sm">Vendor Fit Cognitive Engine™ | Evaluation ID: VFE-2026-001</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="bg-[#1E3A5F] text-blue-300 border-blue-400 px-4 py-1.5">
            Budget Cap: $500k
          </Badge>
          <Badge variant="outline" className="bg-[#1E3A5F] text-blue-300 border-blue-400 px-4 py-1.5">
            Users: 2,500
          </Badge>
          <Badge variant="outline" className="bg-[#1E3A5F] text-blue-300 border-blue-400 px-4 py-1.5">
            Timeline: Q3 2026
          </Badge>
        </div>
      </div>
    </div>
  );
}

import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Users, Globe, Zap, Layers, Wallet } from "lucide-react";

// Based on "Types of HCM Vendors" - Decision Dimensions
const decisionContext = {
  profile: {
    size: "1,000-5,000 Emp", //
    geo: "Multi-country (2-5)", //
    maturity: "Data-driven HR", //
  },
  preferences: {
    tech: "Unified HCM Suite", //
    budget: "Balanced ROI", //
  },
  topDrivers: [
    "Streamline HR processes", //
    "Enable data-driven decision making", //
    "Support business growth/scalability" //
  ]
};

export function DecisionContext() {
  return (
    <div className="mb-8">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
        Evaluation Context (Input Parameters)
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Client Profile Card */}
        <Card className="p-4 bg-slate-50 border-slate-200 lg:col-span-3 flex flex-wrap gap-6 items-center">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-white rounded border border-slate-200">
              <Users className="w-4 h-4 text-slate-500" />
            </div>
            <div>
              <div className="text-[10px] uppercase text-slate-500 font-bold">Org Size</div>
              <div className="text-sm font-semibold text-slate-800">{decisionContext.profile.size}</div>
            </div>
          </div>
          
          <div className="w-px h-8 bg-slate-300 hidden sm:block"></div>

          <div className="flex items-center gap-2">
            <div className="p-2 bg-white rounded border border-slate-200">
              <Globe className="w-4 h-4 text-slate-500" />
            </div>
            <div>
              <div className="text-[10px] uppercase text-slate-500 font-bold">Geography</div>
              <div className="text-sm font-semibold text-slate-800">{decisionContext.profile.geo}</div>
            </div>
          </div>

          <div className="w-px h-8 bg-slate-300 hidden sm:block"></div>

          <div className="flex items-center gap-2">
            <div className="p-2 bg-white rounded border border-slate-200">
              <Zap className="w-4 h-4 text-slate-500" />
            </div>
            <div>
              <div className="text-[10px] uppercase text-slate-500 font-bold">Maturity</div>
              <div className="text-sm font-semibold text-slate-800">{decisionContext.profile.maturity}</div>
            </div>
          </div>

           <div className="w-px h-8 bg-slate-300 hidden sm:block"></div>

          <div className="flex items-center gap-2">
            <div className="p-2 bg-white rounded border border-slate-200">
              <Layers className="w-4 h-4 text-slate-500" />
            </div>
            <div>
              <div className="text-[10px] uppercase text-slate-500 font-bold">Tech Pref</div>
              <div className="text-sm font-semibold text-slate-800">{decisionContext.preferences.tech}</div>
            </div>
          </div>
        </Card>

        {/* Priority Card */}
        <Card className="p-4 bg-blue-50 border-blue-100 flex flex-col justify-center">
            <div className="text-[10px] uppercase text-blue-500 font-bold mb-2">Primary Goal</div>
            <div className="flex flex-wrap gap-2">
              {decisionContext.topDrivers.slice(0, 2).map((driver, i) => (
                <Badge key={i} variant="secondary" className="bg-white/80 text-blue-800 border-blue-200 text-[10px]">
                  {driver}
                </Badge>
              ))}
            </div>
        </Card>
      </div>
    </div>
  );
}
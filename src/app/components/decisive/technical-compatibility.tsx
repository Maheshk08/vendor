import { CheckCircle2, Wrench, Plug, Cloud, Activity, Cpu } from "lucide-react";
import { InsightBlock } from "@/app/components/insight-block";

interface Integration {
  name: string;
  vendorA: "native" | "api" | "none";
  vendorB: "native" | "api" | "none";
  vendorC: "native" | "api" | "none";
}

const integrations: Integration[] = [
  { name: "Slack", vendorA: "native", vendorB: "api", vendorC: "api" },
  { name: "Salesforce CRM", vendorA: "native", vendorB: "native", vendorC: "api" },
  { name: "SAP ERP", vendorA: "native", vendorB: "native", vendorC: "native" },
  { name: "Microsoft Teams", vendorA: "native", vendorB: "api", vendorC: "none" },
  { name: "Zoom", vendorA: "native", vendorB: "native", vendorC: "api" },
];

const techStackMetrics = [
  { metric: "Cloud Security Score", vendorA: 98, vendorB: 92, vendorC: 88, icon: Cloud },
  { metric: "API Maturity Level", vendorA: 95, vendorB: 85, vendorC: 78, icon: Cpu },
  { metric: "Uptime SLA", vendorA: 99.9, vendorB: 99.5, vendorC: 99.0, icon: Activity },
];

export function TechnicalCompatibility() {
  const getIntegrationIcon = (type: "native" | "api" | "none") => {
    if (type === "native") return <CheckCircle2 className="w-6 h-6 text-green-600" />;
    if (type === "api") return <Wrench className="w-6 h-6 text-amber-600" />;
    return <div className="w-6 h-6 text-red-600 flex items-center justify-center text-lg">✕</div>;
  };

  const getIntegrationText = (type: "native" | "api" | "none") => {
    if (type === "native") return { text: "Native", color: "text-green-700" };
    if (type === "api") return { text: "API Build", color: "text-amber-700" };
    return { text: "Not Supported", color: "text-red-700" };
  };

  const vendorANativeCount = integrations.filter(i => i.vendorA === "native").length;

  return (
    <section className="mb-20">
      <h2 
        className="text-5xl text-[#1e3a8a] mb-8" 
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        Ecosystem Fit
      </h2>

      <InsightBlock variant="info">
        <strong>Integration Advantage:</strong> Vendor A is the <strong>only candidate with a certified Native Connector</strong> for 
        our existing Salesforce CRM and Slack workspace. This eliminates $25k in custom API development costs and reduces 
        implementation time by 3 weeks.
      </InsightBlock>

      <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-10">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl text-gray-800">Integration Scorecard</h3>
          <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-300 rounded-lg">
            <Plug className="w-5 h-5 text-green-600" />
            <span className="text-green-900 font-semibold">
              Vendor A: {vendorANativeCount}/{integrations.length} Native Connectors
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {integrations.map((integration) => (
            <div key={integration.name} className="border-2 border-gray-200 rounded-xl p-6 bg-gray-50/30 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="text-xl text-gray-900 font-semibold">{integration.name}</div>
                {integration.vendorA === "native" && (
                  <div className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full font-semibold">
                    ✓ Vendor A Advantage
                  </div>
                )}
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className={`flex flex-col items-center gap-3 p-4 bg-white rounded-lg border-2 ${integration.vendorA === "native" ? "border-green-400" : "border-gray-200"}`}>
                  {getIntegrationIcon(integration.vendorA)}
                  <span className={`text-sm font-semibold ${getIntegrationText(integration.vendorA).color}`}>
                    {getIntegrationText(integration.vendorA).text}
                  </span>
                  <span className="text-xs text-gray-500">Vendor A</span>
                </div>
                <div className="flex flex-col items-center gap-3 p-4 bg-white rounded-lg border-2 border-gray-200">
                  {getIntegrationIcon(integration.vendorB)}
                  <span className={`text-sm font-semibold ${getIntegrationText(integration.vendorB).color}`}>
                    {getIntegrationText(integration.vendorB).text}
                  </span>
                  <span className="text-xs text-gray-500">Vendor B</span>
                </div>
                <div className="flex flex-col items-center gap-3 p-4 bg-white rounded-lg border-2 border-gray-200">
                  {getIntegrationIcon(integration.vendorC)}
                  <span className={`text-sm font-semibold ${getIntegrationText(integration.vendorC).color}`}>
                    {getIntegrationText(integration.vendorC).text}
                  </span>
                  <span className="text-xs text-gray-500">Vendor C</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-8 pt-6 border-t border-gray-300">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-700">Native Connector (No Dev Required)</span>
          </div>
          <div className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-amber-600" />
            <span className="text-sm text-gray-700">API Build Required (2-3 weeks)</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-10 mt-10">
        <h3 className="text-2xl text-gray-800 mb-8">Technical Stack Metrics</h3>
        <div className="space-y-4">
          {techStackMetrics.map((metric) => (
            <div key={metric.metric} className="border-2 border-gray-200 rounded-xl p-6 bg-gray-50/30 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="text-xl text-gray-900 font-semibold">{metric.metric}</div>
                {metric.vendorA > metric.vendorB && metric.vendorA > metric.vendorC && (
                  <div className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full font-semibold">
                    ✓ Vendor A Advantage
                  </div>
                )}
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className={`flex flex-col items-center gap-3 p-4 bg-white rounded-lg border-2 ${metric.vendorA > metric.vendorB && metric.vendorA > metric.vendorC ? "border-green-400" : "border-gray-200"}`}>
                  <metric.icon className="w-6 h-6 text-green-600" />
                  <span className={`text-sm font-semibold ${metric.vendorA > metric.vendorB && metric.vendorA > metric.vendorC ? "text-green-700" : "text-gray-700"}`}>
                    {metric.vendorA}%
                  </span>
                  <span className="text-xs text-gray-500">Vendor A</span>
                </div>
                <div className="flex flex-col items-center gap-3 p-4 bg-white rounded-lg border-2 border-gray-200">
                  <metric.icon className="w-6 h-6 text-amber-600" />
                  <span className={`text-sm font-semibold ${metric.vendorB > metric.vendorA && metric.vendorB > metric.vendorC ? "text-amber-700" : "text-gray-700"}`}>
                    {metric.vendorB}%
                  </span>
                  <span className="text-xs text-gray-500">Vendor B</span>
                </div>
                <div className="flex flex-col items-center gap-3 p-4 bg-white rounded-lg border-2 border-gray-200">
                  <metric.icon className="w-6 h-6 text-red-600" />
                  <span className={`text-sm font-semibold ${metric.vendorC > metric.vendorA && metric.vendorC > metric.vendorB ? "text-red-700" : "text-gray-700"}`}>
                    {metric.vendorC}%
                  </span>
                  <span className="text-xs text-gray-500">Vendor C</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
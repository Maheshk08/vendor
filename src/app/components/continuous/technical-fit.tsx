import { Badge } from "@/app/components/ui/badge";
import { CheckCircle2, Wrench, Cloud, Activity } from "lucide-react";
import { SectionHeader } from "@/app/components/section-header";

interface Integration {
  name: string;
  vendorA: "native" | "api" | "none";
  vendorB: "native" | "api" | "none";
  vendorC: "native" | "api" | "none";
}

const integrations: Integration[] = [
  { name: "Slack", vendorA: "native", vendorB: "api", vendorC: "api" },
  { name: "Salesforce", vendorA: "native", vendorB: "native", vendorC: "api" },
  { name: "SAP ERP", vendorA: "native", vendorB: "native", vendorC: "native" },
  { name: "Microsoft Teams", vendorA: "native", vendorB: "api", vendorC: "none" },
  { name: "Zoom", vendorA: "native", vendorB: "native", vendorC: "api" },
];

const techStackMetrics = [
  { metric: "Cloud Security Score", vendorA: 98, vendorB: 92, vendorC: 88 },
  { metric: "API Maturity Level", vendorA: 95, vendorB: 85, vendorC: 78 },
  { metric: "Uptime SLA", vendorA: 99.9, vendorB: 99.5, vendorC: 99.0 },
];

export function TechnicalFit() {
  const getIntegrationIcon = (type: "native" | "api" | "none") => {
    if (type === "native") return <CheckCircle2 className="w-6 h-6 text-green-600" />;
    if (type === "api") return <Wrench className="w-6 h-6 text-amber-600" />;
    return <div className="w-6 h-6 text-red-600 flex items-center justify-center">✕</div>;
  };

  const getIntegrationText = (type: "native" | "api" | "none") => {
    if (type === "native") return "Native";
    if (type === "api") return "API Build";
    return "None";
  };

  return (
    <section>
      <SectionHeader 
        title="Vendor Ecosystem & Technical Fit" 
        subtitle="Integration capabilities and tech stack compatibility"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-12">
        {/* Integration Scorecard */}
        <div>
          <h3 className="text-2xl text-gray-800 mb-6">Integration Scorecard</h3>
          <div className="space-y-4">
            {integrations.map((integration) => (
              <div key={integration.name} className="border border-gray-200 rounded-lg p-5 bg-gray-50/30">
                <div className="text-lg mb-4 text-gray-900">{integration.name}</div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="flex flex-col items-center gap-2 p-3 bg-white rounded">
                    {getIntegrationIcon(integration.vendorA)}
                    <span className="text-xs text-gray-600">{getIntegrationText(integration.vendorA)}</span>
                    <span className="text-xs text-gray-500">Vendor A</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-3 bg-white rounded">
                    {getIntegrationIcon(integration.vendorB)}
                    <span className="text-xs text-gray-600">{getIntegrationText(integration.vendorB)}</span>
                    <span className="text-xs text-gray-500">Vendor B</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-3 bg-white rounded">
                    {getIntegrationIcon(integration.vendorC)}
                    <span className="text-xs text-gray-600">{getIntegrationText(integration.vendorC)}</span>
                    <span className="text-xs text-gray-500">Vendor C</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span className="text-gray-700">Native Connector</span>
            </div>
            <div className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-amber-600" />
              <span className="text-gray-700">API Build Required</span>
            </div>
          </div>
        </div>

        {/* Tech Stack Match */}
        <div>
          <h3 className="text-2xl text-gray-800 mb-6">Tech Stack Match Metrics</h3>
          
          <div className="space-y-8">
            {techStackMetrics.map((metric) => (
              <div key={metric.metric}>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-lg text-gray-900">{metric.metric}</div>
                  {metric.metric === "Cloud Security Score" && <Cloud className="w-6 h-6 text-blue-600" />}
                  {metric.metric === "Uptime SLA" && <Activity className="w-6 h-6 text-green-600" />}
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-24 text-sm text-gray-600">Vendor A</div>
                    <div className="flex-1 bg-gray-200 rounded-full h-3.5">
                      <div
                        className="bg-gradient-to-r from-teal-500 to-cyan-500 h-3.5 rounded-full transition-all shadow-sm"
                        style={{ width: `${metric.vendorA}%` }}
                      ></div>
                    </div>
                    <div className="w-14 text-right text-gray-900">{metric.vendorA}%</div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-24 text-sm text-gray-600">Vendor B</div>
                    <div className="flex-1 bg-gray-200 rounded-full h-3.5">
                      <div
                        className="bg-gradient-to-r from-amber-500 to-yellow-500 h-3.5 rounded-full transition-all shadow-sm"
                        style={{ width: `${metric.vendorB}%` }}
                      ></div>
                    </div>
                    <div className="w-14 text-right text-gray-900">{metric.vendorB}%</div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-24 text-sm text-gray-600">Vendor C</div>
                    <div className="flex-1 bg-gray-200 rounded-full h-3.5">
                      <div
                        className="bg-gray-400 h-3.5 rounded-full transition-all"
                        style={{ width: `${metric.vendorC}%` }}
                      ></div>
                    </div>
                    <div className="w-14 text-right text-gray-900">{metric.vendorC}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
            <div className="flex items-center gap-3 mb-3">
              <Cloud className="w-6 h-6 text-blue-600" />
              <div className="text-blue-900 text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
                Infrastructure Compatibility
              </div>
            </div>
            <p className="text-sm text-blue-800 leading-relaxed">
              <strong>Vendor A:</strong> Native AWS support with auto-scaling, supports all required OAuth 2.0 flows, 
              REST API v3.0 with GraphQL support. Certified for enterprise-grade deployments.
            </p>
          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-16"></div>
    </section>
  );
}

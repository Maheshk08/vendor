import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { CheckCircle2, Wrench, Cloud, Activity } from "lucide-react";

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
    if (type === "native") return <CheckCircle2 className="w-5 h-5 text-green-600" />;
    if (type === "api") return <Wrench className="w-5 h-5 text-amber-600" />;
    return <div className="w-5 h-5 text-red-600">✕</div>;
  };

  const getIntegrationText = (type: "native" | "api" | "none") => {
    if (type === "native") return "Native";
    if (type === "api") return "API Build";
    return "None";
  };

  return (
    <Card className="bg-white p-8">
      <h2 className="text-2xl mb-6">Vendor Ecosystem & Technical Fit</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Integration Scorecard */}
        <div>
          <h3 className="text-lg mb-4">Integration Scorecard</h3>
          <div className="space-y-3">
            {integrations.map((integration) => (
              <div key={integration.name} className="border border-gray-200 rounded-lg p-4">
                <div className="text-lg mb-3">{integration.name}</div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="flex flex-col items-center gap-1 p-2 bg-gray-50 rounded">
                    {getIntegrationIcon(integration.vendorA)}
                    <span className="text-xs text-gray-600">{getIntegrationText(integration.vendorA)}</span>
                    <span className="text-xs text-gray-500">Vendor A</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2 bg-gray-50 rounded">
                    {getIntegrationIcon(integration.vendorB)}
                    <span className="text-xs text-gray-600">{getIntegrationText(integration.vendorB)}</span>
                    <span className="text-xs text-gray-500">Vendor B</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2 bg-gray-50 rounded">
                    {getIntegrationIcon(integration.vendorC)}
                    <span className="text-xs text-gray-600">{getIntegrationText(integration.vendorC)}</span>
                    <span className="text-xs text-gray-500">Vendor C</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span>Native Connector</span>
            </div>
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-amber-600" />
              <span>API Build Required</span>
            </div>
          </div>
        </div>

        {/* Tech Stack Match */}
        <div>
          <h3 className="text-lg mb-4">Tech Stack Match Metrics</h3>
          
          <div className="space-y-6">
            {techStackMetrics.map((metric) => (
              <div key={metric.metric}>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-lg">{metric.metric}</div>
                  {metric.metric === "Cloud Security Score" && <Cloud className="w-5 h-5 text-blue-600" />}
                  {metric.metric === "Uptime SLA" && <Activity className="w-5 h-5 text-green-600" />}
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-20 text-sm text-gray-600">Vendor A</div>
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-teal-600 h-3 rounded-full transition-all"
                        style={{ width: `${metric.vendorA}%` }}
                      ></div>
                    </div>
                    <div className="w-12 text-right">{metric.vendorA}%</div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="w-20 text-sm text-gray-600">Vendor B</div>
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gray-500 h-3 rounded-full transition-all"
                        style={{ width: `${metric.vendorB}%` }}
                      ></div>
                    </div>
                    <div className="w-12 text-right">{metric.vendorB}%</div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="w-20 text-sm text-gray-600">Vendor C</div>
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gray-400 h-3 rounded-full transition-all"
                        style={{ width: `${metric.vendorC}%` }}
                      ></div>
                    </div>
                    <div className="w-12 text-right">{metric.vendorC}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Cloud className="w-5 h-5 text-blue-600" />
              <div className="text-blue-900">Infrastructure Compatibility</div>
            </div>
            <p className="text-sm text-blue-800">
              <strong>Vendor A:</strong> Native AWS support with auto-scaling, supports all required OAuth 2.0 flows, 
              REST API v3.0 with GraphQL support. Certified for enterprise-grade deployments.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

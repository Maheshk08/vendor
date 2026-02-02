import React from 'react';
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { Card } from "@/app/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { ArrowLeft, CheckCircle2, XCircle, Shield, Database, Globe, Zap, FileText } from "lucide-react";

// Detailed Mock Data based on
const vendorDetails: Record<string, any> = {
  "Vendor A (Workday)": {
    name: "Workday HCM",
    tier: "Strategic Leader",
    description: "Cloud-native unified suite best suited for complex, multi-country organizations requiring deep analytics.",
    fitScore: 92,
    fitBreakdown: { "Core HR": 95, "Talent": 92, "Payroll": 88, "Analytics": 98 },
    strengths: [
      "Unified Data Model: No integration needed between modules.",
      "Global Compliance: Native support for 80+ countries.",
      "Object-Oriented Architecture: Highly configurable without code."
    ],
    weaknesses: [
      "Premium Pricing: Highest TCO in the cohort.",
      "Implementation Rigidity: Requires certified partners."
    ],
    rfpHighlights: [
      { q: "Data Migration Concern?", a: "Automated ETL tools provided for legacy migration.", status: "positive" },
      { q: "Cross-functional Eval?", a: "Dedicated Finance/IT dashboards included.", status: "positive" }
    ],
    riskProfile: {
      level: "Low",
      factors: ["SOC2 Type II Certified", "GDPR Compliant", "ISO 27001"]
    }
  },
  "Vendor B (SAP)": {
    name: "SAP SuccessFactors",
    tier: "Market Contender",
    description: "Modular suite with deep ERP integration, ideal for manufacturing and engineering heavy organizations.",
    fitScore: 84,
    fitBreakdown: { "Core HR": 85, "Talent": 88, "Payroll": 95, "Analytics": 80 },
    strengths: [
      "Payroll Powerhouse: Best-in-class for complex payroll.",
      "ERP Integration: Native connectors to SAP S/4HANA.",
      "Global Footprint: Massive support ecosystem."
    ],
    weaknesses: [
      "User Experience: Interface inconsistencies across modules.",
      "Technical Debt: Mix of legacy and acquired tech stacks."
    ],
    rfpHighlights: [
      { q: "Data Migration Concern?", a: "Manual mapping required for non-SAP data.", status: "neutral" },
      { q: "Cross-functional Eval?", a: "Strong Finance link, weaker IT self-service.", status: "neutral" }
    ],
    riskProfile: {
      level: "Medium",
      factors: ["Data Residency Gaps in APAC", "Audit findings in last report"]
    }
  },
  "Vendor C (Oracle)": {
    name: "Oracle HCM Cloud",
    tier: "Enterprise Contender",
    description: "Comprehensive suite for complex, matrixed organizations. Strongest in Core HR depth and supply chain linkages.",
    fitScore: 79,
    fitBreakdown: { "Core HR": 90, "Talent": 75, "Payroll": 85, "Analytics": 85 },
    strengths: [
      "Complex Org Modelling: Handles matrix structures best.",
      "Supply Chain Link: Integrates workforce with operational planning.",
      "Deep Compliance: Robust controls for regulated industries."
    ],
    weaknesses: [
      "User Interface: Can be complex and non-intuitive.",
      "Implementation Timeline: Often exceeds 12 months."
    ],
    rfpHighlights: [
      { q: "Data Migration Concern?", a: "Standard tools available, but complex mapping.", status: "neutral" },
      { q: "Cross-functional Eval?", a: "Strong Ops/Finance capability.", status: "positive" }
    ],
    riskProfile: {
      level: "Medium",
      factors: ["Solid Security", "Complex Contract Terms"]
    }
  },
  "Vendor D (Darwinbox)": {
    name: "Darwinbox",
    tier: "Agile Challenger",
    description: "Mobile-first, cloud-native platform focused on employee experience and speed of deployment. Strong in Asia.",
    fitScore: 76,
    fitBreakdown: { "Core HR": 82, "Talent": 85, "Payroll": 70, "Analytics": 75 },
    strengths: [
      "Fast Deployment: Average go-live in 12-16 weeks.",
      "Mobile UX: Best-in-class mobile app adoption.",
      "Voice AI: Native voice-enabled commands."
    ],
    weaknesses: [
      "Global Reach: Limited support/payroll outside Asia/MENA.",
      "Depth: Less granular controls than Oracle/SAP."
    ],
    rfpHighlights: [
      { q: "Data Migration Concern?", a: "Agile squad assists with Excel uploads.", status: "neutral" },
      { q: "Cross-functional Eval?", a: "Focus on HR/Employee User capability.", status: "neutral" }
    ],
    riskProfile: {
      level: "Low",
      factors: ["Modern Stack", "Growing Partner Ecosystem"]
    }
  },
  "Vendor E (ADP)": {
    name: "ADP Workforce Now",
    tier: "Specialist (Payroll)",
    description: "Payroll-first solution ideal for organizations prioritizing pay accuracy and outsourcing over talent management depth.",
    fitScore: 72,
    fitBreakdown: { "Core HR": 70, "Talent": 60, "Payroll": 98, "Analytics": 80 },
    strengths: [
      "Payroll Accuracy: Global leader in payroll services.",
      "Compliance: Outsourced statutory liability options.",
      "Stability: Massive, stable public company."
    ],
    weaknesses: [
      "Talent Management: Basic functionality compared to suite vendors.",
      "Integration: Core HR often feels separate from Payroll."
    ],
    rfpHighlights: [
      { q: "Data Migration Concern?", a: "Full service migration included.", status: "positive" },
      { q: "Cross-functional Eval?", a: "Finance loves it, HR tolerates it.", status: "neutral" }
    ],
    riskProfile: {
      level: "High", // Risk due to functional fit gaps
      factors: ["Functional Gaps in Talent", "Strong Financial Stability"]
    }
  }
};

interface VendorProfilePageProps {
  vendorId: string;
  onBack: () => void;
}

export function VendorProfilePage({ vendorId, onBack }: VendorProfilePageProps) {
  // Safe access to vendor data or fallback
  const data = vendorDetails[vendorId] || vendorDetails["Vendor A (Workday)"]; 

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      {/* Header Navigation */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" onClick={onBack} className="gap-2 pl-0 hover:pl-2 transition-all">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Button>
        <div className="h-6 w-px bg-slate-200"></div>
        <div className="text-sm text-slate-500">Vendor Profile Analysis</div>
      </div>

      {/* Hero Section */}
      <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-bl-full -z-0"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl font-extrabold text-slate-900">{data.name}</h1>
              <Badge className={data.fitScore >= 90 ? "bg-emerald-100 text-emerald-800" : "bg-blue-100 text-blue-800"}>
                {data.tier}
              </Badge>
            </div>
            <p className="text-lg text-slate-600 max-w-2xl">{data.description}</p>
          </div>
          <div className="text-center shrink-0">
            <div className="text-5xl font-extrabold text-slate-900 mb-1">{data.fitScore}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Fit Score</div>
          </div>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="capabilities" className="space-y-6">
        <TabsList className="bg-white border border-slate-200 p-1 rounded-lg h-auto flex-wrap">
          <TabsTrigger value="capabilities" className="px-6 py-2">Capabilities</TabsTrigger>
          <TabsTrigger value="risk" className="px-6 py-2">Risk & Compliance</TabsTrigger>
          <TabsTrigger value="rfp" className="px-6 py-2">RFP Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="capabilities" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Fit Breakdown */}
            <Card className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-500" /> Module Performance
              </h3>
              <div className="space-y-4">
                {Object.entries(data.fitBreakdown).map(([key, score]: [string, any]) => (
                  <div key={key}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-slate-700">{key}</span>
                      <span className="font-bold text-slate-900">{score}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          score >= 90 ? "bg-emerald-500" : score >= 80 ? "bg-blue-500" : "bg-amber-500"
                        }`} 
                        style={{ width: `${score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Strengths/Weaknesses */}
            <Card className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Database className="w-5 h-5 text-emerald-500" /> Qualitative Analysis
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-emerald-700 uppercase mb-2">Strengths</h4>
                  <ul className="space-y-2">
                    {data.strengths.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-amber-700 uppercase mb-2">Concerns / Gaps</h4>
                  <ul className="space-y-2">
                    {data.weaknesses.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <XCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="risk">
          <Card className="p-8 border-l-4 border-l-amber-500">
            <div className="flex items-start gap-6">
              <div className="p-4 bg-amber-50 rounded-full">
                <Shield className="w-8 h-8 text-amber-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Risk Profile: {data.riskProfile.level}</h3>
                <p className="text-slate-600 mb-4">
                  Assessment based on Security, Data Residency, and Financial Stability certifications.
                </p>
                <div className="flex flex-wrap gap-2">
                  {data.riskProfile.factors.map((factor: string, i: number) => (
                    <Badge key={i} variant="outline" className="bg-white">
                      {factor}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="rfp">
          <Card className="p-0 overflow-hidden">
             <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center gap-2">
               <FileText className="w-4 h-4 text-slate-500" />
               <span className="font-bold text-slate-700 text-sm">Response Highlights (RFP v2.1)</span>
             </div>
             <div className="divide-y divide-slate-100">
               {data.rfpHighlights.map((item: any, i: number) => (
                 <div key={i} className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                   <div className="font-medium text-slate-900 text-sm">{item.q}</div>
                   <div className="md:col-span-2 text-sm text-slate-600 flex items-start justify-between gap-4">
                     <span>{item.a}</span>
                     {item.status === "positive" && <Badge className="bg-emerald-100 text-emerald-800 border-0 text-[10px]">Positive</Badge>}
                     {item.status === "neutral" && <Badge variant="outline" className="text-slate-500 text-[10px]">Neutral</Badge>}
                   </div>
                 </div>
               ))}
             </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}